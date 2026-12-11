/**
 * Explicit accessibility evidence dimensions.
 *
 * A finding is not one status. Reference expectation, execution status,
 * observed outcome and reviewed conclusion answer different questions and must
 * not be collapsed into each other. This module names those dimensions,
 * compares a reference expectation with an observation without promoting
 * silence to a pass, and derives transparent report counts.
 *
 * Nothing here ranks engines. A count of reported findings is not a quality
 * score, and a difference in volume is not evidence of a difference in ability.
 *
 * @module evidence-model
 */

export const EVIDENCE_MODEL_VERSION = "evidence-model/1";

export const REFERENCE_EXPECTATIONS = Object.freeze([
  "failed",
  "passed",
  "inapplicable",
  "context-dependent",
  "unresolved",
  "none"
]);

export const EXECUTION_STATUSES = Object.freeze([
  "executed",
  "not-executed",
  "unsupported",
  "execution-error",
  "target-not-reached",
  "interaction-not-completed",
  "environment-unavailable"
]);

export const OBSERVED_OUTCOMES = Object.freeze([
  "reported-failure",
  "explicit-pass",
  "reported-inapplicable",
  "advisory",
  "needs-review",
  "not-reported",
  "unmapped"
]);

export const REVIEWED_CONCLUSIONS = Object.freeze([
  "confirmed-failure",
  "confirmed-false-positive",
  "confirmed-false-negative",
  "appropriate-non-reporting",
  "valid-advisory",
  "incorrect-reference-expectation",
  "incorrect-act-mapping",
  "incorrect-wcag-mapping",
  "scanner-integration-problem",
  "documented-reporting-policy-difference",
  "unresolved-interpretation"
]);

export const COMPARISON_STATUSES = Object.freeze([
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
]);

const EXECUTION_ALIASES = Object.freeze({
  executed: "executed",
  "not-run": "not-executed",
  notRun: "not-executed",
  "not executed": "not-executed",
  unsupported: "unsupported",
  error: "execution-error",
  failed: "execution-error",
  "execution-error": "execution-error",
  "target-not-reached": "target-not-reached",
  "target-unresolved": "target-not-reached",
  "target-ambiguous": "target-not-reached",
  "interaction-not-completed": "interaction-not-completed",
  "environment-unavailable": "environment-unavailable"
});

const OBSERVATION_ALIASES = Object.freeze({
  failed: "reported-failure",
  "reported-failure": "reported-failure",
  passed: "explicit-pass",
  "explicit-pass": "explicit-pass",
  inapplicable: "reported-inapplicable",
  "reported-inapplicable": "reported-inapplicable",
  advisory: "advisory",
  warning: "advisory",
  "needs-review": "needs-review",
  cantTell: "needs-review",
  "not-reported": "not-reported",
  notReported: "not-reported",
  unmapped: "unmapped"
});

const REVIEW_ALIASES = Object.freeze({
  "false-positive": "confirmed-false-positive",
  "confirmed-false-positive": "confirmed-false-positive",
  "false-negative": "confirmed-false-negative",
  "confirmed-false-negative": "confirmed-false-negative",
  "confirmed-failure": "confirmed-failure",
  "confirmed-error": "confirmed-failure",
  "appropriate-non-reporting": "appropriate-non-reporting",
  "valid-advisory": "valid-advisory",
  "incorrect-observation": "confirmed-false-positive",
  "incorrect-reference-expectation": "incorrect-reference-expectation",
  "incorrect-act-mapping": "incorrect-act-mapping",
  "incorrect-wcag-mapping": "incorrect-wcag-mapping",
  "scanner-integration-problem": "scanner-integration-problem",
  "documented-reporting-policy-difference": "documented-reporting-policy-difference",
  "unresolved-interpretation": "unresolved-interpretation"
});

function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== null);
}

export function normalizeExecutionStatus(value) {
  const raw = String(value ?? "executed").trim();
  return EXECUTION_ALIASES[raw] ?? (EXECUTION_STATUSES.includes(raw) ? raw : "not-executed");
}

export function normalizeReferenceExpectation(value) {
  const raw = String(value ?? "none").trim().toLowerCase();
  if (raw === "fail" || raw === "expected-failure") return "failed";
  if (raw === "pass" || raw === "expected-pass") return "passed";
  if (raw === "inapplicable" || raw === "expected-inapplicable") return "inapplicable";
  if (raw === "context-dependent" || raw === "context") return "context-dependent";
  if (raw === "unresolved" || raw === "unknown") return "unresolved";
  return REFERENCE_EXPECTATIONS.includes(raw) ? raw : "none";
}

export function normalizeObservedOutcome(observation) {
  const explicit = observation?.kind ?? observation?.observedOutcome ?? observation?.outcome ?? observation?.status;
  if (explicit === undefined || explicit === null || explicit === "") {
    return observation?.ruleId || observation?.mapping ? "not-reported" : "unmapped";
  }
  const raw = String(explicit).trim();
  return OBSERVATION_ALIASES[raw] ?? (OBSERVED_OUTCOMES.includes(raw) ? raw : "unmapped");
}

export function normalizeReviewedConclusion(value) {
  const raw = String(value ?? "").trim();
  return REVIEW_ALIASES[raw] ?? (REVIEWED_CONCLUSIONS.includes(raw) ? raw : null);
}

/**
 * A confirmed conclusion is only usable when it is bound to the evidence it
 * describes. Contradictory or stale reviews stay visible as an investigation
 * requirement; they are never silently treated as current.
 *
 * @returns {{valid: boolean, conclusion: string|null, reasons: string[]}}
 */
export function validateReviewEvidence(review, { observation = null, expectation = null, execution = null } = {}) {
  if (!review) return { valid: false, conclusion: null, reasons: ["no review"] };
  const conclusion = normalizeReviewedConclusion(review.conclusion ?? review.decision);
  const reasons = [];

  if (!conclusion) reasons.push("no recognised reviewed conclusion");
  if (review.stale === true || review.provenanceStatus === "stale" || review.supersededBy) {
    reasons.push("review is marked stale or superseded");
  }
  if (review.conflict === true || review.contradiction === true || review.contradictoryReview === true) {
    reasons.push("review conflicts with another current review");
  }
  if (conclusion && conclusion.startsWith("confirmed-")) {
    if (!review.author) reasons.push("missing review author");
    if (!(review.reviewedAt ?? review.date)) reasons.push("missing review date");
    if (typeof review.rationale !== "string" || review.rationale.trim().length < 10) {
      reasons.push("missing substantive review rationale");
    }
    if (!review.fixtureRevision) reasons.push("missing reviewed fixture revision");
    if (expectation?.referenceRevision && !review.referenceRevision) {
      reasons.push("missing reviewed reference revision");
    }
  }

  const reviewedObservationId = review.observationId ?? review.target?.observationId ?? null;
  if (reviewedObservationId && observation?.observationId && reviewedObservationId !== observation.observationId) {
    reasons.push("review targets a different observation");
  }
  const reviewedTargetId = review.targetId ?? review.target?.targetId ?? null;
  if (reviewedTargetId && observation?.target?.resolvedTargetId && reviewedTargetId !== observation.target.resolvedTargetId) {
    reasons.push("review targets a different resolved element");
  }
  if (review.engineVersion && observation?.engine?.version && review.engineVersion !== observation.engine.version) {
    reasons.push("review was recorded for a different engine version");
  }
  if (review.fixtureRevision && expectation?.fixtureRevision && review.fixtureRevision !== expectation.fixtureRevision) {
    reasons.push("review was recorded for a different fixture revision");
  }
  if (review.referenceRevision && expectation?.referenceRevision && review.referenceRevision !== expectation.referenceRevision) {
    reasons.push("review was recorded against a different reference revision");
  }
  const reviewedEnvironment = review.environment ?? review.contextKey ?? null;
  const observedEnvironment = observation?.testContext?.contextKey ?? execution?.environment ?? null;
  if (reviewedEnvironment && observedEnvironment && reviewedEnvironment !== observedEnvironment) {
    reasons.push("review was recorded in a different environment");
  }

  return { valid: reasons.length === 0, conclusion, reasons };
}

/**
 * Compare one observation with one reference expectation.
 *
 * This is a classification aid, not a complete standards interpretation. A
 * confirmed conclusion additionally requires usable review provenance.
 *
 * @param {object} input
 * @returns {string} one of COMPARISON_STATUSES
 */
export function classifyComparison({ expectation, observation, execution, mapping, review }) {
  const executionStatus = normalizeExecutionStatus(
    firstDefined(execution?.status, execution?.execution, observation?.executionStatus, "executed")
  );
  const targetReached = firstDefined(execution?.targetReached, observation?.targetReached, null);

  if (executionStatus !== "executed" || targetReached === false || execution?.requiredStateEstablished === false) {
    return "insufficient-execution-evidence";
  }

  const expectedOutcome = normalizeReferenceExpectation(
    firstDefined(expectation?.outcome, expectation?.expected, "none")
  );
  if (expectedOutcome === "none" || !expectation) {
    return "unexpected-observation";
  }

  const observed = normalizeObservedOutcome(observation);

  // A declared ACT mapping must be verified. A curated control can also make a
  // direct WCAG claim; that is recorded as a direct-wcag-verified mapping so it
  // is never presented as ACT implementation equivalence. Execution silence has
  // no engine rule identity, so it carries its own mapping status and can only
  // support non-reporting evidence, never a failure claim.
  const mappingStatus = String(mapping?.status ?? "unverified").toLowerCase();
  const mappingAcceptable = ["verified", "direct-wcag-verified"].includes(mappingStatus) ||
    (mappingStatus === "derived-silence" && observed === "not-reported");
  if (!mappingAcceptable) {
    return "mapping-review-required";
  }

  const reviewCheck = validateReviewEvidence(review, { observation, expectation, execution });
  if (review && reviewCheck.conclusion?.startsWith("confirmed-") && !reviewCheck.valid) {
    return "review-provenance-required";
  }

  const reviewStatus = String(expectation?.reviewStatus ?? "unreviewed").toLowerCase();
  const referenceNeedsReview = reviewStatus !== "reviewed" ||
    expectedOutcome === "context-dependent" ||
    expectedOutcome === "unresolved";

  if (observed === "advisory") return "advisory";
  if (observed === "needs-review") return "needs-review";
  if (observed === "unmapped") return "requires-investigation";

  // An unreviewed expectation cannot support a discrepancy conclusion. It can
  // still be consistent with a non-discrepancy, which stays labelled as such
  // and keeps the expectation's unreviewed status visible.
  if (referenceNeedsReview) {
    if (observation?.ambiguity) return "requires-investigation";
    if (observed === "reported-failure" && (expectedOutcome === "passed" || expectedOutcome === "inapplicable")) {
      return "reference-review-required";
    }
    if (observed === "not-reported" && expectedOutcome === "failed") {
      return "reference-review-required";
    }
    if (expectedOutcome === "context-dependent" || expectedOutcome === "unresolved") {
      return "reference-review-required";
    }
  }

  if (observed === "reported-failure") {
    if (expectedOutcome === "failed") return "consistent-with-expectation";
    if (expectedOutcome === "passed" || expectedOutcome === "inapplicable") {
      return reviewCheck.valid && reviewCheck.conclusion === "confirmed-false-positive"
        ? "confirmed-false-positive"
        : "suspected-false-positive";
    }
  }

  if (observed === "explicit-pass") {
    if (expectedOutcome === "passed") return "consistent-explicit-pass";
    if (expectedOutcome === "failed") {
      return execution?.withinEngineScope === false ? "scope-review-required" : "potential-missed-failure";
    }
    if (expectedOutcome === "inapplicable") return "potential-applicability-discrepancy";
  }

  if (observed === "reported-inapplicable") {
    if (expectedOutcome === "inapplicable") return "consistent-with-expectation";
    if (expectedOutcome === "passed") return "potential-applicability-discrepancy";
    if (expectedOutcome === "failed") {
      return execution?.withinEngineScope === false ? "scope-review-required" : "potential-missed-failure";
    }
  }

  if (observed === "not-reported") {
    if (expectedOutcome === "failed") {
      if (execution?.withinEngineScope !== true) return "scope-review-required";
      return reviewCheck.valid && reviewCheck.conclusion === "confirmed-false-negative"
        ? "confirmed-false-negative"
        : "potential-missed-failure";
    }
    if (expectedOutcome === "passed" || expectedOutcome === "inapplicable") {
      return "consistent-non-reporting";
    }
  }

  return "requires-investigation";
}

const STATUS_INTERPRETATION = Object.freeze({
  "insufficient-execution-evidence": "Insufficient evidence: the engine did not execute, or the target was not reached.",
  "unexpected-observation": "Observation has no matching reference expectation; investigate before calling it a false positive.",
  "mapping-review-required": "Mapping provenance is not verified; this cannot establish ACT implementation.",
  "review-provenance-required": "A confirmed conclusion exists but is stale, unattributed or bound to different evidence.",
  "reference-review-required": "The reference expectation is unreviewed, context-dependent or unresolved.",
  advisory: "A valid advisory is not a WCAG failure merely because it is not a normative violation.",
  "needs-review": "The engine requested human review; that is not a false positive.",
  "consistent-with-expectation": "Observation matches the reference expectation. The expectation's own review status is reported separately and is not established by this match.",
  "consistent-explicit-pass": "Explicit pass evidence matches the reference expectation. This does not establish that the expectation itself is correct.",
  "consistent-non-reporting": "Silence is consistent with the reference but is not an explicit pass and does not establish that the expectation is correct.",
  "confirmed-false-positive": "A current, bound review confirms an incorrect finding.",
  "suspected-false-positive": "A reported finding conflicts with the reference; independent review is required.",
  "confirmed-false-negative": "A current, bound review confirms a missed failure within the assessed scope.",
  "potential-missed-failure": "A failure was not reported; scope, applicability and execution must be established.",
  "potential-applicability-discrepancy": "The observation conflicts with the reference about applicability.",
  "scope-review-required": "The requirement may be outside the engine's documented scope.",
  "requires-investigation": "The evidence does not support a conclusion yet."
});

export function interpretComparison(status) {
  return STATUS_INTERPRETATION[status] ?? STATUS_INTERPRETATION["requires-investigation"];
}

/**
 * Cost of investigating incorrect findings, from explicitly illustrative
 * assumptions. This is not a measured loss and excludes remediation, review
 * and regression costs.
 */
export function estimateInvestigationCost({
  findings,
  falsePositiveRate,
  minutesPerFinding,
  hourlyCost
}) {
  const values = [
    findings,
    falsePositiveRate,
    minutesPerFinding,
    hourlyCost
  ];

  if (
    !values.every(Number.isFinite) ||
    values.some((value) => value < 0) ||
    falsePositiveRate > 1
  ) {
    throw new RangeError("Invalid estimation assumptions");
  }

  const estimatedFalsePositives = findings * falsePositiveRate;
  const investigationHours = estimatedFalsePositives * minutesPerFinding / 60;

  return {
    estimatedFalsePositives,
    investigationHours,
    workingDays: investigationHours / 8,
    investigationCost: investigationHours * hourlyCost
  };
}

export const ILLUSTRATIVE_COST_DEFAULTS = Object.freeze({
  findings: 500,
  falsePositiveRate: 0.15,
  minutesPerFinding: 20,
  hourlyCost: 100
});

export const HYPOTHETICAL_FINDING_VOLUME = Object.freeze([
  Object.freeze({ engine: "Engine A", correctFindings: 80, falsePositives: 40, totalFindings: 120 }),
  Object.freeze({ engine: "Engine B", correctFindings: 80, falsePositives: 5, totalFindings: 85 }),
  Object.freeze({ engine: "Engine C", correctFindings: 65, falsePositives: 0, totalFindings: 65 })
]);

export const HYPOTHETICAL_LONGITUDINAL = Object.freeze([
  Object.freeze({ version: "v1.0", correctFindings: 60, falsePositives: 40 }),
  Object.freeze({ version: "v1.1", correctFindings: 62, falsePositives: 25 }),
  Object.freeze({ version: "v1.2", correctFindings: 65, falsePositives: 15 }),
  Object.freeze({ version: "v1.3", correctFindings: 68, falsePositives: 8 }),
  Object.freeze({ version: "v1.4", correctFindings: 70, falsePositives: 3 })
]);

export function withDerivedTotals(rows) {
  return rows.map((row) => ({
    ...row,
    totalFindings: row.correctFindings + row.falsePositives
  }));
}

/**
 * Transparent counts for a report. Missing evidence stays null; it never
 * becomes zero. A report without reviews says it was not independently
 * assessed instead of implying that zero false positives were found.
 */
export function summarizeEvidence({
  observationsArtifact = null,
  correlation = null,
  reviewStatus = null,
  remediationGroupCount = null,
  scanSummary = null
} = {}) {
  const observations = observationsArtifact?.observations ?? null;
  const counts = observationsArtifact?.counts ?? null;
  const correlationCounts = correlation?.counts ?? null;

  const engineObservations = observations
    ? observations.length
    : (counts?.rawFailures ?? null);
  const uniqueReportedOccurrences = observations
    ? Math.max(0, observations.length - (counts?.repeatedWithinEngine ?? 0))
    : (scanSummary?.observationSummary?.provisionalIssues ?? null);

  const advisories = observations
    ? observations.filter((observation) => normalizeObservedOutcome(observation) === "advisory").length
    : null;
  const needsReview = observations
    ? observations.filter((observation) => normalizeObservedOutcome(observation) === "needs-review").length
    : null;
  const reportedViolations = observations
    ? observations.filter((observation) => normalizeObservedOutcome(observation) === "reported-failure").length
    : null;
  const unresolvedObservations = correlationCounts
    ? (correlationCounts.insufficientEvidenceObservations ?? 0) + (correlationCounts.notComparableObservations ?? 0)
    : null;

  const decisions = reviewStatus?.statuses ?? [];
  const reviewedCount = decisions.length;
  const confirmedFailures = reviewStatus
    ? decisions.filter((entry) => normalizeReviewedConclusion(entry.decision) === "confirmed-failure").length
    : null;
  const confirmedFalsePositives = reviewStatus
    ? decisions.filter((entry) => normalizeReviewedConclusion(entry.decision) === "confirmed-false-positive").length
    : null;
  const confirmedFalseNegatives = reviewStatus
    ? decisions.filter((entry) => normalizeReviewedConclusion(entry.decision) === "confirmed-false-negative").length
    : null;

  const notIndependentlyAssessed = reviewStatus === null || reviewedCount === 0;

  return {
    schemaVersion: EVIDENCE_MODEL_VERSION,
    available: observationsArtifact !== null || scanSummary !== null,
    counts: {
      engineObservations,
      uniqueReportedOccurrences,
      uniqueRemediationOpportunities: remediationGroupCount,
      reportedViolations,
      advisories,
      needsReview,
      confirmedFailures,
      confirmedFalsePositives,
      confirmedFalseNegatives,
      unresolvedObservations,
      reviewedObservations: reviewStatus ? reviewedCount : null
    },
    notIndependentlyAssessed,
    reviewProvenance: reviewStatus === null
      ? "No review-status artifact was available for this report."
      : reviewedCount === 0
        ? "A review-status artifact was available, but no observation had an independent review."
        : "Reviewed conclusions are bound to the evidence recorded in the review-status artifact.",
    caveat:
      "Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance. " +
      "More reported findings do not necessarily indicate better testing. Some findings require human review, " +
      "and some may be advisories or incorrect results."
  };
}

export function formatEvidenceCount(value, { notAssessed = false } = {}) {
  if (notAssessed) return "Not independently assessed";
  if (value === null || value === undefined) return "Unavailable";
  return String(value);
}
