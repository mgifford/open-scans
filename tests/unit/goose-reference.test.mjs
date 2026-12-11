import test from "node:test";
import assert from "node:assert/strict";

import {
  GOOSE_REFERENCE_SCHEMA_VERSION,
  SYNTHETIC_CONTROL_SCHEMA_VERSION,
  buildReferenceComparison,
  loadReferenceData,
  validateControlManifest,
  validateDefectManifest
} from "../../scanner/goose-reference.mjs";

const SITE = "https://mgifford.github.io/record-a-goose-sighting/";

function manifest(defectOverrides = {}, overrides = {}) {
  return {
    schemaVersion: "known-defects/1",
    registryVersion: "known-defects/1",
    siteUrl: SITE,
    sources: [{ path: "data/defects.json", kind: "defect-record", description: "fixture", sha256: "a".repeat(64) }],
    counts: { defects: 1 },
    defects: [
      {
        id: "missing-button-name",
        title: "Button has no accessible name",
        url: "lab/button/",
        classification: "act-rule-failure",
        locators: [{ type: "css", value: "#test-target" }],
        interactionSteps: [],
        environment: null,
        wcag: [{ criterion: "4.1.2", status: "claimed" }],
        actRules: [{ ruleId: "97a4e1", status: "failed" }],
        reviewStatus: {
          lifecycle: "reproduced-automatically",
          dimensions: { independentReview: "not-run" }
        },
        fingerprint: {
          value: "b".repeat(64),
          pattern: { value: "c".repeat(64) }
        },
        ...defectOverrides
      }
    ],
    ...overrides
  };
}

function observation(overrides = {}) {
  return {
    observationId: "obs-button-1",
    engine: { name: "axe", version: "4.14.0", ruleId: "button-name" },
    outcome: "failed",
    nativeOutcome: "failed",
    url: `${SITE}lab/button/`,
    target: {
      nativeLocator: "#test-target",
      locatorType: "css",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:hash:/button[1]"
    },
    actRuleIds: ["97a4e1"],
    wcagSc: ["wcag412"],
    testContext: { contextKey: "chromium|1280x800|light", browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "light" },
    htmlEvidence: "<button id=\"test-target\"></button>",
    message: "Button has no accessible name",
    rawEvidenceRef: "report.json#/results/0/axe/failures/0",
    mapping: { status: "verified" },
    ...overrides
  };
}

function artifact(items = [observation()]) {
  return {
    observations: items,
    scan: { engineExecution: { axe: { status: "executed" } } }
  };
}

function reviewedReview(overrides = {}) {
  return {
    observationId: "obs-button-1",
    targetId: "dom:v1:hash:/button[1]",
    engineVersion: "4.14.0",
    environment: "chromium|1280x800|light",
    reviewStatus: "reviewed",
    conclusion: "confirmed-false-positive",
    author: "reviewer",
    reviewedAt: "2026-12-11",
    rationale: "The button receives its accessible name from a labelled reference in the captured DOM.",
    evidenceRefs: ["report.json#/results/0/axe/failures/0"],
    fixtureRevision: "b".repeat(64),
    ...overrides
  };
}

test("the published defect manifest schema and reviewed digests are accepted", () => {
  assert.deepEqual(validateDefectManifest(manifest()), []);
  const data = loadReferenceData({ defectManifest: manifest(), siteRoot: SITE });
  assert.equal(data.expectations[0].source, "defect-manifest");
  assert.equal(data.expectations[0].referenceExpectation, "failed");
  assert.equal(data.expectations[0].reviewStatus, "unreviewed");
  assert.equal(data.reference.registryVersion, "known-defects/1");
  assert.match(data.reference.datasetDigest, /^[a-f0-9]{64}$/);
  assert.match(data.reference.sourceDigests["data/defects.json"], /^[a-f0-9]{64}$/);
});

test("unknown schema versions and malformed fingerprints fail closed", () => {
  const unknown = manifest({}, { schemaVersion: "known-defects/99" });
  assert.ok(validateDefectManifest(unknown).some((error) => /schemaVersion/.test(error)));

  const badFingerprint = manifest({ fingerprint: { value: "short" } });
  assert.ok(validateDefectManifest(badFingerprint).some((error) => /fingerprint/.test(error)));

  assert.throws(
    () => loadReferenceData({ defectManifest: unknown, siteRoot: SITE }),
    /Reference data is not usable/
  );
});

test("an unreviewed matching failure is consistent, not a false-positive verdict", () => {
  const data = loadReferenceData({ defectManifest: manifest(), siteRoot: SITE });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });

  assert.equal(comparison.schemaVersion, GOOSE_REFERENCE_SCHEMA_VERSION);
  assert.equal(comparison.comparisons.length, 1);
  assert.equal(comparison.comparisons[0].status, "consistent-with-expectation");
  assert.equal(comparison.comparisons[0].expectation.reviewStatus, "unreviewed");
  assert.equal(comparison.summary.suspectedFalsePositives, 0);
  assert.equal(comparison.summary.notIndependentlyReviewed, true);
  assert.match(comparison.comparisons[0].interpretation, /review status is reported separately/i);
});

test("a reviewed expectation is bound to fixture revision and evidence", () => {
  const reviewed = manifest({
    reviewStatus: { lifecycle: "reviewed", dimensions: { independentReview: "verified" } }
  });
  const data = loadReferenceData({ defectManifest: reviewed, siteRoot: SITE });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });

  assert.equal(comparison.comparisons[0].status, "consistent-with-expectation");
  assert.equal(comparison.comparisons[0].referenceDatasetDigest, data.reference.datasetDigest);
  assert.equal(comparison.comparisons[0].fixtureRevision, "b".repeat(64));
});

test("a conforming control reported as failing is suspected until reviewed, then confirmed", () => {
  const controlManifest = {
    schemaVersion: SYNTHETIC_CONTROL_SCHEMA_VERSION,
    controls: [{
      id: "named-button-control",
      title: "Button with an accessible name",
      urlPath: "lab/button/",
      target: { selector: "#test-target" },
      requirement: { type: "act", id: "97a4e1" },
      expected: "passed",
      reviewStatus: "reviewed",
      note: "Synthetic integration fixture; not a published Goose observation."
    }]
  };
  assert.deepEqual(validateControlManifest(controlManifest), []);
  const base = manifest();
  base.defects[0].url = "lab/unrelated/";
  const data = loadReferenceData({
    defectManifest: base,
    siteRoot: SITE,
    controlManifest
  });
  assert.equal(data.expectations.find((entry) => entry.kind === "control").source, "synthetic-control-manifest");

  const unreviewed = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });
  assert.equal(unreviewed.comparisons[0].status, "suspected-false-positive");
  assert.equal(unreviewed.summary.notIndependentlyReviewed, true);

  const confirmed = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [reviewedReview({
      referenceRevision: data.reference.referenceDigest,
      fixtureRevision: unreviewed.comparisons[0].fixtureRevision
    })]
  });
  assert.equal(confirmed.comparisons[0].status, "confirmed-false-positive");
  assert.equal(confirmed.summary.confirmedFalsePositives, 1);
  assert.equal(confirmed.summary.notIndependentlyReviewed, false);
  assert.match(confirmed.reference.externalReviewDigest, /^[a-f0-9]{64}$/);
});

test("stale review evidence does not confirm a control false positive", () => {
  const controlManifest = {
    schemaVersion: SYNTHETIC_CONTROL_SCHEMA_VERSION,
    controls: [{
      id: "named-button-control",
      urlPath: "lab/button/",
      target: { selector: "#test-target" },
      requirement: { type: "act", id: "97a4e1" },
      expected: "passed",
      reviewStatus: "reviewed"
    }]
  };
  const base = manifest();
  base.defects[0].url = "lab/unrelated/";
  const data = loadReferenceData({ defectManifest: base, siteRoot: SITE, controlManifest });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [reviewedReview({ engineVersion: "4.13.0", referenceRevision: data.reference.referenceDigest })]
  });
  assert.equal(comparison.comparisons[0].status, "review-provenance-required");
});

test("unmatched observations are unexpected, never automatically false positives", () => {
  const data = loadReferenceData({ defectManifest: manifest(), siteRoot: SITE });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([observation({ observationId: "other", url: `${SITE}lab/other/` })])
  });
  assert.equal(comparison.comparisons.length, 0);
  assert.equal(comparison.summary.unmatchedObservations, 1);
  assert.equal(comparison.summary.unobservedExpectations, 1);
  assert.equal(comparison.unmatchedObservations[0].status, "unexpected-observation");
  assert.equal(comparison.unobservedExpectations[0].status, "not-observed");
});

test("interaction-dependent references report missing execution, not a false negative", () => {
  const data = loadReferenceData({
    defectManifest: manifest({ interactionSteps: [{ action: "click", selector: "#open" }] }),
    siteRoot: SITE
  });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });
  assert.equal(comparison.comparisons[0].execution.status, "interaction-not-completed");
  assert.equal(comparison.comparisons[0].status, "insufficient-execution-evidence");
});

test("optional fixture and review manifests are consumed when supplied", () => {
  const fixtures = {
    schemaVersion: "act-lab-fixture/2",
    cases: [{
      id: "button-control",
      urlPath: "lab/button/",
      act: { ruleId: "97a4e1" },
      expected: "passed",
      review: "unreviewed",
      target: { scope: "light-dom", selector: "#test-target" },
      readySelector: "[data-ready]"
    }]
  };
  const provenance = {
    schemaVersion: "act-lab-provenance/1",
    repositoryCommit: "d".repeat(40),
    manifest: { sha256: "e".repeat(64) }
  };
  const reviews = {
    schemaVersion: "fixture-review-index/1",
    records: [{ fixtureId: "button-control", status: "unreviewed", expectedOutcome: "passed" }]
  };
  const data = loadReferenceData({
    defectManifest: manifest(),
    fixtureManifest: fixtures,
    provenance,
    reviewIndex: reviews,
    siteRoot: SITE
  });
  assert.equal(data.expectations.some((entry) => entry.source === "fixture-manifest"), true);
  assert.equal(data.reference.repositoryCommit, "d".repeat(40));
  assert.match(data.reference.provenanceDigest, /^[a-f0-9]{64}$/);
  assert.equal(data.reference.controlManifestStatus, "not-available");
});

test("a full fingerprint match is used before locator fallback", () => {
  const data = loadReferenceData({ defectManifest: manifest(), siteRoot: SITE });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({
        target: {
          nativeLocator: "#different-locator",
          locatorType: "css",
          resolution: "resolved",
          resolvedTargetId: "dom:v1:hash:/button[1]"
        },
        fingerprints: {
          legacy: null,
          occurrence: { value: "b".repeat(64), displayId: "A11Y-OCC-BBBBBBBBBBBB" },
          pattern: { value: "c".repeat(64), displayId: "A11Y-PAT-CCCCCCCCCCCC" }
        }
      })
    ])
  });
  assert.equal(comparison.comparisons.length, 1);
  assert.equal(comparison.comparisons[0].match.kind, "full-fingerprint");
  assert.equal(comparison.comparisons[0].status, "consistent-with-expectation");
  assert.equal(comparison.comparisons[0].expectation.reviewStatus, "unreviewed");
});

test("a short display id is not accepted as a full reference fingerprint", () => {
  // The validator is the gate; loadReferenceData must not silently accept a display id.
  assert.throws(
    () => loadReferenceData({ defectManifest: manifest({ fingerprint: { value: "A11Y-OCC-BBBBBBBBBBBB" } }), siteRoot: SITE }),
    /Reference data is not usable/
  );
});

test("the discrepancy report distinguishes suspected, confirmed and unreviewed states with filters", async () => {
  const {
    renderReferenceComparisonDocument,
    renderReferenceComparisonHtml,
    renderReferenceComparisonMarkdown
  } = await import("../../scanner/goose-reference.mjs");
  const controlManifest = {
    schemaVersion: SYNTHETIC_CONTROL_SCHEMA_VERSION,
    controls: [{
      id: "named-button-control",
      title: "Button with an accessible name",
      urlPath: "lab/button/",
      target: { selector: "#test-target" },
      requirement: { type: "act", id: "97a4e1" },
      expected: "passed",
      reviewStatus: "reviewed"
    }]
  };
  const base = manifest();
  base.defects[0].url = "lab/unrelated/";
  const data = loadReferenceData({ defectManifest: base, siteRoot: SITE, controlManifest });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });
  const html = renderReferenceComparisonHtml(comparison);
  assert.match(html, /Potential incorrect findings and applicability discrepancies/);
  assert.match(html, /id="reference-filter-engine"/);
  assert.match(html, /id="reference-filter-act"/);
  assert.match(html, /id="reference-filter-wcag"/);
  assert.match(html, /id="reference-filter-review"/);
  assert.match(html, /id="reference-filter-status"/);
  assert.match(html, /id="reference-filter-fixture"/);
  assert.match(html, /id="reference-filter-resolution"/);
  assert.match(html, /Suspected false positive/);
  assert.match(html, /Not independently reviewed/);
  assert.doesNotMatch(html, /Confirmed false positives<\/dt><dd>0/);
  const doc = renderReferenceComparisonDocument(comparison);
  assert.match(doc, /<main id="main-content">/);
  assert.match(doc, /href="#main-content"/);
  const markdown = renderReferenceComparisonMarkdown(comparison);
  assert.match(markdown, /## Potential incorrect findings and applicability discrepancies/);
  assert.match(markdown, /Not independently reviewed/);
});

test("confirmed false positives are visually and semantically distinct in the discrepancy report", async () => {
  const { renderReferenceComparisonHtml } = await import("../../scanner/goose-reference.mjs");
  const controlManifest = {
    schemaVersion: SYNTHETIC_CONTROL_SCHEMA_VERSION,
    controls: [{
      id: "named-button-control",
      urlPath: "lab/button/",
      target: { selector: "#test-target" },
      requirement: { type: "act", id: "97a4e1" },
      expected: "passed",
      reviewStatus: "reviewed"
    }]
  };
  const base = manifest();
  base.defects[0].url = "lab/unrelated/";
  const data = loadReferenceData({ defectManifest: base, siteRoot: SITE, controlManifest });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [reviewedReview({
      referenceRevision: data.reference.referenceDigest,
      fixtureRevision: "control:named-button-control"
    })]
  });
  const html = renderReferenceComparisonHtml(comparison);
  assert.match(html, /Confirmed false positive/);
  assert.match(html, /class="evidence-state confirmed"/);
  assert.match(html, /data-status="confirmed-false-positive"/);
  assert.doesNotMatch(html, /class="evidence-state unconfirmed">Confirmed false positive/);
});
