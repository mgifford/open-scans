/**
 * Reference snapshot retrieval and provenance.
 *
 * Upstream reference manifests are data. They are never executable
 * instructions, never evaluated as JavaScript, and never fetched during a
 * blind evaluation. This module retrieves them only from an explicit allowlist
 * of HTTPS origins and paths, with a redirect check, a byte cap and a timeout.
 *
 * Every retrieval records the source URL, HTTP status, ETag or Last-Modified,
 * retrieval timestamp, SHA-256 digest, schema version, validation status and
 * record counts. An unavailable or invalid document is preserved as an
 * explicit status; it is never replaced by unrelated data or silently treated
 * as current.
 *
 * @module reference-snapshot
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

import {
  GOOSE_ENDPOINTS,
  datasetDigest,
  loadReferenceData,
  validateDefectManifest,
  validateFixtureReferenceManifest,
  validateProvenance,
  validatePublishedControlManifest,
  validateReviewIndex
} from "./goose-reference.mjs";

export const REFERENCE_SNAPSHOT_SCHEMA_VERSION = "reference-snapshot/1";

export const REFERENCE_NETWORK_POLICY = Object.freeze({
  allowedOrigins: Object.freeze(["https://mgifford.github.io"]),
  allowedPathPrefix: "/record-a-goose-sighting/",
  maxRedirects: 2,
  timeoutMs: 15_000,
  maxBytes: 5_000_000
});

export const REFERENCE_DOCUMENT_NAMES = Object.freeze([
  "controls",
  "knownControls",
  "controlSchema",
  "defects",
  "fixtures",
  "provenance",
  "reviews"
]);

const ENDPOINT_NAME_MAP = Object.freeze({
  controls: "controls",
  knownControls: "knownControls",
  controlSchema: "controlsSchema",
  defects: "defectManifest",
  fixtures: "fixtures",
  provenance: "provenance",
  reviews: "reviews"
});

function endpointFor(name, endpoints) {
  const key = ENDPOINT_NAME_MAP[name] ?? name;
  return endpoints?.[key] ?? endpoints?.[name] ?? GOOSE_ENDPOINTS[key] ?? GOOSE_ENDPOINTS[name] ?? null;
}

export function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

/**
 * Validate one URL against the reference allowlist. Redirect targets are
 * validated with the same function, so a cross-origin redirect fails closed.
 */
export function assertPermittedReferenceUrl(value, {
  policy = REFERENCE_NETWORK_POLICY
} = {}) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Reference URL is not a valid URL: ${value}`);
  }
  if (url.protocol !== "https:") throw new Error(`Reference URL must use HTTPS: ${value}`);
  if (url.username || url.password) throw new Error(`Reference URL must not contain credentials: ${value}`);
  if (url.port && url.port !== "443") throw new Error(`Reference URL must not use a non-default port: ${value}`);
  if (!policy.allowedOrigins.includes(url.origin)) {
    throw new Error(`Reference URL origin is not permitted: ${url.origin}`);
  }
  if (!url.pathname.startsWith(policy.allowedPathPrefix)) {
    throw new Error(`Reference URL path is not permitted: ${url.pathname}`);
  }
  const rawPath = String(value).split(/[?#]/)[0];
  if (rawPath.split("/").includes("..") || /%2e%2e/i.test(rawPath)) {
    throw new Error(`Reference URL path must not contain traversal segments: ${value}`);
  }
  url.hash = "";
  return url.href;
}

async function readBoundedBody(response, maxBytes) {
  const declaredLength = Number(response.headers?.get?.("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    throw new Error(`Reference response is ${declaredLength} bytes, above the ${maxBytes}-byte limit`);
  }
  if (!response.body?.getReader) {
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.byteLength > maxBytes) {
      throw new Error(`Reference response is ${buffer.byteLength} bytes, above the ${maxBytes}-byte limit`);
    }
    return buffer;
  }
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => {});
      throw new Error(`Reference response exceeds the ${maxBytes}-byte limit`);
    }
    chunks.push(Buffer.from(value));
  }
  return Buffer.concat(chunks);
}

/**
 * Fetch one reference document with the explicit network policy.
 *
 * @returns {Promise<object>} retrieval metadata plus the parsed `document`
 */
export async function fetchReferenceDocument(url, {
  fetchImpl = globalThis.fetch,
  timeoutMs = REFERENCE_NETWORK_POLICY.timeoutMs,
  maxBytes = REFERENCE_NETWORK_POLICY.maxBytes,
  policy = REFERENCE_NETWORK_POLICY,
  now = () => new Date()
} = {}) {
  if (typeof fetchImpl !== "function") throw new Error("A fetch implementation is required");
  let currentUrl = assertPermittedReferenceUrl(url, { policy });
  const redirects = [];
  const startedAt = now().toISOString();

  for (let attempt = 0; attempt <= policy.maxRedirects; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let response;
    try {
      response = await fetchImpl(currentUrl, {
        redirect: "manual",
        signal: controller.signal,
        headers: { accept: "application/json, application/problem+json;q=0.9" }
      });
    } catch (error) {
      throw new Error(`Reference retrieval failed for ${currentUrl}: ${error.message}`);
    } finally {
      clearTimeout(timer);
    }

    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers?.get?.("location");
      if (!location) throw new Error(`Reference redirect from ${currentUrl} has no Location header`);
      const next = assertPermittedReferenceUrl(new URL(location, currentUrl).href, { policy });
      redirects.push({ from: currentUrl, to: next, status: response.status });
      currentUrl = next;
      continue;
    }

    if (!response.ok) {
      throw new Error(`Reference retrieval returned HTTP ${response.status} for ${currentUrl}`);
    }

    const contentType = response.headers?.get?.("content-type") ?? null;
    const buffer = await readBoundedBody(response, maxBytes);
    const text = buffer.toString("utf8");
    let document;
    try {
      document = JSON.parse(text);
    } catch (error) {
      throw new Error(`Reference response from ${currentUrl} is not valid JSON: ${error.message}`);
    }

    return {
      url,
      finalUrl: currentUrl,
      retrievedAt: now().toISOString(),
      startedAt,
      httpStatus: response.status,
      etag: response.headers?.get?.("etag") ?? null,
      lastModified: response.headers?.get?.("last-modified") ?? null,
      contentType,
      sha256: sha256(buffer),
      byteLength: buffer.byteLength,
      redirects,
      document
    };
  }

  throw new Error(`Reference retrieval exceeded ${policy.maxRedirects} redirects for ${url}`);
}

function validationResult(errors) {
  return { valid: errors.length === 0, errors };
}

function cachedDocument(cached, name) {
  const entry = cached?.documents?.[name];
  if (!entry?.document) return null;
  return {
    url: entry.url ?? null,
    finalUrl: entry.finalUrl ?? null,
    status: "previously-cached",
    cacheUsed: true,
    cachedFromSnapshot: cached.snapshotId ?? null,
    cacheRetrievedAt: cached.retrievedAt ?? null,
    retrievedAt: entry.retrievedAt ?? null,
    httpStatus: entry.httpStatus ?? null,
    etag: entry.etag ?? null,
    lastModified: entry.lastModified ?? null,
    contentType: entry.contentType ?? null,
    sha256: entry.sha256 ?? null,
    byteLength: entry.byteLength ?? null,
    redirects: entry.redirects ?? [],
    schemaVersion: entry.document?.schemaVersion ?? null,
    document: entry.document
  };
}

/**
 * Retrieve and validate every configured reference document.
 *
 * A document that fails is recorded with a specific status. The snapshot is
 * `complete` only when the documents needed for comparison are retrieved,
 * parsed and validated. Cached data is used only when the caller explicitly
 * supplies a cache snapshot, and it stays labelled `previously-cached`.
 */
export async function captureReferenceSnapshot({
  fetchImpl = globalThis.fetch,
  endpoints = GOOSE_ENDPOINTS,
  cacheSnapshot = null,
  timeoutMs = REFERENCE_NETWORK_POLICY.timeoutMs,
  maxBytes = REFERENCE_NETWORK_POLICY.maxBytes,
  policy = REFERENCE_NETWORK_POLICY,
  now = () => new Date(),
  siteRoot = "https://mgifford.github.io/record-a-goose-sighting/"
} = {}) {
  const documents = {};

  for (const name of REFERENCE_DOCUMENT_NAMES) {
    const endpoint = endpointFor(name, endpoints);
    if (!endpoint) {
      documents[name] = { status: "not-configured", url: null, document: null };
      continue;
    }
    try {
      const fetched = await fetchReferenceDocument(endpoint, { fetchImpl, timeoutMs, maxBytes, policy, now });
      documents[name] = {
        status: "retrieved",
        ...fetched
      };
    } catch (error) {
      const cached = cachedDocument(cacheSnapshot, name);
      documents[name] = cached ?? {
        status: "unavailable",
        url: endpoint,
        retrievedAt: now().toISOString(),
        error: error.message,
        document: null
      };
      if (cached) {
        documents[name] = {
          ...cached,
          error: error.message
        };
      }
    }
  }

  const validationErrors = {};
  const warnings = [];
  const controls = documents.controls?.document ?? null;
  const knownControls = documents.knownControls?.document ?? null;
  const controlSchema = documents.controlSchema?.document ?? null;
  const defects = documents.defects?.document ?? null;
  const fixtures = documents.fixtures?.document ?? null;
  const provenance = documents.provenance?.document ?? null;
  const reviews = documents.reviews?.document ?? null;

  if (!controls) {
    documents.controls.status = documents.controls.status === "previously-cached" ? "previously-cached" : "unavailable";
    validationErrors.controls = ["control manifest was not retrieved"];
  } else if (!["known-controls-published/1", "known-controls/1"].includes(controls.schemaVersion)) {
    documents.controls.status = "unsupported-schema";
    validationErrors.controls = [`unsupported control schemaVersion ${controls.schemaVersion ?? "(missing)"}`];
  } else {
    const errors = validatePublishedControlManifest(controls, {
      fixtureManifest: fixtures,
      defectManifest: defects,
      siteRoot
    });
    validationErrors.controls = errors;
    documents.controls.status = errors.length === 0
      ? (documents.controls.status === "previously-cached" ? "previously-cached" : "retrieved-valid")
      : "retrieved-invalid";
  }

  if (knownControls) {
    const errors = validatePublishedControlManifest(knownControls, {
      fixtureManifest: fixtures,
      defectManifest: defects,
      siteRoot
    });
    validationErrors.knownControls = errors;
    documents.knownControls.status = errors.length === 0
      ? (documents.knownControls.status === "previously-cached" ? "previously-cached" : "retrieved-valid")
      : "retrieved-invalid";
    if (controls && errors.length === 0) {
      for (const collection of ["controls", "actExamples", "comparisonControls"]) {
        if (datasetDigest(controls[collection] ?? []) !== datasetDigest(knownControls[collection] ?? [])) {
          warnings.push(`published manifest and canonical registry disagree for ${collection}`);
        }
      }
    }
  } else {
    validationErrors.knownControls = ["canonical control registry was not retrieved"];
  }

  if (controlSchema) {
    const errors = controlSchema.$id || controlSchema.$schema
      ? []
      : ["control schema has no $id or $schema"];
    validationErrors.controlSchema = errors;
    documents.controlSchema.status = errors.length === 0
      ? (documents.controlSchema.status === "previously-cached" ? "previously-cached" : "retrieved-valid")
      : "retrieved-invalid";
  } else {
    validationErrors.controlSchema = ["control schema was not retrieved"];
  }

  if (!defects) {
    validationErrors.defects = ["defect manifest was not retrieved"];
  } else {
    const errors = validateDefectManifest(defects);
    validationErrors.defects = errors;
    documents.defects.status = errors.length === 0
      ? (documents.defects.status === "previously-cached" ? "previously-cached" : "retrieved-valid")
      : "retrieved-invalid";
  }

  if (!fixtures) {
    validationErrors.fixtures = ["fixture manifest was not retrieved"];
  } else {
    const errors = validateFixtureReferenceManifest(fixtures, siteRoot);
    validationErrors.fixtures = errors;
    documents.fixtures.status = errors.length === 0
      ? (documents.fixtures.status === "previously-cached" ? "previously-cached" : "retrieved-valid")
      : "retrieved-invalid";
  }

  if (provenance) {
    const errors = validateProvenance(provenance);
    validationErrors.provenance = errors;
    documents.provenance.status = errors.length === 0
      ? (documents.provenance.status === "previously-cached" ? "previously-cached" : "retrieved-valid")
      : "retrieved-invalid";
  }
  if (reviews) {
    const errors = validateReviewIndex(reviews);
    validationErrors.reviews = errors;
    documents.reviews.status = errors.length === 0
      ? (documents.reviews.status === "previously-cached" ? "previously-cached" : "retrieved-valid")
      : "retrieved-invalid";
  }

  const controlsUsable = documents.controls?.status === "retrieved-valid" ||
    (documents.controls?.status === "previously-cached" && (validationErrors.controls ?? []).length === 0);
  const usableForReferenceComparison = controlsUsable &&
    (validationErrors.defects ?? []).length === 0 &&
    (validationErrors.fixtures ?? []).length === 0;

  const cacheUsed = Object.values(documents).some((entry) => entry.status === "previously-cached");
  const snapshot = {
    schemaVersion: REFERENCE_SNAPSHOT_SCHEMA_VERSION,
    project: "record-a-goose-sighting",
    siteRoot,
    retrievedAt: now().toISOString(),
    policy: {
      allowedOrigins: [...policy.allowedOrigins],
      allowedPathPrefix: policy.allowedPathPrefix,
      maxRedirects: policy.maxRedirects,
      timeoutMs,
      maxBytes
    },
    status: usableForReferenceComparison ? (cacheUsed ? "complete-with-cache" : "complete") : "incomplete",
    cacheUsed,
    documents,
    validation: {
      usableForReferenceComparison,
      controlSchema: controls?.schemaVersion ?? null,
      controlRegistryVersion: controls?.registryVersion ?? null,
      errors: validationErrors,
      warnings
    },
    counts: {
      controls: Array.isArray(controls?.controls) ? controls.controls.length : null,
      actExamples: Array.isArray(controls?.actExamples) ? controls.actExamples.length : null,
      comparisonControls: Array.isArray(controls?.comparisonControls) ? controls.comparisonControls.length : null,
      defects: Array.isArray(defects?.defects) ? defects.defects.length : null,
      fixtures: Array.isArray(fixtures?.cases) ? fixtures.cases.length : null
    }
  };

  snapshot.snapshotId = datasetDigest({
    schemaVersion: snapshot.schemaVersion,
    retrievedAt: snapshot.retrievedAt,
    documents: Object.fromEntries(Object.entries(documents).map(([name, entry]) => [
      name,
      {
        status: entry.status,
        url: entry.url ?? null,
        sha256: entry.sha256 ?? null,
        schemaVersion: entry.document?.schemaVersion ?? null
      }
    ]))
  });

  return snapshot;
}

export function writeReferenceSnapshot(path, snapshot) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(snapshot, null, 2)}\n`);
}

export function readReferenceSnapshot(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function snapshotDocuments(snapshot) {
  return Object.fromEntries(Object.entries(snapshot.documents ?? {}).map(([name, entry]) => [
    name,
    {
      status: entry.status,
      url: entry.url ?? null,
      finalUrl: entry.finalUrl ?? null,
      httpStatus: entry.httpStatus ?? null,
      etag: entry.etag ?? null,
      lastModified: entry.lastModified ?? null,
      retrievedAt: entry.retrievedAt ?? null,
      sha256: entry.sha256 ?? null,
      byteLength: entry.byteLength ?? null,
      schemaVersion: entry.document?.schemaVersion ?? null,
      validationErrors: snapshot.validation?.errors?.[name] ?? []
    }
  ]));
}

/**
 * Build the reference dataset from a snapshot. The returned `reference`
 * carries snapshot provenance so every comparison can name the exact revision.
 */
export function referenceDataFromSnapshot(snapshot) {
  if (!snapshot || snapshot.schemaVersion !== REFERENCE_SNAPSHOT_SCHEMA_VERSION) {
    throw new Error(`Unsupported reference snapshot schema: ${snapshot?.schemaVersion ?? "(missing)"}`);
  }
  if (snapshot.validation?.usableForReferenceComparison !== true) {
    const errors = Object.entries(snapshot.validation?.errors ?? {})
      .flatMap(([name, list]) => list.map((error) => `${name}: ${error}`));
    const error = new Error(`Reference snapshot is not usable for comparison:\n${errors.join("\n")}`);
    error.errors = errors;
    error.snapshotStatus = snapshot.status;
    throw error;
  }

  return loadReferenceData({
    defectManifest: snapshot.documents.defects.document,
    fixtureManifest: snapshot.documents.fixtures?.document ?? null,
    provenance: snapshot.documents.provenance?.document ?? null,
    reviewIndex: snapshot.documents.reviews?.document ?? null,
    controlManifest: snapshot.documents.controls.document,
    snapshot: {
      schemaVersion: snapshot.schemaVersion,
      snapshotId: snapshot.snapshotId,
      status: snapshot.status,
      retrievedAt: snapshot.retrievedAt,
      cacheUsed: snapshot.cacheUsed,
      counts: snapshot.counts,
      documents: snapshotDocuments(snapshot)
    },
    siteRoot: snapshot.siteRoot
  });
}
