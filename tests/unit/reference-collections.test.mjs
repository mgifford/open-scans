import test from "node:test";
import assert from "node:assert/strict";

import {
  EXTERNAL_COLLECTION_SCHEMA_VERSION,
  normalizeExternalCollection,
  validateExternalCollection
} from "../../scanner/reference-collections.mjs";
import { buildReferenceComparison } from "../../scanner/goose-reference.mjs";

function collection(overrides = {}) {
  return {
    collectionId: "example-collection",
    title: "Example educational collection",
    publisher: "Example publisher",
    sourceUrl: "https://example.com/collection/",
    revision: "2026-12-11",
    attribution: "Publisher-owned examples, reused with attribution.",
    machineReadable: false,
    targets: [{ url: "https://example.com/collection/page.html", label: "Page" }],
    expectations: [
      {
        id: "decorative-image",
        title: "Decorative image",
        targetUrl: "https://example.com/collection/page.html",
        requirement: { type: "wcag", id: "1.1.1" },
        outcome: "passed",
        locator: { type: "css", value: "#decorative" },
        reviewed: false
      },
      {
        id: "unknown-context",
        title: "Context-dependent link",
        targetUrl: "https://example.com/collection/page.html",
        requirement: { type: "wcag", id: "2.4.4" },
        outcome: "unknown",
        locator: { type: "css", value: "#link" },
        reviewed: true,
        reviewProvenance: {
          reviewedBy: "reviewer",
          reviewedAt: "2026-12-11",
          note: "The publisher did not state an expected outcome."
        }
      }
    ],
    ...overrides
  };
}

test("a collection does not have to adopt the Goose schema", () => {
  assert.deepEqual(validateExternalCollection(collection()), []);
  const { reference, expectations } = normalizeExternalCollection(collection());
  assert.equal(reference.schemaVersion, EXTERNAL_COLLECTION_SCHEMA_VERSION);
  assert.equal(reference.controlManifestStatus, "external-collection-adapted");
  assert.equal(reference.collection.attribution, "Publisher-owned examples, reused with attribution.");
  assert.equal(expectations.length, 2);
  assert.equal(expectations[0].reviewStatus, "unreviewed");
  assert.equal(expectations[1].reviewStatus, "reviewed");
});

test("an unknown publisher expectation stays unresolved, never a pass", () => {
  const { expectations } = normalizeExternalCollection(collection());
  const unknown = expectations.find((expectation) => expectation.sourceId === "unknown-context");
  assert.equal(unknown.expected, "unknown");
  assert.equal(unknown.referenceExpectation, "unresolved");
});

test("a reviewed expectation without provenance fails closed", () => {
  const missing = collection();
  delete missing.expectations[1].reviewProvenance;
  assert.ok(validateExternalCollection(missing).some((error) => /reviewedBy/.test(error)));
  assert.throws(() => normalizeExternalCollection(missing), /not usable/);
});

test("a non-HTTPS source or target is rejected", () => {
  const insecure = collection({ sourceUrl: "http://example.com/collection/" });
  assert.ok(validateExternalCollection(insecure).some((error) => /HTTPS/.test(error)));
  const target = collection();
  target.expectations[0].targetUrl = "http://example.com/collection/page.html";
  assert.ok(validateExternalCollection(target).some((error) => /HTTPS/.test(error)));
});

test("external expectations can use the existing comparison logic", () => {
  const { reference, expectations } = normalizeExternalCollection(collection());
  const comparison = buildReferenceComparison({
    reference,
    expectations,
    observationsArtifact: {
      observations: [{
        observationId: "obs-1",
        engine: { name: "axe", label: "axe", version: "4.14.0", ruleId: "image-alt" },
        outcome: "failed",
        nativeOutcome: "failed",
        kind: "reported-failure",
        url: "https://example.com/collection/page.html",
        target: { nativeLocator: "#decorative", locatorType: "css", resolution: "resolved", matchedElements: 1 },
        actRuleIds: [],
        wcagSc: ["wcag111"],
        mapping: { status: "mapped", verified: true },
        testContext: { browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "light", contextKey: "chromium|1280x800|light" },
        message: "Images must have alternate text"
      }],
      scan: { enginesRequested: ["axe"], engineExecution: { axe: { status: "executed" } } }
    }
  });
  assert.equal(comparison.comparisons[0].status, "reference-review-required");
  assert.equal(comparison.summary.confirmedFalsePositives, 0);
});
