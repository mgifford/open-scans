/**
 * Record a Goose Sighting reference-expectation consumer.
 *
 * Goose owns fixtures, reference expectations and reviewed evidence. Open Scans
 * owns execution, observations and comparison. This module consumes published
 * data without modifying the Goose repository, without fetching anything by
 * default, and without exposing the answer key to an evaluator.
 *
 * Published contracts currently verified:
 * - defects/manifest.json       known-defects-published/1
 * - defects/known-defects.json  known-defects/1
 * - lab/fixtures.json           act-lab-fixture/2
 * - lab/provenance.json         act-lab-provenance/1
 * - lab/reviews/index.json      fixture-review-index/1
 *
 * No published conforming-control manifest was available when this module was
 * written. `open-scans-control-fixture/1` is an explicitly synthetic consumer
 * contract for tests and for a future upstream manifest; it is not claimed to
 * be a Goose endpoint.
 *
 * @module goose-reference
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { getMappingsForActRule } from "./act-registry.mjs";
import {
  classifyComparison,
  interpretComparison,
  normalizeReferenceExpectation
} from "./evidence-model.mjs";

export const GOOSE_REFERENCE_SCHEMA_VERSION = "open-scans-reference-comparison/1";
export const SYNTHETIC_CONTROL_SCHEMA_VERSION = "open-scans-control-fixture/1";

export const GOOSE_ENDPOINTS = Object.freeze({
  defectManifest: "https://mgifford.github.io/record-a-goose-sighting/defects/manifest.json",
  knownDefects: "https://mgifford.github.io/record-a-goose-sighting/defects/known-defects.json",
  fixtures: "https://mgifford.github.io/record-a-goose-sighting/lab/fixtures.json",
  provenance: "https://mgifford.github.io/record-a-goose-sighting/lab/provenance.json",
  reviews: "https://mgifford.github.io/record-a-goose-sighting/lab/reviews/index.json"
});

function canonicalize(value) {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonicalize(value[key])]));
  }
  return value;
}

export function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function datasetDigest(value) {
  return sha256(JSON.stringify(canonicalize(value)));
}

function normalizeUrl(value, base = null) {
  try {
    const url = new URL(value, base ?? undefined);
    url.hash = "";
    return url.href;
  } catch {
    return null;
  }
}

function normalizeLocator(type, value) {
  const text = String(value ?? "").trim();
  return `${String(type ?? "unknown").toLowerCase()}:${text.replace(/\s+/g, " ")}`;
}

function unique(values) {
  return [...new Set(values.filter(Boolean))].sort();
}

export function validateDefectManifest(manifest) {
  const errors = [];
  if (!manifest || typeof manifest !== "object") return ["defect manifest must be an object"];
  if (!["known-defects/1", "known-defects-published/1"].includes(manifest.schemaVersion)) {
    errors.push("unsupported defect manifest schemaVersion");
  }
  if (!Array.isArray(manifest.defects) || manifest.defects.length === 0) {
    errors.push("defects must be a non-empty array");
    return errors;
  }
  if (!Array.isArray(manifest.sources)) errors.push("sources must be an array");

  const siteUrl = manifest.siteUrl ?? "https://mgifford.github.io/record-a-goose-sighting/";
  const ids = new Set();
  for (const [index, defect] of manifest.defects.entries()) {
    const where = `defects[${index}]${defect?.id ? ` (${defect.id})` : ""}`;
    if (!defect || typeof defect !== "object") {
      errors.push(`${where}: must be an object`);
      continue;
    }
    if (typeof defect.id !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(defect.id)) {
      errors.push(`${where}: invalid id`);
    } else if (ids.has(defect.id)) {
      errors.push(`${where}: duplicate id`);
    } else {
      ids.add(defect.id);
    }
    if (typeof defect.url !== "string" || !normalizeUrl(defect.url, siteUrl)) {
      errors.push(`${where}: invalid url`);
    }
    if (!Array.isArray(defect.locators)) errors.push(`${where}: locators must be an array`);
    for (const locator of defect.locators ?? []) {
      if (!locator?.type) errors.push(`${where}: locator type is required`);
      if (locator?.type !== "document-scope" && typeof locator?.value !== "string") {
        errors.push(`${where}: locator value is required for ${locator?.type}`);
      }
    }
    if (defect.fingerprint?.value && !/^[a-f0-9]{64}$/.test(defect.fingerprint.value)) {
      errors.push(`${where}: occurrence fingerprint must be a full sha-256 digest`);
    }
    if (defect.fingerprint?.pattern?.value && !/^[a-f0-9]{64}$/.test(defect.fingerprint.pattern.value)) {
      errors.push(`${where}: pattern fingerprint must be a full sha-256 digest`);
    }
    if (!defect.reviewStatus || typeof defect.reviewStatus !== "object") {
      errors.push(`${where}: reviewStatus is required`);
    }
  }
  return errors;
}

export function validateFixtureReferenceManifest(manifest, siteRoot) {
  const errors = [];
  if (manifest?.schemaVersion !== "act-lab-fixture/2") return ["unsupported fixture manifest schemaVersion"];
  if (!Array.isArray(manifest.cases) || manifest.cases.length === 0) return ["cases must be a non-empty array"];
  const site = new URL(siteRoot);
  const ids = new Set();
  for (const [index, entry] of manifest.cases.entries()) {
    const where = `cases[${index}]${entry?.id ? ` (${entry.id})` : ""}`;
    if (!/^[a-z0-9-]+$/.test(entry?.id || "")) errors.push(`${where}: invalid id`);
    if (ids.has(entry.id)) errors.push(`${where}: duplicate id`);
    ids.add(entry.id);
    if (!/^[a-z0-9]{6}$/.test(entry?.act?.ruleId || "")) errors.push(`${where}: invalid ACT rule id`);
    if (!["passed", "failed", "inapplicable", null].includes(entry?.expected)) errors.push(`${where}: invalid expected outcome`);
    if (!["unreviewed", "reviewed", "disputed"].includes(entry?.review)) errors.push(`${where}: invalid review status`);
    if (!entry?.target?.scope) errors.push(`${where}: missing target scope`);
    const url = normalizeUrl(entry?.urlPath, siteRoot);
    if (!url || new URL(url).origin !== site.origin || !new URL(url).pathname.startsWith(site.pathname)) {
      errors.push(`${where}: fixture is outside the configured site root`);
    }
  }
  return errors;
}

export function validateProvenance(provenance) {
  const errors = [];
  if (!provenance || typeof provenance !== "object") return ["provenance must be an object"];
  if (provenance.schemaVersion !== "act-lab-provenance/1") errors.push("unsupported provenance schemaVersion");
  if (!/^[a-f0-9]{40}$/.test(provenance.repositoryCommit || "")) errors.push("repositoryCommit must be a 40-character commit");
  if (!/^[a-f0-9]{64}$/.test(provenance.manifest?.sha256 || "")) errors.push("manifest.sha256 must be a full digest");
  return errors;
}

export function validateReviewIndex(index) {
  const errors = [];
  if (!index || typeof index !== "object") return ["review index must be an object"];
  if (index.schemaVersion !== "fixture-review-index/1") errors.push("unsupported review index schemaVersion");
  if (!Array.isArray(index.records)) errors.push("records must be an array");
  for (const record of index.records ?? []) {
    if (!record.fixtureId) errors.push("review record is missing fixtureId");
    if (!["unreviewed", "reviewed", "disputed"].includes(record.status)) {
      errors.push(`review record ${record.fixtureId}: invalid status`);
    }
  }
  return errors;
}

/**
 * Synthetic consumer contract. It is deliberately not named after a Goose
 * endpoint because no such upstream manifest is published yet.
 */
export function validateControlManifest(manifest) {
  const errors = [];
  if (!manifest || typeof manifest !== "object") return ["control manifest must be an object"];
  if (manifest.schemaVersion !== SYNTHETIC_CONTROL_SCHEMA_VERSION) {
    errors.push(`unsupported control manifest schemaVersion (expected ${SYNTHETIC_CONTROL_SCHEMA_VERSION})`);
  }
  if (!Array.isArray(manifest.controls) || manifest.controls.length === 0) {
    errors.push("controls must be a non-empty array");
    return errors;
  }
  const ids = new Set();
  for (const control of manifest.controls) {
    if (!control?.id) errors.push("control id is required");
    if (ids.has(control?.id)) errors.push(`duplicate control id ${control.id}`);
    ids.add(control?.id);
    if (!control?.urlPath) errors.push(`control ${control?.id}: urlPath is required`);
    if (!control?.target?.selector && !control?.target?.fingerprint) {
      errors.push(`control ${control?.id}: target selector or fingerprint is required`);
    }
    if (!control?.requirement?.id) errors.push(`control ${control?.id}: requirement id is required`);
    if (control?.expected !== "passed") errors.push(`control ${control?.id}: a conforming control must expect passed`);
  }
  return errors;
}

function independentReviewStatus(reviewStatus) {
  const independent = reviewStatus?.dimensions?.independentReview;
  if (independent === "verified" || reviewStatus?.lifecycle === "reviewed") return "reviewed";
  if (reviewStatus?.lifecycle === "disputed" || independent === "disputed") return "disputed";
  return "unreviewed";
}

export function loadReferenceData({
  defectManifest,
  fixtureManifest = null,
  provenance = null,
  reviewIndex = null,
  controlManifest = null,
  reviews = null,
  siteRoot = "https://mgifford.github.io/record-a-goose-sighting/"
}) {
  const errors = validateDefectManifest(defectManifest);
  if (fixtureManifest) errors.push(...validateFixtureReferenceManifest(fixtureManifest, siteRoot));
  if (provenance) errors.push(...validateProvenance(provenance));
  if (reviewIndex) errors.push(...validateReviewIndex(reviewIndex));
  if (controlManifest) errors.push(...validateControlManifest(controlManifest));
  if (errors.length > 0) {
    const error = new Error(`Reference data is not usable:\n${errors.join("\n")}`);
    error.errors = errors;
    throw error;
  }

  const siteUrl = defectManifest.siteUrl ?? siteRoot;
  const reviewByFixture = new Map((reviewIndex?.records ?? []).map((record) => [record.fixtureId, record]));
  const expectations = [];

  for (const defect of defectManifest.defects) {
    const reviewStatus = independentReviewStatus(defect.reviewStatus);
    const actRules = (defect.actRules ?? []).map((rule) => ({
      ruleId: rule.ruleId,
      status: rule.status ?? "unresolved",
      ruleUrl: rule.ruleUrl ?? null
    }));
    const classification = defect.classification ?? "exploratory";
    const normative = ["wcag-failure", "candidate-wcag-failure", "act-rule-failure"].includes(classification);
    const locators = (defect.locators ?? []).map((locator) => ({
      type: locator.type,
      value: locator.value ?? null,
      framePath: locator.framePath ?? null,
      shadowPath: locator.shadowPath ?? null,
      phase: locator.phase ?? "either"
    }));

    expectations.push({
      id: `defect:${defect.id}`,
      source: "defect-manifest",
      sourceId: defect.id,
      kind: "defect",
      title: defect.title ?? defect.id,
      url: normalizeUrl(defect.url, siteUrl),
      fragment: defect.fragment ?? null,
      classification,
      expected: normative ? "failed" : "context-dependent",
      referenceExpectation: normative ? "failed" : "context-dependent",
      reviewStatus,
      reviewNote: defect.reviewStatus?.note ?? null,
      requirement: {
        actRuleIds: unique(actRules.map((rule) => rule.ruleId)),
        wcagCriteria: unique((defect.wcag ?? []).map((criterion) => criterion.criterion)),
        projectId: defect.category ?? null
      },
      actRules,
      locators,
      interactionSteps: defect.interactionSteps ?? [],
      environment: defect.environment ?? null,
      preconditions: defect.preconditions ?? [],
      fingerprint: defect.fingerprint ?? null,
      controlFixtureId: defect.controlFixtureId ?? null,
      provenance: defect.provenance ?? null,
      detection: defect.detection ?? null,
      sourceRecord: defect
    });
  }

  for (const entry of fixtureManifest?.cases ?? []) {
    const review = entry.review === "reviewed" ? "reviewed" : reviewByFixture.get(entry.id)?.status === "reviewed" ? "reviewed" : "unreviewed";
    expectations.push({
      id: `fixture:${entry.id}`,
      source: "fixture-manifest",
      sourceId: entry.id,
      kind: "fixture",
      title: entry.id,
      url: normalizeUrl(entry.urlPath, siteRoot),
      fragment: null,
      classification: entry.expected === "passed" ? "act-conforming-example" : entry.expected === "inapplicable" ? "act-inapplicable-example" : "act-failure-example",
      expected: entry.expected ?? "unresolved",
      referenceExpectation: normalizeReferenceExpectation(entry.expected ?? "unresolved"),
      reviewStatus: review,
      reviewNote: reviewByFixture.get(entry.id)?.limitations?.join(" ") ?? null,
      requirement: {
        actRuleIds: [entry.act.ruleId],
        wcagCriteria: [],
        projectId: null
      },
      actRules: [{ ruleId: entry.act.ruleId, status: entry.expected ?? "unresolved", ruleUrl: null }],
      locators: entry.target?.selector
        ? [{ type: entry.target.selector.startsWith("/") ? "xpath" : "css", value: entry.target.selector, framePath: entry.target.frame ?? null, shadowPath: null, phase: "either" }]
        : [],
      interactionSteps: entry.interactionSteps ?? [],
      environment: entry.environment ?? null,
      preconditions: [],
      fingerprint: null,
      controlFixtureId: null,
      provenance: entry.provenance ?? null,
      detection: null,
      sourceRecord: entry
    });
  }

  for (const control of controlManifest?.controls ?? []) {
    expectations.push({
      id: `control:${control.id}`,
      source: "synthetic-control-manifest",
      sourceId: control.id,
      kind: "control",
      title: control.title ?? control.id,
      url: normalizeUrl(control.urlPath, siteRoot),
      fragment: null,
      classification: "conforming-control",
      expected: "passed",
      referenceExpectation: "passed",
      reviewStatus: control.reviewStatus === "reviewed" ? "reviewed" : "unreviewed",
      reviewNote: control.note ?? null,
      requirement: {
        actRuleIds: control.requirement.type === "act" ? [control.requirement.id] : [],
        wcagCriteria: control.requirement.type === "wcag" ? [control.requirement.id] : [],
        projectId: control.requirement.type === "project" ? control.requirement.id : null
      },
      actRules: control.requirement.type === "act"
        ? [{ ruleId: control.requirement.id, status: "passed", ruleUrl: null }]
        : [],
      locators: control.target?.selector
        ? [{ type: control.target.selector.startsWith("/") ? "xpath" : "css", value: control.target.selector, framePath: null, shadowPath: null, phase: "either" }]
        : [],
      interactionSteps: control.interactionSteps ?? [],
      environment: control.environment ?? null,
      preconditions: [],
      fingerprint: control.target?.fingerprint
        ? { value: control.target.fingerprint, pattern: control.target.patternFingerprint ? { value: control.target.patternFingerprint } : null }
        : null,
      controlFixtureId: null,
      provenance: control.provenance ?? null,
      detection: null,
      sourceRecord: control
    });
  }

  const sourceDigests = Object.fromEntries((defectManifest.sources ?? []).map((source) => [source.path, source.sha256]));
  const reference = {
    project: "record-a-goose-sighting",
    schemaVersion: defectManifest.schemaVersion,
    registryVersion: defectManifest.registryVersion ?? defectManifest.schemaVersion,
    siteUrl,
    datasetDigest: datasetDigest(defectManifest),
    sourceDigests,
    fixtureManifestDigest: fixtureManifest ? datasetDigest(fixtureManifest) : null,
    provenanceDigest: provenance ? datasetDigest(provenance) : null,
    repositoryCommit: provenance?.repositoryCommit ?? null,
    reviewIndexDigest: reviewIndex ? datasetDigest(reviewIndex) : null,
    controlManifestDigest: controlManifest ? datasetDigest(controlManifest) : null,
    controlManifestStatus: controlManifest ? "supplied-synthetic-fixture" : "not-available",
    syntheticControlData: Boolean(controlManifest),
    externalReviewDigest: reviews ? datasetDigest(reviews) : null
  };

  return { reference, expectations };
}

function locatorMatches(referenceLocator, observation) {
  if (referenceLocator.type === "document-scope") return true;
  if (!referenceLocator.value) return false;
  const observed = observation?.target?.nativeLocator;
  if (!observed) return false;
  const observedType = observation?.target?.locatorType ?? "unknown";
  return normalizeLocator(referenceLocator.type, referenceLocator.value) === normalizeLocator(observedType, observed) ||
    normalizeLocator("css", referenceLocator.value) === normalizeLocator("css", observed) ||
    normalizeLocator("xpath", referenceLocator.value) === normalizeLocator("xpath", observed);
}

function requirementMatch(expectation, observation) {
  const observationActRules = observation?.actRuleIds ?? [];
  const actMatches = expectation.requirement.actRuleIds.filter((rule) => observationActRules.includes(rule));
  if (actMatches.length > 0) {
    return {
      matched: true,
      kind: "act",
      actRuleId: actMatches[0],
      mappingStatus: getMappingsForActRule(actMatches[0], observation?.engine?.name)
        .some((mapping) => mapping.status === "verified") ? "verified" : "candidate",
      mappingProvenance: getMappingsForActRule(actMatches[0], observation?.engine?.name)
    };
  }

  if (expectation.requirement.actRuleIds.length > 0) {
    return { matched: false, kind: "act-rule-not-mapped", mappingStatus: "unmapped", mappingProvenance: [] };
  }

  const observationWcag = (observation?.wcagSc ?? []).map((value) => String(value).replace(/^wcag/i, "").replace(/(\d)(\d)(\d)$/, "$1.$2.$3"));
  const wcagMatches = expectation.requirement.wcagCriteria.filter((criterion) => observationWcag.includes(criterion));
  if (wcagMatches.length > 0) {
    return { matched: true, kind: "wcag-only", actRuleId: null, mappingStatus: "unverified", mappingProvenance: [] };
  }

  if (expectation.requirement.projectId && observation?.engine?.ruleId === expectation.requirement.projectId) {
    return { matched: true, kind: "project", actRuleId: null, mappingStatus: "candidate", mappingProvenance: [] };
  }

  return { matched: false, kind: "requirement-not-matched", mappingStatus: "unmapped", mappingProvenance: [] };
}

function observationKind(observation) {
  const label = observation?.nativeOutcome ?? observation?.outcome;
  if (label === "advisory" || label === "warning") return "advisory";
  if (label === "needs-review" || label === "cantTell") return "needs-review";
  return "reported-failure";
}

function expectedOutcomeFor(expectation) {
  return normalizeReferenceExpectation(expectation.expected);
}

function environmentMatches(expectation, observation) {
  if (!expectation.environment) return { match: true, reason: null };
  const required = expectation.environment;
  const context = observation?.testContext ?? {};
  if (required.viewport && context.viewport &&
      (required.viewport.width !== context.viewport.width || required.viewport.height !== context.viewport.height)) {
    return { match: false, reason: "environment-viewport-differs" };
  }
  if (required.colorScheme && context.colorScheme && required.colorScheme !== context.colorScheme) {
    return { match: false, reason: "environment-color-scheme-differs" };
  }
  if (required.browser && context.browser && required.browser !== context.browser) {
    return { match: false, reason: "environment-browser-differs" };
  }
  return { match: true, reason: null };
}

function compareOne(expectation, observation, { executionByEngine = {}, review = null } = {}) {
  const requirement = requirementMatch(expectation, observation);
  if (!requirement.matched) {
    return {
      status: "requires-investigation",
      interpretation: "The observation's rule identity does not establish the reference requirement.",
      requirement,
      execution: { status: "executed", targetReached: true, withinEngineScope: true },
      mapping: { status: requirement.mappingStatus, provenance: requirement.mappingProvenance }
    };
  }

  const environment = environmentMatches(expectation, observation);
  const engineExecution = executionByEngine[observation?.engine?.name] ?? {};
  const execution = {
    status: environment.match ? (engineExecution.status === "failed" ? "execution-error" : "executed") : "environment-unavailable",
    targetReached: observation?.target?.resolution === "resolved",
    withinEngineScope: true,
    environment: observation?.testContext?.contextKey ?? null
  };

  if ((expectation.interactionSteps ?? []).length > 0 && !observation?.interactionState) {
    return {
      status: "insufficient-execution-evidence",
      interpretation: "The reference requires an interaction state that this execution did not record.",
      requirement,
      execution: { ...execution, status: "interaction-not-completed" },
      mapping: { status: requirement.mappingStatus, provenance: requirement.mappingProvenance }
    };
  }

  const status = classifyComparison({
    expectation: {
      outcome: expectedOutcomeFor(expectation),
      reviewStatus: expectation.reviewStatus,
      fixtureRevision: expectation.fingerprint?.value ?? expectation.id
    },
    observation: {
      ...observation,
      kind: observationKind(observation)
    },
    execution,
    mapping: { status: requirement.mappingStatus },
    review
  });

  return {
    status,
    interpretation: interpretComparison(status),
    requirement,
    execution,
    mapping: { status: requirement.mappingStatus, provenance: requirement.mappingProvenance }
  };
}

export function buildReferenceComparison({
  reference,
  expectations,
  observationsArtifact,
  reviews = [],
  generatedAt = new Date().toISOString()
}) {
  const observations = observationsArtifact?.observations ?? [];
  const executionByEngine = observationsArtifact?.scan?.engineExecution ?? {};
  const effectiveReference = reviews && reviews.length > 0
    ? { ...reference, externalReviewDigest: datasetDigest(reviews) }
    : reference;
  const reviewByObservation = new Map(
    (reviews ?? [])
      .filter((review) => review?.observationId)
      .map((review) => [review.observationId, review])
  );
  const comparisons = [];
  const matchedObservationIds = new Set();
  const matchedExpectationIds = new Set();

  for (const expectation of expectations) {
    const targetUrl = normalizeUrl(expectation.url);
    for (const observation of observations) {
      if (normalizeUrl(observation.url) !== targetUrl) continue;

      const fullFingerprintMatch = expectation.fingerprint?.value &&
        (observation.fingerprints?.occurrence?.value === expectation.fingerprint.value ||
         observation.fingerprints?.pattern?.value === expectation.fingerprint.pattern?.value);
      const locatorMatch = expectation.locators.some((locator) => locatorMatches(locator, observation));
      if (!fullFingerprintMatch && !locatorMatch) continue;

      const review = reviewByObservation.get(observation.observationId) ?? null;
      const result = compareOne(expectation, observation, { executionByEngine, review });
      if (result.status === "requires-investigation" && result.requirement?.kind === "requirement-not-matched") {
        // The element matched but the claimed requirement did not. Keep it as an
        // unmatched observation rather than guessing that the control is a
        // false positive for a different requirement.
        continue;
      }

      matchedObservationIds.add(observation.observationId);
      matchedExpectationIds.add(expectation.id);
      comparisons.push({
        id: `comparison:${expectation.id}:${observation.observationId}`,
        referenceDatasetDigest: effectiveReference.datasetDigest,
        fixtureRevision: expectation.fingerprint?.value ?? expectation.id,
        expectation: {
          id: expectation.id,
          source: expectation.source,
          sourceId: expectation.sourceId,
          title: expectation.title,
          classification: expectation.classification,
          expected: expectation.expected,
          reviewStatus: expectation.reviewStatus,
          requirement: expectation.requirement
        },
        observation: {
          observationId: observation.observationId,
          engine: observation.engine,
          outcome: observation.outcome,
          nativeOutcome: observation.nativeOutcome ?? observation.outcome,
          url: observation.url,
          target: observation.target,
          htmlEvidence: observation.htmlEvidence ?? null,
          message: observation.message ?? null,
          testContext: observation.testContext,
          rawEvidenceRef: observation.rawEvidenceRef ?? null,
          mapping: observation.mapping ?? null
        },
        match: {
          kind: fullFingerprintMatch ? "full-fingerprint" : "locator",
          requirement: result.requirement.kind,
          actRuleId: result.requirement.actRuleId,
          mappingStatus: result.mapping.status,
          mappingProvenance: result.mapping.provenance
        },
        execution: result.execution,
        status: result.status,
        interpretation: result.interpretation,
        reviewStatus: review?.reviewStatus ?? "not-independently-reviewed",
        reviewedConclusion: review?.conclusion ?? null,
        reviewEvidence: review
          ? {
              author: review.author ?? null,
              reviewedAt: review.reviewedAt ?? review.date ?? null,
              rationale: review.rationale ?? null,
              evidenceRefs: review.evidenceRefs ?? []
            }
          : null
      });
    }
  }

  const unmatchedObservations = observations
    .filter((observation) => !matchedObservationIds.has(observation.observationId))
    .map((observation) => ({
      observationId: observation.observationId,
      engine: observation.engine,
      url: observation.url,
      target: observation.target,
      message: observation.message ?? null,
      status: "unexpected-observation",
      interpretation: "No reference expectation matched this target and requirement. This is not automatically a false positive."
    }));

  const unobservedExpectations = expectations
    .filter((expectation) => !matchedExpectationIds.has(expectation.id))
    .map((expectation) => ({
      id: expectation.id,
      source: expectation.source,
      expected: expectation.expected,
      reviewStatus: expectation.reviewStatus,
      requirement: expectation.requirement,
      url: expectation.url,
      status: "not-observed",
      interpretation: "No matching observation was captured. This is not a confirmed false negative."
    }));

  const classificationCounts = {};
  for (const comparison of comparisons) {
    classificationCounts[comparison.status] = (classificationCounts[comparison.status] ?? 0) + 1;
  }

  const summary = {
    referenceExpectations: expectations.length,
    observations: observations.length,
    matchedObservations: matchedObservationIds.size,
    unmatchedObservations: unmatchedObservations.length,
    unobservedExpectations: unobservedExpectations.length,
    suspectedFalsePositives: comparisons.filter((entry) => entry.status === "suspected-false-positive").length,
    confirmedFalsePositives: comparisons.filter((entry) => entry.status === "confirmed-false-positive").length,
    advisories: comparisons.filter((entry) => entry.status === "advisory").length,
    needsReview: comparisons.filter((entry) => entry.status === "needs-review").length,
    mappingReviewRequired: comparisons.filter((entry) => entry.status === "mapping-review-required").length,
    referenceReviewRequired: comparisons.filter((entry) => entry.status === "reference-review-required").length,
    insufficientExecutionEvidence: comparisons.filter((entry) => entry.status === "insufficient-execution-evidence").length,
    notIndependentlyReviewed: comparisons.length > 0 && comparisons.every((entry) => entry.reviewStatus === "not-independently-reviewed")
  };

  return {
    schemaVersion: GOOSE_REFERENCE_SCHEMA_VERSION,
    generatedAt,
    reference: effectiveReference,
    summary,
    classificationCounts,
    comparisons,
    unmatchedObservations,
    unobservedExpectations,
    note:
      "Reference expectations are separate from engine observations. An unmatched observation is unexpected, not automatically a false positive. " +
      "An unobserved expectation is not a confirmed false negative. No comparison establishes whole-page conformance."
  };
}

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

/**
 * Offline helper for the comparison CLI and tests. It never fetches by default.
 */
export function loadReferenceFiles({
  defects,
  fixtures = null,
  provenance = null,
  reviews = null,
  controls = null,
  evidenceReviews = null,
  siteRoot = "https://mgifford.github.io/record-a-goose-sighting/"
}) {
  const data = loadReferenceData({
    defectManifest: readJson(defects),
    fixtureManifest: fixtures ? readJson(fixtures) : null,
    provenance: provenance ? readJson(provenance) : null,
    reviewIndex: reviews ? readJson(reviews) : null,
    controlManifest: controls ? readJson(controls) : null,
    reviews: evidenceReviews,
    siteRoot
  });
  return data;
}

const STATUS_LABELS = Object.freeze({
  "consistent-with-expectation": "Consistent with expectation",
  "consistent-explicit-pass": "Consistent explicit pass",
  "consistent-non-reporting": "Consistent non-reporting (not a pass)",
  "suspected-false-positive": "Suspected false positive / applicability discrepancy",
  "confirmed-false-positive": "Confirmed false positive",
  "potential-missed-failure": "Potential missed failure",
  "confirmed-false-negative": "Confirmed false negative",
  "mapping-review-required": "Mapping review required",
  "reference-review-required": "Reference review required",
  "review-provenance-required": "Review provenance required",
  "insufficient-execution-evidence": "Insufficient execution evidence",
  "scope-review-required": "Scope review required",
  advisory: "Advisory",
  "needs-review": "Needs review",
  "requires-investigation": "Requires investigation",
  "unexpected-observation": "Unexpected observation"
});

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function optionList(values) {
  return [...new Set(values.filter(Boolean))].sort()
    .map((value) => `<option value="${esc(value)}">${esc(value)}</option>`)
    .join("");
}

function comparisonCards(comparison) {
  const cards = [];

  for (const item of comparison.comparisons ?? []) {
    const label = STATUS_LABELS[item.status] ?? item.status;
    const confirmed = item.status === "confirmed-false-positive" || item.status === "confirmed-false-negative";
    const requirement = item.expectation.requirement;
    cards.push(`<article class="reference-comparison" data-engine="${esc(item.observation.engine?.name)}" data-act-rule="${esc(requirement.actRuleIds.join(" "))}" data-wcag="${esc(requirement.wcagCriteria.join(" "))}" data-review="${esc(item.reviewStatus)}" data-status="${esc(item.status)}" data-fixture="${esc(item.expectation.id)}" data-resolution="${esc(item.reviewedConclusion ?? "not-recorded")}">
      <h3>${esc(item.expectation.title)} <span class="evidence-state ${confirmed ? "confirmed" : "unconfirmed"}">${esc(label)}</span></h3>
      <dl>
        <div><dt>Reference expectation</dt><dd>${esc(item.expectation.expected)} (${esc(item.expectation.reviewStatus)})</dd></div>
        <div><dt>Relevant requirement</dt><dd>ACT ${esc(requirement.actRuleIds.join(", ") || "none")}; WCAG ${esc(requirement.wcagCriteria.join(", ") || "none")}</dd></div>
        <div><dt>Engine observation</dt><dd>${esc(item.observation.engine?.label ?? item.observation.engine?.name)} ${esc(item.observation.outcome)}; rule <code>${esc(item.observation.engine?.ruleId)}</code></dd></div>
        <div><dt>Original engine message</dt><dd>${esc(item.observation.message ?? "not recorded")}</dd></div>
        <div><dt>Target</dt><dd><a href="${esc(item.observation.url)}">${esc(item.observation.url)}</a><br><code>${esc(item.observation.target?.nativeLocator ?? "no locator")}</code></dd></div>
        <div><dt>Engine and mapping</dt><dd>${esc(item.observation.engine?.version ?? "unknown version")}; mapping ${esc(item.match.mappingStatus)} (${esc(item.match.kind)})</dd></div>
        <div><dt>Fixture revision</dt><dd><code>${esc(item.fixtureRevision)}</code></dd></div>
        <div><dt>Reference dataset</dt><dd><code>${esc(item.referenceDatasetDigest)}</code></dd></div>
        <div><dt>Review status</dt><dd>${esc(item.reviewStatus)}${item.reviewEvidence?.rationale ? ` — ${esc(item.reviewEvidence.rationale)}` : ""}</dd></div>
        <div><dt>Reproduction</dt><dd>${item.observation.rawEvidenceRef ? `<code>${esc(item.observation.rawEvidenceRef)}</code>` : "raw evidence pointer not recorded"}</dd></div>
      </dl>
      <p>${esc(item.interpretation)}</p>
    </article>`);
  }

  for (const item of comparison.unmatchedObservations ?? []) {
    cards.push(`<article class="reference-comparison" data-engine="${esc(item.engine?.name)}" data-act-rule="" data-wcag="" data-review="not-independently-reviewed" data-status="unexpected-observation" data-fixture="" data-resolution="not-recorded">
      <h3>Unexpected observation <span class="evidence-state unconfirmed">Unexpected, not automatically a false positive</span></h3>
      <dl>
        <div><dt>Engine</dt><dd>${esc(item.engine?.label ?? item.engine?.name)} ${esc(item.engine?.version ?? "unknown version")}; rule <code>${esc(item.engine?.ruleId)}</code></dd></div>
        <div><dt>Target</dt><dd><a href="${esc(item.url)}">${esc(item.url)}</a><br><code>${esc(item.target?.nativeLocator ?? "no locator")}</code></dd></div>
        <div><dt>Message</dt><dd>${esc(item.message ?? "not recorded")}</dd></div>
      </dl>
      <p>${esc(item.interpretation)}</p>
    </article>`);
  }

  for (const item of comparison.unobservedExpectations ?? []) {
    cards.push(`<article class="reference-comparison" data-engine="" data-act-rule="${esc(item.requirement.actRuleIds.join(" "))}" data-wcag="${esc(item.requirement.wcagCriteria.join(" "))}" data-review="${esc(item.reviewStatus)}" data-status="not-observed" data-fixture="${esc(item.id)}" data-resolution="not-recorded">
      <h3>Not observed <span class="evidence-state unconfirmed">Not a confirmed false negative</span></h3>
      <dl>
        <div><dt>Reference</dt><dd>${esc(item.id)}; expected ${esc(item.expected)}; review ${esc(item.reviewStatus)}</dd></div>
        <div><dt>Requirement</dt><dd>ACT ${esc(item.requirement.actRuleIds.join(", ") || "none")}; WCAG ${esc(item.requirement.wcagCriteria.join(", ") || "none")}</dd></div>
        <div><dt>Target URL</dt><dd><a href="${esc(item.url)}">${esc(item.url)}</a></dd></div>
      </dl>
      <p>${esc(item.interpretation)}</p>
    </article>`);
  }

  return cards;
}

export function renderReferenceComparisonMarkdown(comparison) {
  const lines = [
    "## Potential incorrect findings and applicability discrepancies",
    "",
    comparison.note,
    "",
    `- Reference expectations: ${comparison.summary.referenceExpectations}`,
    `- Matched observations: ${comparison.summary.matchedObservations}`,
    `- Unmatched observations: ${comparison.summary.unmatchedObservations}`,
    `- Unobserved expectations: ${comparison.summary.unobservedExpectations}`,
    `- Suspected false positives: ${comparison.summary.suspectedFalsePositives}`,
    `- Confirmed false positives: ${comparison.summary.confirmedFalsePositives}`,
    ""
  ];

  if (comparison.summary.notIndependentlyReviewed) {
    lines.push("**Not independently reviewed.** The number of confirmed false positives and false negatives is therefore unknown. An absence of confirmed false positives is not evidence that none exist.");
    lines.push("");
  }

  for (const item of comparison.comparisons) {
    lines.push(`### ${item.expectation.title} — ${STATUS_LABELS[item.status] ?? item.status}`);
    lines.push("");
    lines.push(`- Expectation: ${item.expectation.expected} (${item.expectation.reviewStatus})`);
    lines.push(`- Requirement: ACT ${item.expectation.requirement.actRuleIds.join(", ") || "none"}; WCAG ${item.expectation.requirement.wcagCriteria.join(", ") || "none"}`);
    lines.push(`- Engine: ${item.observation.engine?.name} ${item.observation.engine?.version ?? "unknown version"}; rule ${item.observation.engine?.ruleId}`);
    lines.push(`- Target: ${item.observation.url} (${item.observation.target?.nativeLocator ?? "no locator"})`);
    lines.push(`- Mapping: ${item.match.mappingStatus} (${item.match.kind})`);
    lines.push(`- Fixture revision: ${item.fixtureRevision}`);
    lines.push(`- Reproduce: ${item.observation.rawEvidenceRef ?? "raw evidence pointer not recorded"}`);
    lines.push(`- Interpretation: ${item.interpretation}`);
    lines.push("");
  }
  return lines.join("\n");
}

export function renderReferenceComparisonHtml(comparison) {
  const cards = comparisonCards(comparison);
  const engines = comparison.comparisons.map((item) => item.observation.engine?.name);
  const actRules = comparison.comparisons.flatMap((item) => item.expectation.requirement.actRuleIds);
  const wcag = comparison.comparisons.flatMap((item) => item.expectation.requirement.wcagCriteria);
  const fixtures = comparison.comparisons.map((item) => item.expectation.id);
  const statuses = [...new Set((comparison.comparisons ?? []).map((item) => item.status))];

  return `<section id="reference-discrepancies" aria-labelledby="reference-discrepancies-heading">
    <h2 id="reference-discrepancies-heading">Potential incorrect findings and applicability discrepancies</h2>
    <p>${esc(comparison.note)}</p>
    <p><strong>Reference dataset:</strong> ${esc(comparison.reference.registryVersion)} · <code>${esc(comparison.reference.datasetDigest)}</code>.
    <strong>Control manifest:</strong> ${esc(comparison.reference.controlManifestStatus)}.</p>
    ${comparison.summary.notIndependentlyReviewed ? `<p class="evidence-note" role="note"><strong>Not independently reviewed.</strong> The number of confirmed false positives and false negatives is unknown. An absence of confirmed false positives is not evidence that none exist.</p>` : ""}
    <p>Reference expectations, execution, observations and reviewed conclusions are separate. An unmatched observation is not automatically a false positive. An unobserved expectation is not a confirmed false negative. A discrepancy is not automatically an engine defect.</p>
    <form id="reference-filters" class="reference-filters">
      <fieldset>
        <legend>Filter discrepancies</legend>
        <label for="reference-filter-engine">Engine</label>
        <select id="reference-filter-engine"><option value="">All engines</option>${optionList(engines)}</select>
        <label for="reference-filter-act">ACT rule</label>
        <select id="reference-filter-act"><option value="">All ACT rules</option>${optionList(actRules)}</select>
        <label for="reference-filter-wcag">WCAG criterion</label>
        <select id="reference-filter-wcag"><option value="">All WCAG criteria</option>${optionList(wcag)}</select>
        <label for="reference-filter-status">Discrepancy type</label>
        <select id="reference-filter-status"><option value="">All types</option>${optionList(statuses)}</select>
        <label for="reference-filter-fixture">Fixture</label>
        <select id="reference-filter-fixture"><option value="">All fixtures</option>${optionList(fixtures)}</select>
        <label for="reference-filter-review">Review status</label>
        <select id="reference-filter-review"><option value="">All review states</option><option value="reviewed">Reviewed</option><option value="unreviewed">Unreviewed</option><option value="not-independently-reviewed">Not independently reviewed</option></select>
        <label for="reference-filter-resolution">Resolution</label>
        <select id="reference-filter-resolution"><option value="">All resolutions</option><option value="not-recorded">Not recorded</option><option value="confirmed-false-positive">Confirmed false positive</option><option value="confirmed-false-negative">Confirmed false negative</option><option value="unresolved-interpretation">Unresolved interpretation</option></select>
        <p id="reference-filter-count" class="data-note" role="status" aria-live="polite">Showing all ${cards.length} records.</p>
      </fieldset>
    </form>
    <div id="reference-results">${cards.join("\n")}</div>
    <p class="data-note">Filters are enhancements. Every record remains visible without JavaScript.</p>
    <script>
      (function () {
        document.documentElement.classList.add('js');
        var form = document.getElementById('reference-filters');
        var results = document.getElementById('reference-results');
        if (!form || !results) return;
        var controls = ['engine','act','wcag','status','fixture','review','resolution'];
        function apply() {
          var shown = 0;
          results.querySelectorAll('.reference-comparison').forEach(function (card) {
            var ok = true;
            controls.forEach(function (name) {
              var value = document.getElementById('reference-filter-' + name).value;
              if (!value) return;
              var attribute = { engine: 'data-engine', act: 'data-act-rule', wcag: 'data-wcag', status: 'data-status', fixture: 'data-fixture', review: 'data-review', resolution: 'data-resolution' }[name];
              if (name === 'act' || name === 'wcag') {
                if (!(card.getAttribute(attribute) || '').split(/\\s+/).includes(value)) ok = false;
              } else if (card.getAttribute(attribute) !== value) ok = false;
            });
            card.hidden = !ok;
            if (ok) shown += 1;
          });
          document.getElementById('reference-filter-count').textContent = 'Showing ' + shown + ' of ' + results.querySelectorAll('.reference-comparison').length + ' records.';
        }
        controls.forEach(function (name) { document.getElementById('reference-filter-' + name).addEventListener('change', apply); });
      }());
    </script>
  </section>`;
}

export function renderReferenceComparisonDocument(comparison, { title = "Reference comparison" } = {}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)} — Open Scans</title>
  <style>
    :root { color-scheme: light dark; --bg:#f6f8fa; --surface:#fff; --text:#24292f; --muted:#57606a; --border:#d0d7de; --link:#0550ae; --accent:#0969da; }
    @media (prefers-color-scheme: dark) { :root { --bg:#0d1117; --surface:#161b22; --text:#e6edf3; --muted:#8b949e; --border:#30363d; --link:#79c0ff; --accent:#58a6ff; } }
    @media (prefers-contrast: custom) { :root { --bg:Canvas; --surface:Canvas; --text:CanvasText; --muted:CanvasText; --border:CanvasText; --link:LinkText; --accent:LinkText; } }
    * { box-sizing:border-box; } body { margin:0; background:var(--bg); color:var(--text); font:1rem/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif; }
    main { max-width:72rem; margin:0 auto; padding:1.25rem; background:var(--surface); border:1px solid var(--border); }
    a { color:var(--link); } a:focus-visible, select:focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
    .skip-link { position:absolute; left:-9999px; top:0; background:var(--surface); color:var(--text); padding:0.75rem; z-index:10; }
    .skip-link:focus { left:0.75rem; top:0.75rem; outline:3px solid var(--accent); }
    h1,h2,h3 { line-height:1.25; } h1 { font-size:clamp(1.6rem,4vw,2.2rem); }
    .reference-filters fieldset { display:grid; grid-template-columns:repeat(auto-fit,minmax(12rem,1fr)); gap:0.75rem; border:1px solid var(--border); padding:1rem; }
    .reference-filters label { display:block; font-weight:600; } .reference-filters select { width:100%; min-height:44px; padding:0.35rem; background:var(--surface); color:var(--text); border:1px solid var(--border); }
    .reference-comparison { border:1px solid var(--border); padding:1rem; margin:1rem 0; }
    .evidence-state { display:inline-block; border:1px solid currentColor; border-radius:3px; padding:0.05rem 0.4rem; font-size:0.85rem; }
    .evidence-state.confirmed { border-left-width:5px; } .evidence-state.unconfirmed { border-style:dashed; }
    dl { display:grid; grid-template-columns:repeat(auto-fit,minmax(16rem,1fr)); gap:0.75rem; }
    dt { font-weight:700; font-size:0.85rem; } dd { margin:0; overflow-wrap:anywhere; }
    code { overflow-wrap:anywhere; } .data-note { color:var(--muted); }
    @media (max-width:40rem) { main { border-left:0; border-right:0; padding:0.75rem; } }
  </style>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <main id="main-content">
    <p><a href="https://mgifford.github.io/open-scans/">Open Scans</a> / reference comparison</p>
    <h1>${esc(title)}</h1>
    <p>This page is generated from a local reference dataset and a captured observation artifact. It does not run a scan or fetch the answer key during evaluation.</p>
    ${renderReferenceComparisonHtml(comparison)}
    <p><a href="https://mgifford.github.io/open-scans/methodology.html">Read the methodology</a>.</p>
  </main>
</body>
</html>`;
}
