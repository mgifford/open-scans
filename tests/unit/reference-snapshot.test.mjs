import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  REFERENCE_NETWORK_POLICY,
  REFERENCE_SNAPSHOT_SCHEMA_VERSION,
  assertPermittedReferenceUrl,
  captureReferenceSnapshot,
  fetchReferenceDocument,
  referenceDataFromSnapshot
} from "../../scanner/reference-snapshot.mjs";

const FIXTURE_DIR = new URL("../fixtures/goose-controls/", import.meta.url);
const fixture = (name) => JSON.parse(readFileSync(new URL(name, FIXTURE_DIR), "utf8"));

const BASE = "https://mgifford.github.io/record-a-goose-sighting";
const ENDPOINTS = Object.freeze({
  controls: `${BASE}/controls/manifest.json`,
  knownControls: `${BASE}/controls/known-controls.json`,
  controlsSchema: `${BASE}/controls/known-controls.schema.json`,
  defectManifest: `${BASE}/defects/manifest.json`,
  fixtures: `${BASE}/lab/fixtures.json`,
  provenance: `${BASE}/lab/provenance.json`,
  reviews: `${BASE}/lab/reviews/index.json`
});

function documents() {
  return {
    controls: fixture("controls.json"),
    defects: fixture("defects.json"),
    fixtures: fixture("fixtures.json"),
    provenance: fixture("provenance.json"),
    reviews: fixture("reviews.json"),
    schema: {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: `${BASE}/schemas/known-controls.schema.json`,
      title: "fixture schema"
    }
  };
}

function responseFor(url) {
  const docs = documents();
  const body = url.includes("controls/known-controls.json")
    ? docs.controls
    : url.includes("controls/manifest.json")
      ? docs.controls
      : url.includes("known-controls.schema.json")
        ? docs.schema
        : url.includes("defects/manifest.json")
          ? docs.defects
          : url.includes("lab/fixtures.json")
            ? docs.fixtures
            : url.includes("lab/provenance.json")
              ? docs.provenance
              : url.includes("lab/reviews/index.json")
                ? docs.reviews
                : null;
  if (!body) return new Response("not found", { status: 404 });
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "content-type": "application/json",
      etag: `"${url.split("/").at(-1)}-etag"`,
      "last-modified": "Thu, 11 Dec 2026 12:00:00 GMT"
    }
  });
}

function fetchMock({ overrides = {} } = {}) {
  return async (url) => {
    for (const [needle, handler] of Object.entries(overrides)) {
      if (url.includes(needle)) return handler(url);
    }
    return responseFor(url);
  };
}

test("the reference network policy permits only the configured HTTPS origin and path", () => {
  assert.equal(
    assertPermittedReferenceUrl(`${BASE}/controls/manifest.json`),
    `${BASE}/controls/manifest.json`
  );
  assert.throws(() => assertPermittedReferenceUrl("http://mgifford.github.io/record-a-goose-sighting/controls/manifest.json"), /HTTPS/);
  assert.throws(() => assertPermittedReferenceUrl("https://example.com/record-a-goose-sighting/controls/manifest.json"), /origin/);
  assert.throws(() => assertPermittedReferenceUrl("https://mgifford.github.io/secrets.json"), /path/);
  assert.throws(() => assertPermittedReferenceUrl(`${BASE}/controls/../secrets.json`), /path/);
  assert.equal(REFERENCE_NETWORK_POLICY.maxRedirects, 2);
});

test("a retrieved document records its URL, status, digest, ETag and timestamp", async () => {
  const document = await fetchReferenceDocument(ENDPOINTS.controls, {
    fetchImpl: fetchMock(),
    now: () => new Date("2026-12-11T12:00:00.000Z")
  });
  assert.equal(document.httpStatus, 200);
  assert.equal(document.url, ENDPOINTS.controls);
  assert.equal(document.retrievedAt, "2026-12-11T12:00:00.000Z");
  assert.match(document.sha256, /^[a-f0-9]{64}$/);
  assert.equal(document.etag, '"manifest.json-etag"');
  assert.equal(document.lastModified, "Thu, 11 Dec 2026 12:00:00 GMT");
  assert.equal(document.document.schemaVersion, "known-controls-published/1");
  assert.equal(document.redirects.length, 0);
});

test("a valid snapshot is complete and carries every collection count", async () => {
  const snapshot = await captureReferenceSnapshot({
    fetchImpl: fetchMock(),
    endpoints: ENDPOINTS,
    now: () => new Date("2026-12-11T12:00:00.000Z")
  });
  assert.equal(snapshot.schemaVersion, REFERENCE_SNAPSHOT_SCHEMA_VERSION);
  assert.equal(snapshot.status, "complete");
  assert.equal(snapshot.validation.usableForReferenceComparison, true);
  assert.equal(snapshot.cacheUsed, false);
  assert.equal(snapshot.counts.controls, 6);
  assert.equal(snapshot.counts.actExamples, 3);
  assert.equal(snapshot.counts.comparisonControls, 2);
  assert.equal(snapshot.counts.defects, 2);
  assert.equal(snapshot.documents.controls.status, "retrieved-valid");
  assert.equal(snapshot.documents.controlSchema.status, "retrieved-valid");
  assert.match(snapshot.snapshotId, /^[a-f0-9]{64}$/);
  const data = referenceDataFromSnapshot(snapshot);
  assert.equal(data.reference.controlManifestStatus, "published-validated");
  assert.equal(data.reference.snapshot.status, "complete");
  assert.equal(data.reference.controls.length, 6);
});

test("a cross-origin redirect fails closed", async () => {
  const fetchImpl = async (url) => {
    if (url.includes("controls/manifest.json")) {
      return new Response(null, {
        status: 302,
        headers: { location: "https://example.com/record-a-goose-sighting/controls/manifest.json" }
      });
    }
    return responseFor(url);
  };
  await assert.rejects(
    () => fetchReferenceDocument(ENDPOINTS.controls, { fetchImpl }),
    /origin is not permitted/
  );
});

test("a same-origin redirect is recorded and followed", async () => {
  const fetchImpl = async (url) => {
    if (url.endsWith("/controls/manifest.json")) {
      return new Response(null, { status: 302, headers: { location: "/record-a-goose-sighting/controls/known-controls.json" } });
    }
    return responseFor(url);
  };
  const document = await fetchReferenceDocument(ENDPOINTS.controls, { fetchImpl });
  assert.equal(document.redirects.length, 1);
  assert.equal(document.finalUrl, `${BASE}/controls/known-controls.json`);
});

test("an oversized response is rejected", async () => {
  const fetchImpl = async () => new Response("x".repeat(2048), {
    status: 200,
    headers: { "content-type": "application/json" }
  });
  await assert.rejects(
    () => fetchReferenceDocument(ENDPOINTS.controls, { fetchImpl, maxBytes: 100 }),
    /limit|exceeds/
  );
});

test("a timeout is reported as a retrieval failure", async () => {
  const fetchImpl = (url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(new Error("aborted")));
  });
  await assert.rejects(
    () => fetchReferenceDocument(ENDPOINTS.controls, { fetchImpl, timeoutMs: 5 }),
    /retrieval failed/
  );
});

test("an unavailable manifest is explicit and does not become an empty dataset", async () => {
  const snapshot = await captureReferenceSnapshot({
    fetchImpl: fetchMock({ overrides: { "controls/manifest.json": () => new Response("missing", { status: 404 }) } }),
    endpoints: ENDPOINTS
  });
  assert.equal(snapshot.documents.controls.status, "unavailable");
  assert.equal(snapshot.validation.usableForReferenceComparison, false);
  assert.equal(snapshot.status, "incomplete");
  assert.throws(() => referenceDataFromSnapshot(snapshot), /not usable for comparison/);
});

test("a cached snapshot is used only when explicitly supplied and stays labelled", async () => {
  const first = await captureReferenceSnapshot({
    fetchImpl: fetchMock(),
    endpoints: ENDPOINTS,
    now: () => new Date("2026-12-11T12:00:00.000Z")
  });
  const second = await captureReferenceSnapshot({
    fetchImpl: fetchMock({ overrides: { "controls/manifest.json": () => new Response("missing", { status: 503 }) } }),
    endpoints: ENDPOINTS,
    cacheSnapshot: first,
    now: () => new Date("2026-12-11T13:00:00.000Z")
  });
  assert.equal(second.documents.controls.status, "previously-cached");
  assert.equal(second.cacheUsed, true);
  assert.equal(second.status, "complete-with-cache");
  assert.equal(second.validation.usableForReferenceComparison, true);
  assert.match(second.documents.controls.error, /HTTP 503/);

  const noCache = await captureReferenceSnapshot({
    fetchImpl: fetchMock({ overrides: { "controls/manifest.json": () => new Response("missing", { status: 503 }) } }),
    endpoints: ENDPOINTS
  });
  assert.equal(noCache.documents.controls.status, "unavailable");
  assert.equal(noCache.cacheUsed, false);
});

test("a changed manifest produces a different snapshot identity", async () => {
  const first = await captureReferenceSnapshot({ fetchImpl: fetchMock(), endpoints: ENDPOINTS, now: () => new Date("2026-12-11T12:00:00.000Z") });
  const changed = documents().controls;
  changed.controls[0].title = "Changed upstream title";
  const second = await captureReferenceSnapshot({
    fetchImpl: fetchMock({ overrides: { "controls/manifest.json": () => new Response(JSON.stringify(changed), { status: 200, headers: { "content-type": "application/json" } }) } }),
    endpoints: ENDPOINTS,
    now: () => new Date("2026-12-11T13:00:00.000Z")
  });
  assert.notEqual(first.documents.controls.sha256, second.documents.controls.sha256);
  assert.notEqual(first.snapshotId, second.snapshotId);
  assert.equal(first.documents.controls.document.controls[0].title !== second.documents.controls.document.controls[0].title, true);
  // An earlier snapshot remains independently usable; the new capture does not
  // overwrite historical reference revisions.
  assert.doesNotThrow(() => referenceDataFromSnapshot(first));
  assert.doesNotThrow(() => referenceDataFromSnapshot(second));
});

test("an unsupported schema is distinguished from an invalid manifest", async () => {
  const unsupported = documents().controls;
  unsupported.schemaVersion = "known-controls/99";
  const snapshot = await captureReferenceSnapshot({
    fetchImpl: fetchMock({ overrides: { "controls/manifest.json": () => new Response(JSON.stringify(unsupported), { status: 200, headers: { "content-type": "application/json" } }) } }),
    endpoints: ENDPOINTS
  });
  assert.equal(snapshot.documents.controls.status, "unsupported-schema");
  assert.equal(snapshot.validation.usableForReferenceComparison, false);
});

test("an invalid required field is preserved as retrieved but invalid", async () => {
  const invalid = documents().controls;
  invalid.controls[0].expectations[0].outcome = "not-a-real-outcome";
  const snapshot = await captureReferenceSnapshot({
    fetchImpl: fetchMock({ overrides: { "controls/manifest.json": () => new Response(JSON.stringify(invalid), { status: 200, headers: { "content-type": "application/json" } }) } }),
    endpoints: ENDPOINTS
  });
  assert.equal(snapshot.documents.controls.status, "retrieved-invalid");
  assert.ok(snapshot.validation.errors.controls.some((error) => /invalid outcome/.test(error)));
  assert.equal(snapshot.validation.usableForReferenceComparison, false);
});
