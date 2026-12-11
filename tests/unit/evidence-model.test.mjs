import test from "node:test";
import assert from "node:assert/strict";

import {
  COMPARISON_STATUSES,
  HYPOTHETICAL_FINDING_VOLUME,
  HYPOTHETICAL_LONGITUDINAL,
  ILLUSTRATIVE_COST_DEFAULTS,
  classifyComparison,
  estimateInvestigationCost,
  normalizeReferenceExpectation,
  summarizeEvidence,
  withDerivedTotals
} from "../../scanner/evidence-model.mjs";
import {
  renderEvidenceSummaryHtml,
  renderFindingVolumeChart,
  renderLongitudinalChart
} from "../../scanner/report-evidence.mjs";

const observation = {
  observationId: "obs-1",
  engine: { name: "axe", version: "4.14.0", ruleId: "image-alt" },
  target: { resolvedTargetId: "dom:v1:hash:/img[1]" },
  testContext: { contextKey: "chromium|1280x800|light" },
  outcome: "failed"
};

const expectation = {
  outcome: "failed",
  reviewStatus: "reviewed",
  fixtureRevision: "fixture-v1"
};

const execution = {
  status: "executed",
  targetReached: true,
  withinEngineScope: true,
  environment: "chromium|1280x800|light",
  engineVersion: "4.14.0"
};

const mapping = { status: "verified" };

const review = {
  conclusion: "confirmed-false-positive",
  author: "reviewer",
  reviewedAt: "2026-12-11",
  rationale: "The image is decorative and has an empty alt attribute in the captured DOM.",
  observationId: "obs-1",
  targetId: "dom:v1:hash:/img[1]",
  engineVersion: "4.14.0",
  fixtureRevision: "fixture-v1",
  environment: "chromium|1280x800|light"
};

function classify(overrides = {}) {
  return classifyComparison({
    expectation,
    observation,
    execution,
    mapping,
    review: undefined,
    ...overrides
  });
}

test("reference expectation names are distinct from execution and observation", () => {
  assert.equal(normalizeReferenceExpectation("failed"), "failed");
  assert.equal(normalizeReferenceExpectation("context-dependent"), "context-dependent");
  assert.equal(normalizeReferenceExpectation("unknown"), "unresolved");
  assert.equal(normalizeReferenceExpectation("nonsense"), "none");
});

test("execution errors and unreached targets are insufficient evidence", () => {
  assert.equal(classify({ execution: { status: "error", targetReached: true } }), "insufficient-execution-evidence");
  assert.equal(classify({ execution: { status: "not-executed", targetReached: true } }), "insufficient-execution-evidence");
  assert.equal(classify({ execution: { status: "executed", targetReached: false } }), "insufficient-execution-evidence");
});

test("no reference expectation is an unexpected observation, not a false positive", () => {
  assert.equal(classify({ expectation: null }), "unexpected-observation");
  assert.equal(classify({ expectation: { outcome: "none", reviewStatus: "reviewed" } }), "unexpected-observation");
});

test("unverified mappings require mapping review before any engine conclusion", () => {
  assert.equal(classify({ mapping: { status: "candidate" } }), "mapping-review-required");
  assert.equal(classify({ mapping: { status: "unmapped" } }), "mapping-review-required");
});

test("an unreviewed discrepancy and a context-dependent reference require review", () => {
  // A reported failure that conflicts with an unreviewed expectation is a
  // discrepancy and cannot be concluded without review.
  assert.equal(
    classify({ expectation: { ...expectation, outcome: "passed", reviewStatus: "unreviewed" } }),
    "reference-review-required"
  );
  assert.equal(classify({ expectation: { ...expectation, outcome: "context-dependent" } }), "reference-review-required");
});

test("a match with an unreviewed expectation stays consistent and keeps review visible", () => {
  // A matching failure is not a discrepancy. It is reported as consistent, and
  // the comparison output separately carries the unreviewed status.
  assert.equal(
    classify({ expectation: { ...expectation, reviewStatus: "unreviewed" } }),
    "consistent-with-expectation"
  );
});

test("an expected failure outside the engine scope does not become a missed failure", () => {
  assert.equal(
    classify({
      observation: { ...observation, outcome: "not-reported", kind: "not-reported" },
      execution: { status: "executed", targetReached: true, withinEngineScope: false }
    }),
    "scope-review-required"
  );
});

test("a required interaction state that was not established is insufficient evidence", () => {
  assert.equal(
    classify({ execution: { status: "executed", targetReached: true, requiredStateEstablished: false } }),
    "insufficient-execution-evidence"
  );
});

test("advisories and engine review requests are not false positives", () => {
  assert.equal(classify({ observation: { ...observation, outcome: "advisory" } }), "advisory");
  assert.equal(classify({ observation: { ...observation, outcome: "needs-review" } }), "needs-review");
});

test("expected failure observed as failure is consistent", () => {
  assert.equal(classify(), "consistent-with-expectation");
});

test("reported failure against a passing or inapplicable reference is suspected until reviewed", () => {
  assert.equal(classify({ expectation: { ...expectation, outcome: "passed" } }), "suspected-false-positive");
  assert.equal(classify({ expectation: { ...expectation, outcome: "inapplicable" } }), "suspected-false-positive");
});

test("a bound current review can confirm a false positive", () => {
  assert.equal(
    classify({ expectation: { ...expectation, outcome: "passed" }, review }),
    "confirmed-false-positive"
  );
});

test("stale or mismatched review evidence cannot confirm a conclusion", () => {
  assert.equal(
    classify({ expectation: { ...expectation, outcome: "passed" }, review: { ...review, engineVersion: "4.13.0" } }),
    "review-provenance-required"
  );
  assert.equal(
    classify({ expectation: { ...expectation, outcome: "passed" }, review: { ...review, stale: true } }),
    "review-provenance-required"
  );
  assert.equal(
    classify({ expectation: { ...expectation, outcome: "passed" }, review: { ...review, contradiction: true } }),
    "review-provenance-required"
  );
});

test("explicit passes remain distinct from non-reporting", () => {
  const pass = { ...observation, outcome: "passed" };
  assert.equal(classify({ observation: pass, expectation: { ...expectation, outcome: "passed" } }), "consistent-explicit-pass");
  assert.equal(classify({ observation: pass }), "potential-missed-failure");
  assert.equal(classify({ observation: pass, execution: { ...execution, withinEngineScope: false } }), "scope-review-required");
  assert.equal(
    classify({ observation: { ...observation, outcome: "inapplicable" }, expectation: { ...expectation, outcome: "passed" } }),
    "potential-applicability-discrepancy"
  );
});

test("silence is not a pass and missed failures require scope and review", () => {
  const silent = { ...observation, outcome: "not-reported" };
  assert.equal(classify({ observation: silent }), "potential-missed-failure");
  assert.equal(
    classify({ observation: silent, review: { ...review, conclusion: "confirmed-false-negative" } }),
    "confirmed-false-negative"
  );
  assert.equal(
    classify({ observation: silent, execution: { ...execution, withinEngineScope: false } }),
    "scope-review-required"
  );
  assert.equal(
    classify({ observation: silent, expectation: { ...expectation, outcome: "passed" } }),
    "consistent-non-reporting"
  );
  assert.equal(
    classify({ observation: silent, expectation: { ...expectation, outcome: "inapplicable" } }),
    "consistent-non-reporting"
  );
});

test("unmapped observations require investigation", () => {
  assert.equal(classify({ observation: { ...observation, outcome: "unmapped" } }), "requires-investigation");
});

test("every supported outcome is declared", () => {
  const used = [
    "insufficient-execution-evidence",
    "unexpected-observation",
    "mapping-review-required",
    "review-provenance-required",
    "reference-review-required",
    "advisory",
    "needs-review",
    "consistent-with-expectation",
    "consistent-explicit-pass",
    "consistent-non-reporting",
    "confirmed-false-positive",
    "suspected-false-positive",
    "confirmed-false-negative",
    "potential-missed-failure",
    "potential-applicability-discrepancy",
    "scope-review-required",
    "requires-investigation"
  ];
  assert.deepEqual([...new Set(used)].sort(), [...COMPARISON_STATUSES].sort());
});

test("illustrative cost defaults produce the specified outputs", () => {
  const result = estimateInvestigationCost(ILLUSTRATIVE_COST_DEFAULTS);
  assert.deepEqual(result, {
    estimatedFalsePositives: 75,
    investigationHours: 25,
    workingDays: 3.125,
    investigationCost: 2500
  });
});

test("invalid cost assumptions fail closed", () => {
  assert.throws(() => estimateInvestigationCost({ ...ILLUSTRATIVE_COST_DEFAULTS, falsePositiveRate: 1.5 }), RangeError);
  assert.throws(() => estimateInvestigationCost({ ...ILLUSTRATIVE_COST_DEFAULTS, findings: Number.NaN }), RangeError);
  assert.throws(() => estimateInvestigationCost({ ...ILLUSTRATIVE_COST_DEFAULTS, hourlyCost: -1 }), RangeError);
});

test("evidence without review says not independently assessed rather than zero false positives", () => {
  const summary = summarizeEvidence({
    observationsArtifact: {
      observations: [{ ...observation, outcome: "failed" }],
      counts: { rawFailures: 1, repeatedWithinEngine: 0 }
    },
    correlation: { counts: { insufficientEvidenceObservations: 0, notComparableObservations: 0 } },
    reviewStatus: null,
    remediationGroupCount: 1
  });

  assert.equal(summary.notIndependentlyAssessed, true);
  assert.equal(summary.counts.confirmedFalsePositives, null);
  assert.equal(summary.counts.uniqueRemediationOpportunities, 1);
  const html = renderEvidenceSummaryHtml(summary);
  assert.match(html, /Not independently assessed/);
  assert.doesNotMatch(html, /Confirmed false positives<\/dt><dd>0/);
});

test("hypothetical totals are derived, not stored", () => {
  assert.deepEqual(
    HYPOTHETICAL_FINDING_VOLUME.map((row) => row.correctFindings + row.falsePositives),
    HYPOTHETICAL_FINDING_VOLUME.map((row) => row.totalFindings)
  );
  assert.deepEqual(
    withDerivedTotals(HYPOTHETICAL_LONGITUDINAL).map((row) => row.totalFindings),
    [100, 87, 80, 76, 73]
  );
});

test("finding-volume chart has an accessible name, equivalent table and direct labels", () => {
  const html = renderFindingVolumeChart();
  assert.match(html, /role="img"/);
  assert.match(html, /aria-labelledby="finding-volume-chart-title finding-volume-chart-desc"/);
  assert.match(html, /<table/);
  assert.match(html, /<caption>Equivalent data table/);
  assert.match(html, /120 total/);
  assert.match(html, /85 total/);
  assert.match(html, /65 total/);
  assert.match(html, /Correct findings/);
  assert.match(html, /False positives/);
  assert.doesNotMatch(html, /axe-core|ALFA|Equal Access|AccessLint|Sa11y/);
});

test("longitudinal chart provides a table and text conclusion", () => {
  const html = renderLongitudinalChart();
  assert.match(html, /Fewer findings can represent better results/);
  assert.match(html, /100 total/);
  assert.match(html, /73 total/);
  assert.match(html, /<table/);
  assert.match(html, /v1\.4/);
});
