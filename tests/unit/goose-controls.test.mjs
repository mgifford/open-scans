import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  buildReferenceComparison,
  controlManifestSchema,
  loadReferenceData,
  validatePublishedControlManifest
} from "../../scanner/goose-reference.mjs";

const SITE = "https://mgifford.github.io/record-a-goose-sighting/";
const FIXTURE_DIR = new URL("../fixtures/goose-controls/", import.meta.url);

function fixture(name) {
  return JSON.parse(readFileSync(new URL(name, FIXTURE_DIR), "utf8"));
}

const CONTROLS = fixture("controls.json");
const FIXTURES = fixture("fixtures.json");
const DEFECTS = fixture("defects.json");
const PROVENANCE = fixture("provenance.json");
const REVIEWS = fixture("reviews.json");

function clone(value) {
  return structuredClone(value);
}

function reviewedControls() {
  const manifest = clone(CONTROLS);
  for (const control of manifest.controls) {
    control.reviewStatus.lifecycle = "reviewed";
    control.reviewStatus.dimensions.independentReview = "reviewed";
  }
  return manifest;
}

function load({ controls = CONTROLS, fixtures = FIXTURES, defects = DEFECTS, siteRoot = SITE } = {}) {
  return loadReferenceData({
    defectManifest: defects,
    fixtureManifest: fixtures,
    provenance: PROVENANCE,
    reviewIndex: REVIEWS,
    controlManifest: controls,
    siteRoot
  });
}

function observation(overrides = {}) {
  return {
    observationId: "obs-control-1",
    engine: { name: "axe", label: "axe", version: "4.14.0", ruleId: "image-alt" },
    outcome: "failed",
    nativeOutcome: "failed",
    kind: "reported-failure",
    url: `${SITE}resources/`,
    target: {
      nativeLocator: "#resources-hero-illustration",
      locatorType: "css",
      resolution: "resolved",
      resolvedTargetId: "dom:v1:hash:/img[1]",
      matchedElements: 1
    },
    actRuleIds: [],
    wcagSc: ["wcag111"],
    mapping: { status: "mapped", verified: true },
    testContext: {
      browser: "chromium",
      viewport: { width: 1280, height: 800 },
      colorScheme: "light",
      contextKey: "chromium|1280x800|light"
    },
    message: "Images must have alternate text",
    rawEvidenceRef: "report.json#/results/0/axe/failures/0",
    ...overrides
  };
}

function artifact(items = [observation()], { executions = [], engines = ["axe"] } = {}) {
  return {
    observations: items,
    executions,
    scan: { enginesRequested: engines, engineExecution: Object.fromEntries(engines.map((engine) => [engine, { status: "executed" }])) }
  };
}

function execution(overrides = {}) {
  return {
    engine: "axe",
    engineVersion: "4.14.0",
    url: `${SITE}resources/`,
    status: "executed",
    targetReached: true,
    requiredStateEstablished: true,
    withinEngineScope: true,
    interactionState: null,
    target: { type: "css", value: "#resources-hero-illustration" },
    testContext: {
      browser: "chromium",
      viewport: { width: 1280, height: 800 },
      colorScheme: "light",
      contextKey: "chromium|1280x800|light"
    },
    ...overrides
  };
}

function reviewFor(comparison, overrides = {}) {
  return {
    observationId: comparison.observation.observationId,
    targetId: comparison.observation.target.resolvedTargetId,
    engineVersion: comparison.observation.engine.version,
    environment: "chromium|1280x800|light",
    fixtureRevision: comparison.fixtureRevision,
    referenceRevision: comparison.referenceDigest,
    reviewStatus: "reviewed",
    conclusion: "confirmed-false-positive",
    author: "reviewer",
    reviewedAt: "2026-12-11",
    rationale: "The captured DOM shows the image is decorative and the finding does not apply.",
    evidenceRefs: [comparison.observation.rawEvidenceRef],
    ...overrides
  };
}

test("the published control manifest is ingested with its collections kept distinct", () => {
  assert.equal(controlManifestSchema(CONTROLS), "published");
  assert.deepEqual(validatePublishedControlManifest(CONTROLS, {
    fixtureManifest: FIXTURES,
    defectManifest: DEFECTS,
    siteRoot: SITE
  }), []);

  const data = load();
  assert.equal(data.reference.controlManifestStatus, "published-validated");
  assert.equal(data.reference.controlManifestSchemaVersion, "known-controls-published/1");
  assert.equal(data.reference.controlRegistryVersion, "known-controls/1");
  assert.deepEqual(data.reference.controlCounts, {
    curated: 6,
    actExamples: 3,
    comparisonControls: 2,
    curatedExpectations: 9,
    upstreamObservations: 0
  });
  assert.equal(data.reference.controls.length, 6);
  assert.equal(data.reference.actExampleLinks.length, 3);
  assert.equal(data.reference.comparisonControls.length, 2);
  assert.equal(data.reference.syntheticControlData, false);
  assert.match(data.reference.referenceDigest, /^[a-f0-9]{64}$/);
});

test("a control contributes one expectation per declared WCAG requirement", () => {
  const data = load();
  const kestrel = data.expectations.filter((expectation) => expectation.controlId === "kestrel-inactive-receipt");
  assert.equal(kestrel.length, 2);
  assert.deepEqual(kestrel.map((expectation) => expectation.expected).sort(), ["inapplicable", "passed"]);
  assert.deepEqual(kestrel.map((expectation) => expectation.requirement.wcagCriteria[0]).sort(), ["1.4.3", "4.1.2"]);
  assert.equal(kestrel.every((expectation) => expectation.url === `${SITE}kestrel/confirmation.html`), true);
});

test("ACT examples reuse the existing fixture expectations instead of executing twice", () => {
  const data = load();
  assert.equal(data.expectations.filter((expectation) => expectation.kind === "act-example").length, 0);
  assert.equal(data.reference.actExampleLinks.filter((entry) => entry.reused).length, 3);
  assert.equal(data.reference.actExampleLinks.filter((entry) => !entry.reused).length, 0);
  assert.equal(new Set(data.expectations.map((expectation) => expectation.id)).size, data.expectations.length);
});

test("an ACT example is added once when no fixture manifest is supplied", () => {
  const data = load({ fixtures: null, controls: CONTROLS });
  assert.equal(data.expectations.filter((expectation) => expectation.kind === "act-example").length, 3);
  assert.equal(data.reference.actExampleLinks.filter((entry) => entry.reused).length, 0);
});

test("comparison controls remain relationships, not additional expectations", () => {
  const data = load();
  assert.equal(data.reference.comparisonControls.length, 2);
  assert.equal(data.reference.comparisonControls.every((entry) => entry.resolved), true);
  const expectationIds = new Set(data.expectations.map((expectation) => expectation.id));
  for (const relationship of data.reference.comparisonControls) {
    assert.equal(expectationIds.has(relationship.id), false);
    assert.match(relationship.linkedExpectationId, /^defect:/);
  }
});

test("unsupported schemas, duplicate identifiers, unsafe URLs and invalid outcomes fail closed", () => {
  const unsupported = clone(CONTROLS);
  unsupported.schemaVersion = "known-controls/99";
  assert.ok(validatePublishedControlManifest(unsupported, { siteRoot: SITE }).some((error) => /schemaVersion/.test(error)));

  const duplicate = clone(CONTROLS);
  duplicate.controls.push(clone(duplicate.controls[0]));
  duplicate.counts.curated = duplicate.controls.length;
  assert.ok(validatePublishedControlManifest(duplicate, { siteRoot: SITE }).some((error) => /duplicate control id/.test(error)));

  const escaped = clone(CONTROLS);
  escaped.controls[0].url = "https://example.com/not-goose/";
  assert.ok(validatePublishedControlManifest(escaped, { siteRoot: SITE }).some((error) => /not permitted/.test(error)));

  const badOutcome = clone(CONTROLS);
  badOutcome.controls[0].expectations[0].outcome = "definitely-passed";
  assert.ok(validatePublishedControlManifest(badOutcome, { siteRoot: SITE }).some((error) => /invalid outcome/.test(error)));

  const danglingFixture = clone(CONTROLS);
  danglingFixture.actExamples[0].fixtureId = "missing-fixture";
  assert.ok(validatePublishedControlManifest(danglingFixture, {
    fixtureManifest: FIXTURES,
    siteRoot: SITE
  }).some((error) => /not in the fixture manifest/.test(error)));

  assert.throws(() => load({ controls: unsupported }), /Reference data is not usable/);
});

test("a missing optional collection is accepted and reported as zero", () => {
  const minimal = clone(CONTROLS);
  delete minimal.actExamples;
  delete minimal.comparisonControls;
  delete minimal.counts.actExamples;
  delete minimal.counts.comparisonControls;
  assert.deepEqual(validatePublishedControlManifest(minimal, {
    fixtureManifest: FIXTURES,
    defectManifest: DEFECTS,
    siteRoot: SITE
  }), []);
  const data = load({ controls: minimal });
  assert.equal(data.reference.controlCounts.actExamples, 0);
  assert.equal(data.reference.controlCounts.comparisonControls, 0);
});

test("upstream observations are preserved separately and a confirmed one needs retest evidence", () => {
  const withObservation = clone(CONTROLS);
  withObservation.controls[0].observations.push({
    id: "upstream-observation-1",
    engine: "axe",
    engineVersion: "4.14.0",
    ruleId: "color-contrast",
    reportedOutcome: "violation",
    message: "Contrast",
    wcag: { standard: "WCAG 2.2", criterion: "1.4.3", level: "AA" },
    reviewStatus: "unreviewed",
    procedure: "Open the page and inspect the control.",
    evidence: "screenshot.png"
  });
  const data = load({ controls: withObservation });
  assert.equal(data.reference.controls[0].upstreamObservations.length, 1);
  assert.equal(data.reference.controlCounts.upstreamObservations, 1);
  assert.equal(data.expectations.some((expectation) => expectation.sourceId === "upstream-observation-1"), false);

  const invalid = clone(withObservation);
  invalid.controls[0].observations[0].reviewStatus = "confirmed-false-positive";
  const errors = validatePublishedControlManifest(invalid, {
    fixtureManifest: FIXTURES,
    defectManifest: DEFECTS,
    siteRoot: SITE
  });
  assert.ok(errors.some((error) => /retestEvidence/.test(error)));
});

test("an unreviewed conforming control with a reported failure requires reference review", () => {
  const data = load();
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });
  const entry = comparison.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");
  assert.equal(entry.status, "reference-review-required");
  assert.equal(comparison.summary.suspectedFalsePositives, 0);
  assert.equal(comparison.summary.notIndependentlyReviewed, true);
  assert.equal(comparison.controlMatrix.counts.confirmedFalsePositives, 0);
  assert.equal(comparison.controlMatrix.counts.notIndependentlyReviewed, true);
});

test("a reviewed conforming control with a reported failure is a potential false positive", () => {
  const data = load({ controls: reviewedControls() });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });
  const entry = comparison.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");
  assert.equal(entry.status, "suspected-false-positive");
  assert.equal(entry.match.mappingStatus, "direct-wcag-verified");
  assert.equal(comparison.summary.suspectedFalsePositives, 1);
  assert.equal(comparison.summary.confirmedFalsePositives, 0);
});

test("a confirmed false positive needs a review bound to the exact evidence", () => {
  const data = load({ controls: reviewedControls() });
  const first = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact()
  });
  const entry = first.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");

  const confirmed = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [reviewFor(entry)]
  });
  const confirmedEntry = confirmed.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");
  assert.equal(confirmedEntry.status, "confirmed-false-positive");
  assert.equal(confirmed.summary.confirmedFalsePositives, 1);
  assert.equal(confirmed.summary.notIndependentlyReviewed, false);

  const stale = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [reviewFor(entry, { engineVersion: "4.13.0" })]
  });
  assert.equal(stale.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose").status, "review-provenance-required");

  const wrongRevision = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [reviewFor(entry, { referenceRevision: "f".repeat(64) })]
  });
  assert.equal(wrongRevision.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose").status, "review-provenance-required");

  const contradictory = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [reviewFor(entry, { conflict: true })]
  });
  assert.equal(contradictory.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose").status, "review-provenance-required");

  const twoCurrentReviews = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact(),
    reviews: [
      reviewFor(entry),
      reviewFor(entry, { conclusion: "confirmed-failure" })
    ]
  });
  assert.equal(twoCurrentReviews.comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose").status, "review-provenance-required");
});

test("an expected-inapplicable control with a reported failure is an applicability discrepancy", () => {
  const data = load({ controls: reviewedControls() });
  const entry = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({
        observationId: "obs-kestrel-contrast",
        engine: { name: "axe", label: "axe", version: "4.14.0", ruleId: "color-contrast" },
        url: `${SITE}kestrel/confirmation.html`,
        target: { nativeLocator: "#download-receipt", locatorType: "css", resolution: "resolved", matchedElements: 1 },
        wcagSc: ["wcag143"],
        message: "Elements must meet minimum color contrast ratio thresholds"
      })
    ])
  }).comparisons.find((item) => item.expectation.id === "control:kestrel-inactive-receipt:1.4.3");
  assert.equal(entry.status, "suspected-false-positive");
  assert.equal(entry.expectation.expected, "inapplicable");
});

test("silence becomes consistent non-reporting only from an explicit execution record", () => {
  const data = load();
  const withoutExecution = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([])
  });
  assert.equal(withoutExecution.summary.derivedNotReportedObservations, 0);
  assert.equal(withoutExecution.unobservedExpectations.some((entry) => entry.id === "control:resources-decorative-goose:1.1.1"), true);

  const withExecution = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([], { executions: [execution()] })
  });
  const entry = withExecution.comparisons.find((item) => item.expectation.id === "control:resources-decorative-goose:1.1.1");
  assert.equal(withExecution.summary.derivedNotReportedObservations, 1);
  assert.equal(entry.status, "consistent-non-reporting");
  assert.equal(entry.observation.derived, true);
  assert.equal(entry.observation.outcome, "not-reported");
  assert.equal(entry.execution.targetReached, true);
});

test("an interaction-dependent control is insufficient without a recorded state", () => {
  const data = load();
  const missing = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({
        observationId: "obs-filter-status",
        url: `${SITE}resources/`,
        target: { nativeLocator: "#resource-filter-status", locatorType: "css", resolution: "resolved", matchedElements: 1 },
        wcagSc: ["wcag413"],
        message: "Status messages must be announced"
      })
    ])
  }).comparisons.find((item) => item.expectation.id === "control:resources-filter-status:4.1.3");
  assert.equal(missing.status, "insufficient-execution-evidence");
  assert.equal(missing.execution.status, "unsupported");

  const established = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({
        observationId: "obs-filter-status",
        url: `${SITE}resources/`,
        target: { nativeLocator: "#resource-filter-status", locatorType: "css", resolution: "resolved", matchedElements: 1 },
        wcagSc: ["wcag413"],
        interactionState: "filter-updated",
        message: "Status messages must be announced"
      })
    ])
  }).comparisons.find((item) => item.expectation.id === "control:resources-filter-status:4.1.3");
  assert.equal(established.status, "reference-review-required");
  assert.equal(established.execution.requiredStateEstablished, true);
});

test("an unverified WCAG claim is a mapping review, not a false positive", () => {
  const data = load({ controls: reviewedControls() });
  const entry = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([observation({ mapping: { status: "mapped", verified: false } })])
  }).comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");
  assert.equal(entry.status, "mapping-review-required");
  assert.equal(entry.match.mappingStatus, "unverified");
});

test("an ambiguous locator requires investigation and is not treated as a pass or a false positive", () => {
  const data = load({ controls: reviewedControls() });
  const entry = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({
        target: {
          nativeLocator: ".resource-inline-link",
          locatorType: "css",
          resolution: "ambiguous",
          matchedElements: 4
        },
        wcagSc: ["wcag258"],
        message: "Target size"
      })
    ])
  }).comparisons.find((item) => item.expectation.controlId === "resources-inline-resource-link");
  assert.equal(entry.status, "requires-investigation");
  assert.match(entry.match.ambiguity, /ambiguous/);
});

test("a failure on a conforming control for a different requirement is not suppressed", () => {
  const data = load({ controls: reviewedControls() });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({
        observationId: "obs-unrelated",
        wcagSc: ["wcag258"],
        message: "Target size failure on the same image"
      })
    ])
  });
  assert.equal(comparison.comparisons.some((entry) => entry.expectation.controlId === "resources-decorative-goose"), false);
  assert.equal(comparison.unmatchedObservations.some((entry) => entry.observationId === "obs-unrelated"), true);
});

test("a frame or shadow context that differs from the reference does not match", () => {
  const data = load({ controls: reviewedControls() });
  const comparison = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({
        observationId: "obs-framed",
        target: {
          nativeLocator: "#resources-hero-illustration",
          locatorType: "css",
          resolution: "resolved",
          matchedElements: 1,
          framePath: ["/iframe[1]"]
        }
      })
    ])
  });
  assert.equal(comparison.comparisons.some((entry) => entry.observation.observationId === "obs-framed"), false);
  assert.equal(comparison.unmatchedObservations.some((entry) => entry.observationId === "obs-framed"), true);
});

test("an environment requirement that is not evidenced makes the comparison insufficient", () => {
  const controls = reviewedControls();
  controls.controls.find((control) => control.id === "resources-decorative-goose").environment = "forced-colors";
  const data = load({ controls });
  const entry = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([observation()])
  }).comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");
  assert.equal(entry.status, "insufficient-execution-evidence");
  assert.equal(entry.execution.status, "environment-unavailable");
});

test("an execution error and an unreached target are insufficient evidence", () => {
  const data = load();
  const errored = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: {
      observations: [observation()],
      scan: { enginesRequested: ["axe"], engineExecution: { axe: { status: "failed" } } }
    }
  }).comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");
  assert.equal(errored.status, "insufficient-execution-evidence");
  assert.equal(errored.execution.status, "execution-error");

  const unreached = buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: artifact([
      observation({ target: { nativeLocator: "#resources-hero-illustration", locatorType: "css", resolution: "unresolved" } })
    ])
  }).comparisons.find((item) => item.expectation.controlId === "resources-decorative-goose");
  assert.equal(unreached.status, "insufficient-execution-evidence");
});
