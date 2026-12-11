/**
 * Record a Goose Sighting reference-expectation consumer.
 *
 * Goose owns fixtures, reference expectations and reviewed evidence. Open Scans
 * owns execution, observations and comparison. This module consumes published
 * data without modifying the Goose repository, without fetching anything by
 * default, and without exposing the answer key to an evaluator.
 *
 * Published contracts currently verified (2026-12-11):
 * - controls/manifest.json      known-controls-published/1
 * - controls/known-controls.json known-controls/1
 * - defects/manifest.json       known-defects-published/1
 * - defects/known-defects.json  known-defects/1
 * - lab/fixtures.json           act-lab-fixture/2
 * - lab/provenance.json         act-lab-provenance/1
 * - lab/reviews/index.json      fixture-review-index/1
 *
 * `open-scans-control-fixture/1` remains an explicitly synthetic consumer
 * contract for tests. It is not a Goose endpoint and must not be presented as
 * one. The published control collections keep their distinct meanings:
 * `controls[]` are curated expectations, `actExamples[]` are derived from the
 * ACT fixture manifest, and `comparisonControls[]` are relationships derived
 * from the defect registry.
 *
 * @module goose-reference
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

import { getMappingsForActRule } from "./act-registry.mjs";
import { buildConformingControlMatrix, renderControlMatrixHtml, renderControlMatrixMarkdown } from "./control-matrix.mjs";
import {
  classifyComparison,
  interpretComparison,
  normalizeReferenceExpectation
} from "./evidence-model.mjs";

export const GOOSE_REFERENCE_SCHEMA_VERSION = "open-scans-reference-comparison/1";
export const SYNTHETIC_CONTROL_SCHEMA_VERSION = "open-scans-control-fixture/1";
export const PUBLISHED_CONTROL_SCHEMA_VERSION = "known-controls-published/1";
export const CANONICAL_CONTROL_REGISTRY_SCHEMA_VERSION = "known-controls/1";
export const SUPPORTED_CONTROL_SCHEMA_VERSIONS = Object.freeze([
  PUBLISHED_CONTROL_SCHEMA_VERSION,
  CANONICAL_CONTROL_REGISTRY_SCHEMA_VERSION
]);

export const GOOSE_ENDPOINTS = Object.freeze({
  controls: "https://mgifford.github.io/record-a-goose-sighting/controls/manifest.json",
  knownControls: "https://mgifford.github.io/record-a-goose-sighting/controls/known-controls.json",
  controlsSchema: "https://mgifford.github.io/record-a-goose-sighting/controls/known-controls.schema.json",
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
      if (!locator?.type) {
        errors.push(`${where}: locator type is required`);
        continue;
      }
      const valueOptional = ["document-scope", "document-title"].includes(locator.type);
      if (locator.type === "role") {
        if (typeof locator.role !== "string" || locator.role.trim().length === 0) {
          errors.push(`${where}: role locator requires a role`);
        }
        continue;
      }
      if (!valueOptional && typeof locator.value !== "string") {
        errors.push(`${where}: locator value is required for ${locator.type}`);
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

const CONTROL_ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ACT_RULE_ID_PATTERN = /^[a-z0-9]{6}$/;
const WCAG_CRITERION_PATTERN = /^[0-9]+\.[0-9]+\.[0-9]+$/;
const CONTROL_KINDS = Object.freeze([
  "conforming-control",
  "false-positive-candidate",
  "context-dependent",
  "best-practice"
]);
const CONTROL_EXPECTATION_OUTCOMES = Object.freeze([
  "passed",
  "inapplicable",
  "context-dependent",
  "unresolved"
]);
const CONTROL_REVIEW_LIFECYCLES = Object.freeze(["implemented", "reviewed", "disputed", "deprecated"]);
const CONTROL_REVIEW_DIMENSIONS = Object.freeze({
  automatedReproduction: ["verified", "not-run", "failed"],
  manualReproduction: ["verified", "not-run", "failed"],
  assistiveTechnology: ["verified", "not-run", "unavailable", "failed"],
  independentReview: ["reviewed", "not-run", "disputed"]
});
const CONTROL_LOCATOR_TYPES = Object.freeze(["css", "xpath", "id", "role", "text", "document-scope"]);

function relativePathIsSafe(value) {
  return typeof value === "string" &&
    value.length > 0 &&
    !value.startsWith("/") &&
    !value.split("/").includes("..") &&
    /^[A-Za-z0-9._~/?=&%#-]+$/.test(value);
}

function resolveSiteUrl(value, siteRoot) {
  if (typeof value !== "string" || value.length === 0) return null;
  const normalized = normalizeUrl(value, siteRoot);
  if (!normalized) return null;
  try {
    const site = new URL(siteRoot);
    const candidate = new URL(normalized);
    if (candidate.origin !== site.origin) return null;
    if (!candidate.pathname.startsWith(site.pathname)) return null;
    return normalized;
  } catch {
    return null;
  }
}

function validateLocator(locator, where, errors) {
  if (!locator || typeof locator !== "object") {
    errors.push(`${where}: locator must be an object`);
    return;
  }
  if (!CONTROL_LOCATOR_TYPES.includes(locator.type)) {
    errors.push(`${where}: unsupported locator type ${locator.type}`);
    return;
  }
  if (locator.type === "document-scope") return;
  if (locator.type === "role") {
    if (typeof locator.role !== "string" || locator.role.trim().length === 0) {
      errors.push(`${where}: role locator requires a role`);
    }
    return;
  }
  if (typeof locator.value !== "string" || locator.value.trim().length === 0) {
    errors.push(`${where}: locator value is required for ${locator.type}`);
  }
}

function validateControlReviewStatus(reviewStatus, where, errors) {
  if (!reviewStatus || typeof reviewStatus !== "object") {
    errors.push(`${where}: reviewStatus is required`);
    return;
  }
  if (!CONTROL_REVIEW_LIFECYCLES.includes(reviewStatus.lifecycle)) {
    errors.push(`${where}: invalid reviewStatus.lifecycle`);
  }
  const dimensions = reviewStatus.dimensions;
  if (!dimensions || typeof dimensions !== "object") {
    errors.push(`${where}: reviewStatus.dimensions is required`);
    return;
  }
  for (const [name, allowed] of Object.entries(CONTROL_REVIEW_DIMENSIONS)) {
    if (!allowed.includes(dimensions[name])) {
      errors.push(`${where}: invalid reviewStatus.dimensions.${name}`);
    }
  }
}

/**
 * Validate the published `known-controls-published/1` (or canonical
 * `known-controls/1`) manifest.
 *
 * Validation fails closed: an unsupported schema, duplicate identifier, unsafe
 * target URL, invalid expectation or dangling reference makes the whole
 * document unusable for comparison. It never returns a partial dataset.
 */
export function validatePublishedControlManifest(manifest, {
  fixtureManifest = null,
  defectManifest = null,
  siteRoot = "https://mgifford.github.io/record-a-goose-sighting/"
} = {}) {
  const errors = [];
  if (!manifest || typeof manifest !== "object") return ["control manifest must be an object"];
  if (!SUPPORTED_CONTROL_SCHEMA_VERSIONS.includes(manifest.schemaVersion)) {
    errors.push(`unsupported control manifest schemaVersion ${manifest.schemaVersion ?? "(missing)"}`);
  }
  if (!Array.isArray(manifest.controls) || manifest.controls.length === 0) {
    errors.push("controls must be a non-empty array");
    return errors;
  }
  if (manifest.actExamples !== undefined && !Array.isArray(manifest.actExamples)) {
    errors.push("actExamples must be an array when present");
  }
  if (manifest.comparisonControls !== undefined && !Array.isArray(manifest.comparisonControls)) {
    errors.push("comparisonControls must be an array when present");
  }
  if (!manifest.counts || typeof manifest.counts !== "object") {
    errors.push("counts are required");
  } else {
    if (manifest.counts.curated !== manifest.controls.length) {
      errors.push(`counts.curated ${manifest.counts.curated} does not match controls.length ${manifest.controls.length}`);
    }
    if (manifest.actExamples && manifest.counts.actExamples !== manifest.actExamples.length) {
      errors.push(`counts.actExamples ${manifest.counts.actExamples} does not match actExamples.length ${manifest.actExamples.length}`);
    }
    if (manifest.comparisonControls && manifest.counts.comparisonControls !== manifest.comparisonControls.length) {
      errors.push(`counts.comparisonControls ${manifest.counts.comparisonControls} does not match comparisonControls.length ${manifest.comparisonControls.length}`);
    }
  }
  if (Array.isArray(manifest.sources)) {
    for (const [index, source] of manifest.sources.entries()) {
      if (!relativePathIsSafe(source?.path)) errors.push(`sources[${index}]: unsafe source path`);
      if (!/^[a-f0-9]{64}$/.test(source?.sha256 ?? "")) errors.push(`sources[${index}]: sha256 must be a full digest`);
    }
  }

  const fixtureIds = new Set((fixtureManifest?.cases ?? []).map((entry) => entry.id));
  const defectIds = new Set((defectManifest?.defects ?? []).map((entry) => entry.id));
  const controlIds = new Set();
  const controlElementIds = new Set();
  const actExampleIds = new Set();
  const comparisonIds = new Set();

  for (const [index, control] of manifest.controls.entries()) {
    const where = `controls[${index}]${control?.id ? ` (${control.id})` : ""}`;
    if (!control || typeof control !== "object") {
      errors.push(`${where}: must be an object`);
      continue;
    }
    if (!CONTROL_ID_PATTERN.test(control.id ?? "")) {
      errors.push(`${where}: invalid id`);
    } else if (controlIds.has(control.id)) {
      errors.push(`${where}: duplicate control id`);
    } else {
      controlIds.add(control.id);
    }
    if (typeof control.title !== "string" || control.title.trim().length === 0) errors.push(`${where}: title is required`);
    if (!CONTROL_KINDS.includes(control.kind)) errors.push(`${where}: invalid kind`);
    if (typeof control.service !== "string" || control.service.trim().length === 0) errors.push(`${where}: service is required`);
    if (!relativePathIsSafe(control.url) || !resolveSiteUrl(control.url, siteRoot)) {
      errors.push(`${where}: target url is not permitted under ${siteRoot}`);
    }
    if (typeof control.component !== "string" || control.component.trim().length === 0) errors.push(`${where}: component is required`);
    if (typeof control.description !== "string" || control.description.trim().length === 0) errors.push(`${where}: description is required`);
    if (!Array.isArray(control.locators) || control.locators.length === 0) {
      errors.push(`${where}: at least one locator is required`);
    } else {
      for (const [locatorIndex, locator] of control.locators.entries()) {
        validateLocator(locator, `${where}.locators[${locatorIndex}]`, errors);
      }
    }
    if (!Array.isArray(control.expectations) || control.expectations.length === 0) {
      errors.push(`${where}: at least one expectation is required`);
    } else {
      const criteria = new Set();
      for (const [expectationIndex, expectation] of control.expectations.entries()) {
        const expectationWhere = `${where}.expectations[${expectationIndex}]`;
        if (expectation?.standard !== "WCAG 2.2") errors.push(`${expectationWhere}: unsupported standard`);
        if (!WCAG_CRITERION_PATTERN.test(expectation?.criterion ?? "")) errors.push(`${expectationWhere}: invalid criterion`);
        if (!["A", "AA", "AAA"].includes(expectation?.level)) errors.push(`${expectationWhere}: invalid level`);
        if (!CONTROL_EXPECTATION_OUTCOMES.includes(expectation?.outcome)) errors.push(`${expectationWhere}: invalid outcome`);
        if (typeof expectation?.rationale !== "string" || expectation.rationale.trim().length === 0) {
          errors.push(`${expectationWhere}: rationale is required`);
        }
        const elementKey = `${control.id}:${expectation?.criterion ?? ""}`;
        if (criteria.has(expectation?.criterion)) {
          errors.push(`${where}: duplicate expectation for WCAG ${expectation.criterion}`);
        }
        criteria.add(expectation?.criterion);
        controlElementIds.add(elementKey);
      }
    }
    if (control.actRules !== undefined && !Array.isArray(control.actRules)) {
      errors.push(`${where}: actRules must be an array`);
    }
    for (const [ruleIndex, rule] of (control.actRules ?? []).entries()) {
      if (!ACT_RULE_ID_PATTERN.test(rule?.ruleId ?? "")) errors.push(`${where}.actRules[${ruleIndex}]: invalid ACT rule id`);
    }
    validateControlReviewStatus(control.reviewStatus, where, errors);
    if (control.observations !== undefined && !Array.isArray(control.observations)) {
      errors.push(`${where}: observations must be an array`);
    }
    for (const [observationIndex, observation] of (control.observations ?? []).entries()) {
      const observationWhere = `${where}.observations[${observationIndex}]`;
      if (typeof observation?.id !== "string" || observation.id.trim().length === 0) {
        errors.push(`${observationWhere}: id is required`);
      }
      if (!["violation", "advisory", "uncertain"].includes(observation?.reportedOutcome)) {
        errors.push(`${observationWhere}: invalid reportedOutcome`);
      }
      if (!["unreviewed", "confirmed-false-positive", "rejected", "unresolved"].includes(observation?.reviewStatus)) {
        errors.push(`${observationWhere}: invalid reviewStatus`);
      }
      if (observation?.reviewStatus === "confirmed-false-positive") {
        for (const field of ["reviewer", "reviewDate", "resolution", "retestEvidence"]) {
          if (!observation[field]) errors.push(`${observationWhere}: ${field} is required for a confirmed false positive`);
        }
      }
    }
    if (control.interactionSteps !== undefined && !Array.isArray(control.interactionSteps)) {
      errors.push(`${where}: interactionSteps must be an array`);
    }
    for (const [stepIndex, step] of (control.interactionSteps ?? []).entries()) {
      if (typeof step !== "string" || step.trim().length === 0) {
        errors.push(`${where}.interactionSteps[${stepIndex}]: must be a non-empty instruction`);
      }
    }
    if (control.environment !== undefined && control.environment !== null && typeof control.environment !== "string") {
      errors.push(`${where}: environment must be a string or null`);
    }
    if (control.provenance?.origin !== "curated") errors.push(`${where}: provenance.origin must be curated`);
    if (!Array.isArray(control.provenance?.derivedFrom) || control.provenance.derivedFrom.length === 0) {
      errors.push(`${where}: provenance.derivedFrom is required`);
    }
  }

  for (const [index, example] of (manifest.actExamples ?? []).entries()) {
    const where = `actExamples[${index}]${example?.id ? ` (${example.id})` : ""}`;
    if (!CONTROL_ID_PATTERN.test(example?.id ?? "")) errors.push(`${where}: invalid id`);
    if (actExampleIds.has(example?.id)) errors.push(`${where}: duplicate act example id`);
    actExampleIds.add(example?.id);
    if (!ACT_RULE_ID_PATTERN.test(example?.ruleId ?? "")) errors.push(`${where}: invalid ACT rule id`);
    if (!["passed", "inapplicable"].includes(example?.outcome)) errors.push(`${where}: invalid outcome`);
    if (!["unreviewed", "reviewed", "disputed"].includes(example?.review)) errors.push(`${where}: invalid review state`);
    if (typeof example?.fixtureId !== "string" || example.fixtureId.trim().length === 0) errors.push(`${where}: fixtureId is required`);
    if (!resolveSiteUrl(example?.url, siteRoot)) errors.push(`${where}: target url is not permitted under ${siteRoot}`);
    if (fixtureManifest && example?.fixtureId && !fixtureIds.has(example.fixtureId)) {
      errors.push(`${where}: fixtureId ${example.fixtureId} is not in the fixture manifest`);
    }
  }

  for (const [index, relationship] of (manifest.comparisonControls ?? []).entries()) {
    const where = `comparisonControls[${index}]${relationship?.id ? ` (${relationship.id})` : ""}`;
    if (!CONTROL_ID_PATTERN.test(relationship?.id ?? "")) errors.push(`${where}: invalid id`);
    if (comparisonIds.has(relationship?.id)) errors.push(`${where}: duplicate comparison control id`);
    comparisonIds.add(relationship?.id);
    if (!CONTROL_ID_PATTERN.test(relationship?.defectId ?? "")) errors.push(`${where}: invalid defectId`);
    if (defectManifest && relationship?.defectId && !defectIds.has(relationship.defectId)) {
      errors.push(`${where}: defectId ${relationship.defectId} is not in the defect manifest`);
    }
    if (typeof relationship?.purpose !== "string" || relationship.purpose.trim().length === 0) {
      errors.push(`${where}: purpose is required`);
    }
    if (relationship?.selector !== null && typeof relationship?.selector !== "string") {
      errors.push(`${where}: selector must be a string or null`);
    }
    if (!resolveSiteUrl(relationship?.url, siteRoot)) errors.push(`${where}: target url is not permitted under ${siteRoot}`);
  }

  // Identifiers are unique per collection. The same string may appear in two
  // collections; only an exact duplicate within one namespace is invalid.
  return errors;
}

export function controlManifestSchema(manifest) {
  if (!manifest || typeof manifest !== "object") return "unsupported";
  if (manifest.schemaVersion === SYNTHETIC_CONTROL_SCHEMA_VERSION) return "synthetic";
  if (SUPPORTED_CONTROL_SCHEMA_VERSIONS.includes(manifest.schemaVersion)) return "published";
  return "unsupported";
}

/**
 * Synthetic consumer contract. It is deliberately not named after a Goose
 * endpoint. Published manifests are validated by
 * `validatePublishedControlManifest`.
 */
export function validateControlManifest(manifest, context = {}) {
  const schema = controlManifestSchema(manifest);
  if (schema === "published") return validatePublishedControlManifest(manifest, context);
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
  if (independent === "reviewed" || independent === "verified" || reviewStatus?.lifecycle === "reviewed") return "reviewed";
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
  snapshot = null,
  siteRoot = "https://mgifford.github.io/record-a-goose-sighting/"
}) {
  const schema = controlManifest ? controlManifestSchema(controlManifest) : null;
  const errors = validateDefectManifest(defectManifest);
  if (fixtureManifest) errors.push(...validateFixtureReferenceManifest(fixtureManifest, siteRoot));
  if (provenance) errors.push(...validateProvenance(provenance));
  if (reviewIndex) errors.push(...validateReviewIndex(reviewIndex));
  if (controlManifest) {
    errors.push(...validateControlManifest(controlManifest, {
      fixtureManifest,
      defectManifest,
      siteRoot
    }));
  }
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

  const controls = [];
  const actExampleLinks = [];
  const comparisonControls = [];

  if (controlManifest && schema === "synthetic") {
    for (const control of controlManifest.controls) {
      expectations.push({
        id: `control:${control.id}`,
        source: "synthetic-control-manifest",
        sourceId: control.id,
        kind: "control",
        controlId: control.id,
        collection: "controls",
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
  } else if (controlManifest && schema === "published") {
    const fixtureExpectationIds = new Set((fixtureManifest?.cases ?? []).map((entry) => `fixture:${entry.id}`));
    const fixtureById = new Map((fixtureManifest?.cases ?? []).map((entry) => [entry.id, entry]));

    for (const control of controlManifest.controls) {
      const reviewStatus = independentReviewStatus(control.reviewStatus);
      const url = normalizeUrl(control.url, siteUrl);
      const locators = (control.locators ?? []).map((locator) => ({
        type: locator.type,
        value: locator.value ?? null,
        role: locator.role ?? null,
        note: locator.note ?? null,
        framePath: null,
        shadowPath: null,
        phase: "either"
      }));
      const actRules = (control.actRules ?? []).map((rule) => ({
        ruleId: rule.ruleId,
        status: rule.status ?? "unresolved",
        ruleName: rule.ruleName ?? null,
        ruleUrl: rule.ruleUrl ?? null
      }));

      controls.push({
        id: control.id,
        title: control.title,
        kind: control.kind,
        service: control.service,
        url,
        component: control.component,
        description: control.description,
        locators,
        expectations: control.expectations,
        actRules,
        interactionSteps: control.interactionSteps ?? [],
        environment: control.environment ?? null,
        reviewStatus,
        referenceReviewStatus: control.reviewStatus,
        upstreamObservations: control.observations ?? [],
        evidence: control.evidence ?? null,
        sources: control.sources ?? [],
        introducedIn: control.introducedIn ?? null,
        lastVerified: control.lastVerified ?? null,
        provenance: control.provenance ?? null,
        expectationsReferenced: control.expectations.map((expectation) => `control:${control.id}:${expectation.criterion}`)
      });

      for (const expectation of control.expectations) {
        expectations.push({
          id: `control:${control.id}:${expectation.criterion}`,
          source: "control-manifest",
          sourceId: control.id,
          kind: "control",
          controlId: control.id,
          collection: "controls",
          title: control.title,
          url,
          fragment: null,
          classification: control.kind,
          expected: expectation.outcome,
          referenceExpectation: normalizeReferenceExpectation(expectation.outcome),
          reviewStatus,
          referenceReviewStatus: control.reviewStatus,
          reviewNote: control.reviewStatus?.note ?? null,
          requirement: {
            actRuleIds: unique(actRules.map((rule) => rule.ruleId)),
            wcagCriteria: [expectation.criterion],
            projectId: null
          },
          actRules,
          locators,
          interactionSteps: control.interactionSteps ?? [],
          environment: control.environment ?? null,
          preconditions: [],
          fingerprint: null,
          controlFixtureId: null,
          provenance: control.provenance ?? null,
          detection: null,
          sourceRecord: control,
          expectationRecord: expectation
        });
      }
    }

    for (const example of controlManifest.actExamples ?? []) {
      const linkedExpectationId = fixtureExpectationIds.has(`fixture:${example.fixtureId}`)
        ? `fixture:${example.fixtureId}`
        : null;
      const fixture = fixtureById.get(example.fixtureId) ?? null;
      actExampleLinks.push({
        id: example.id,
        fixtureId: example.fixtureId,
        ruleId: example.ruleId,
        outcome: example.outcome,
        review: example.review,
        linkedExpectationId,
        reused: Boolean(linkedExpectationId),
        executionContext: fixture?.target?.scope ?? null
      });
      if (linkedExpectationId) continue;

      const targetSelector = fixture?.target?.selector ??
        (example.target && example.target !== "document" ? example.target : null);
      expectations.push({
        id: `act-example:${example.id}`,
        source: "control-act-example",
        sourceId: example.id,
        kind: "act-example",
        collection: "actExamples",
        title: example.title,
        url: normalizeUrl(example.url, siteUrl),
        fragment: null,
        classification: example.outcome === "passed" ? "act-conforming-example" : "act-inapplicable-example",
        expected: example.outcome,
        referenceExpectation: normalizeReferenceExpectation(example.outcome),
        reviewStatus: example.review === "reviewed" ? "reviewed" : example.review === "disputed" ? "disputed" : "unreviewed",
        reviewNote: fixture ? null : "Derived from the control manifest; no matching ACT fixture was supplied.",
        requirement: {
          actRuleIds: [example.ruleId],
          wcagCriteria: [],
          projectId: null
        },
        actRules: [{ ruleId: example.ruleId, status: example.outcome, ruleUrl: null }],
        locators: targetSelector
          ? [{
              type: String(targetSelector).startsWith("/") ? "xpath" : "css",
              value: targetSelector,
              framePath: fixture?.target?.frame ?? null,
              shadowPath: null,
              phase: "either"
            }]
          : [{ type: "document-scope", value: null, framePath: null, shadowPath: null, phase: "either" }],
        interactionSteps: fixture?.interactionSteps ?? [],
        environment: fixture?.environment ?? null,
        preconditions: [],
        fingerprint: null,
        controlFixtureId: example.fixtureId,
        provenance: { origin: "derived", derivedFrom: ["services/lab/fixtures.json"] },
        detection: null,
        sourceRecord: example
      });
    }

    for (const relationship of controlManifest.comparisonControls ?? []) {
      const defect = (defectManifest.defects ?? []).find((entry) => entry.id === relationship.defectId) ?? null;
      comparisonControls.push({
        ...relationship,
        resolved: Boolean(defect),
        resolution: defect ? "resolved-defect" : "unresolved-defect",
        defectFixtureId: defect?.controlFixtureId ?? null,
        linkedExpectationId: defect ? `defect:${defect.id}` : null
      });
    }
  }

  const sourceDigests = Object.fromEntries((defectManifest.sources ?? []).map((source) => [source.path, source.sha256]));
  const controlManifestDigest = controlManifest ? datasetDigest(controlManifest) : null;
  const fixtureManifestDigest = fixtureManifest ? datasetDigest(fixtureManifest) : null;
  const provenanceDigest = provenance ? datasetDigest(provenance) : null;
  const reviewIndexDigest = reviewIndex ? datasetDigest(reviewIndex) : null;
  const defectDatasetDigest = datasetDigest(defectManifest);

  const reference = {
    project: "record-a-goose-sighting",
    schemaVersion: defectManifest.schemaVersion,
    registryVersion: defectManifest.registryVersion ?? defectManifest.schemaVersion,
    siteUrl,
    datasetDigest: defectDatasetDigest,
    referenceDigest: datasetDigest({
      defectDatasetDigest,
      controlManifestDigest,
      fixtureManifestDigest,
      provenanceDigest,
      reviewIndexDigest
    }),
    sourceDigests,
    fixtureManifestDigest,
    provenanceDigest,
    repositoryCommit: provenance?.repositoryCommit ?? null,
    reviewIndexDigest,
    controlManifestDigest,
    controlManifestSchemaVersion: controlManifest?.schemaVersion ?? null,
    controlManifestStatus: !controlManifest
      ? "not-available"
      : schema === "synthetic"
        ? "supplied-synthetic-fixture"
        : "published-validated",
    controlRegistryVersion: schema === "published"
      ? (controlManifest.registryVersion ?? controlManifest.schemaVersion)
      : null,
    controlCounts: controlManifest
      ? {
          curated: controlManifest.controls?.length ?? 0,
          actExamples: controlManifest.actExamples?.length ?? 0,
          comparisonControls: controlManifest.comparisonControls?.length ?? 0,
          curatedExpectations: schema === "published"
            ? (controlManifest.controls ?? []).reduce((total, control) => total + control.expectations.length, 0)
            : (controlManifest.controls?.length ?? 0),
          upstreamObservations: schema === "published"
            ? (controlManifest.controls ?? []).reduce((total, control) => total + (control.observations?.length ?? 0), 0)
            : 0
        }
      : null,
    controls,
    actExampleLinks,
    comparisonControls,
    syntheticControlData: schema === "synthetic",
    snapshot: snapshot ?? null,
    externalReviewDigest: reviews ? datasetDigest(reviews) : null
  };

  return { reference, expectations };
}

function matchLocator(referenceLocator, observation) {
  if (referenceLocator.type === "document-scope" || referenceLocator.type === "document-title") {
    return { matched: true, ambiguity: null };
  }
  if (!referenceLocator.value) {
    return { matched: false, ambiguity: `locator ${referenceLocator.type} has no value` };
  }
  const observed = observation?.target?.nativeLocator;
  if (!observed) return { matched: false, ambiguity: "observation has no locator" };
  const observedType = observation?.target?.locatorType ?? "unknown";

  const samePath = (left, right) => JSON.stringify(left ?? null) === JSON.stringify(right ?? null);
  if (referenceLocator.framePath && !samePath(referenceLocator.framePath, observation?.target?.framePath)) {
    return { matched: false, ambiguity: "frame context differs" };
  }
  if (referenceLocator.shadowPath && !samePath(referenceLocator.shadowPath, observation?.target?.shadowPath)) {
    return { matched: false, ambiguity: "shadow DOM context differs" };
  }
  if (!referenceLocator.framePath && observation?.target?.framePath) {
    return { matched: false, ambiguity: "observation is inside a frame" };
  }
  if (!referenceLocator.shadowPath && observation?.target?.shadowPath) {
    return { matched: false, ambiguity: "observation is inside a shadow root" };
  }

  let valueMatched = false;
  if (referenceLocator.type === "css" || referenceLocator.type === "xpath") {
    valueMatched = normalizeLocator(referenceLocator.type, referenceLocator.value) === normalizeLocator(observedType, observed) ||
      normalizeLocator("css", referenceLocator.value) === normalizeLocator("css", observed) ||
      normalizeLocator("xpath", referenceLocator.value) === normalizeLocator("xpath", observed);
  } else if (referenceLocator.type === "id") {
    valueMatched = observed === referenceLocator.value ||
      observed === `#${referenceLocator.value}` ||
      normalizedId(observed) === referenceLocator.value;
  } else {
    // A role or text locator cannot establish element identity from an engine
    // locator alone. It is an explicit unsupported match, not a silent failure.
    return { matched: false, ambiguity: `${referenceLocator.type} locator requires DOM context` };
  }

  if (!valueMatched) return { matched: false, ambiguity: null };
  if (observation?.target?.resolution === "ambiguous" || (observation?.target?.matchedElements ?? 1) > 1) {
    return { matched: true, ambiguity: "ambiguous target resolution" };
  }
  return { matched: true, ambiguity: null };
}

function normalizedId(value) {
  const text = String(value ?? "");
  if (text.startsWith("#")) return text.slice(1);
  return null;
}

function requirementMatch(expectation, observation) {
  const observationActRules = observation?.actRuleIds ?? [];
  const actMatches = expectation.requirement.actRuleIds.filter((rule) => observationActRules.includes(rule));
  if (actMatches.length > 0) {
    const provenance = getMappingsForActRule(actMatches[0], observation?.engine?.name);
    return {
      matched: true,
      kind: "act",
      actRuleId: actMatches[0],
      mappingStatus: provenance.some((mapping) => mapping.status === "verified") ? "verified" : "candidate",
      mappingProvenance: provenance
    };
  }

  // A curated control can state a WCAG expectation directly. Identity is
  // already established by URL and locator, so the criterion selects the
  // expectation; it is not used as the only match. The result stays labelled
  // as a direct WCAG claim, never as ACT equivalence.
  const allowWcagFallback = expectation.kind === "control";
  if (expectation.requirement.actRuleIds.length > 0 && !allowWcagFallback) {
    return { matched: false, kind: "act-rule-not-mapped", mappingStatus: "unmapped", mappingProvenance: [] };
  }

  const observationWcag = (observation?.wcagSc ?? []).map((value) => String(value).replace(/^wcag/i, "").replace(/(\d)(\d)(\d)$/, "$1.$2.$3"));
  const wcagMatches = expectation.requirement.wcagCriteria.filter((criterion) => observationWcag.includes(criterion));
  if (wcagMatches.length > 0) {
    const verified = observation?.mapping?.verified === true;
    return {
      matched: true,
      kind: "wcag-direct",
      actRuleId: null,
      declaredActRulesUnmatched: expectation.requirement.actRuleIds.length > 0,
      mappingStatus: verified ? "direct-wcag-verified" : "unverified",
      mappingProvenance: observation?.mapping ?? null
    };
  }

  if (expectation.requirement.projectId && observation?.engine?.ruleId === expectation.requirement.projectId) {
    return { matched: true, kind: "project", actRuleId: null, mappingStatus: "candidate", mappingProvenance: [] };
  }

  return { matched: false, kind: "requirement-not-matched", mappingStatus: "unmapped", mappingProvenance: [] };
}

function observationKind(observation) {
  const label = observation?.kind ?? observation?.nativeOutcome ?? observation?.outcome;
  if (label === "advisory" || label === "warning") return "advisory";
  if (label === "needs-review" || label === "cantTell") return "needs-review";
  if (label === "not-reported" || label === "notReported") return "not-reported";
  if (label === "passed" || label === "explicit-pass") return "explicit-pass";
  if (label === "inapplicable" || label === "reported-inapplicable") return "reported-inapplicable";
  if (label === "unmapped") return "unmapped";
  return "reported-failure";
}

function expectedOutcomeFor(expectation) {
  return normalizeReferenceExpectation(expectation.expected);
}

const SUPPORTED_INTERACTION_ACTIONS = Object.freeze([
  "click",
  "fill",
  "focus",
  "press",
  "type",
  "select",
  "check",
  "hover",
  "wait",
  "scroll"
]);

function interactionRequirement(expectation) {
  const steps = expectation.interactionSteps ?? [];
  if (steps.length === 0) return { required: false, kind: "none", supported: true, unsupportedActions: [] };
  const structured = steps.filter((step) => step && typeof step === "object");
  if (structured.length === 0) {
    // The published contract records natural-language instructions, not
    // executable actions. They are never interpreted automatically.
    return { required: true, kind: "instructions", supported: false, unsupportedActions: [] };
  }
  const unsupportedActions = structured
    .map((step) => step.action)
    .filter((action) => !SUPPORTED_INTERACTION_ACTIONS.includes(action));
  return {
    required: true,
    kind: "structured",
    supported: unsupportedActions.length === 0,
    unsupportedActions
  };
}

function environmentMatches(expectation, observation) {
  if (!expectation.environment) return { match: true, reason: null };
  const required = expectation.environment;
  const context = observation?.testContext ?? {};

  if (typeof required === "string") {
    const requiredToken = required.trim().toLowerCase();
    const observed = [
      context.contextKey,
      context.browser,
      context.colorScheme
    ].filter(Boolean).join(" ").toLowerCase();
    if (!observed) {
      return { match: false, reason: "environment-not-recorded" };
    }
    if (!observed.includes(requiredToken)) {
      return { match: false, reason: "environment-requirement-not-evidenced" };
    }
    return { match: true, reason: null };
  }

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

function compareOne(expectation, observation, { executionByEngine = {}, review = null, locatorAmbiguity = null, referenceRevision = null } = {}) {
  const derivedForThisExpectation = observation?.derived === true &&
    observation?.derivedForExpectationId === expectation.id;
  const requirement = derivedForThisExpectation
    ? {
        matched: true,
        kind: "execution-silence",
        actRuleId: null,
        mappingStatus: "derived-silence",
        mappingProvenance: []
      }
    : requirementMatch(expectation, observation);
  if (!requirement.matched) {
    return {
      status: "requires-investigation",
      interpretation: "The observation's rule identity does not establish the reference requirement.",
      requirement,
      execution: { status: "executed", targetReached: false, withinEngineScope: false },
      mapping: { status: requirement.mappingStatus, provenance: requirement.mappingProvenance }
    };
  }

  if (locatorAmbiguity) {
    return {
      status: "requires-investigation",
      interpretation: `The reference locator did not identify one element: ${locatorAmbiguity}.`,
      requirement,
      execution: { status: "executed", targetReached: false, withinEngineScope: false, ambiguity: locatorAmbiguity },
      mapping: { status: requirement.mappingStatus, provenance: requirement.mappingProvenance }
    };
  }

  const environment = environmentMatches(expectation, observation);
  const interaction = interactionRequirement(expectation);
  const engineExecution = executionByEngine[observation?.engine?.name] ?? {};
  const engineStatus = String(engineExecution.status ?? "").toLowerCase();
  const execution = {
    status: environment.match
      ? (["failed", "error", "execution-error"].includes(engineStatus) ? "execution-error" : "executed")
      : "environment-unavailable",
    targetReached: observation?.target?.resolution === "resolved" || observation?.targetReached === true,
    withinEngineScope: observation?.withinEngineScope ?? null,
    requiredStateEstablished: interaction.required ? Boolean(observation?.interactionState) : null,
    environment: observation?.testContext?.contextKey ?? null,
    environmentReason: environment.reason
  };

  if (interaction.required && !observation?.interactionState) {
    const unsupported = interaction.kind === "instructions" || !interaction.supported;
    return {
      status: "insufficient-execution-evidence",
      interpretation: unsupported
        ? "The reference requires an interaction state. The published steps are instructions, not executable actions, and no execution recorded that state."
        : "The reference requires an interaction state that this execution did not record.",
      requirement,
      execution: {
        ...execution,
        status: unsupported ? "unsupported" : "interaction-not-completed",
        unsupportedActions: interaction.unsupportedActions
      },
      interaction,
      mapping: { status: requirement.mappingStatus, provenance: requirement.mappingProvenance }
    };
  }

  const status = classifyComparison({
    expectation: {
      outcome: expectedOutcomeFor(expectation),
      reviewStatus: expectation.reviewStatus,
      fixtureRevision: expectation.fingerprint?.value ?? expectation.id,
      referenceRevision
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
    interaction,
    mapping: { status: requirement.mappingStatus, provenance: requirement.mappingProvenance }
  };
}

function normalizeExecutionRecords(observationsArtifact) {
  const raw = observationsArtifact?.executions ?? observationsArtifact?.scan?.executions ?? [];
  if (!Array.isArray(raw)) return [];
  return raw.map((record) => ({
    engine: record?.engine ?? record?.engineName ?? null,
    engineVersion: record?.engineVersion ?? null,
    url: normalizeUrl(record?.url),
    status: String(record?.status ?? "executed").toLowerCase(),
    targetReached: record?.targetReached === true,
    requiredStateEstablished: record?.requiredStateEstablished === true,
    withinEngineScope: record?.withinEngineScope ?? null,
    interactionState: record?.interactionState ?? null,
    testContext: record?.testContext ?? observationsArtifact?.scan?.scanContext ?? null,
    target: record?.target ?? null,
    locatorType: record?.locatorType ?? null,
    locator: record?.locator ?? null
  }));
}

function executionTarget(execution) {
  if (execution.target?.value || execution.target?.nativeLocator) {
    return {
      type: execution.target.type ?? execution.target.locatorType ?? "css",
      value: execution.target.value ?? execution.target.nativeLocator
    };
  }
  if (execution.locator) return { type: execution.locatorType ?? "css", value: execution.locator };
  return null;
}

/**
 * Turn explicit execution records into "not reported" observations.
 *
 * An engine that did not report a finding has not passed a requirement. A
 * negative observation is created only when the execution record says the
 * engine executed, the target was reached, and the required state (when the
 * reference declares one) was established. Otherwise the expectation stays
 * unobserved.
 */
function deriveNotReportedObservations(expectations, observations, executions) {
  const derived = [];
  for (const expectation of expectations) {
    const targetUrl = normalizeUrl(expectation.url);
    for (const execution of executions) {
      if (!execution.engine || execution.url !== targetUrl) continue;
      if (execution.status !== "executed" || execution.targetReached !== true) continue;
      if ((expectation.interactionSteps ?? []).length > 0 && !execution.interactionState) continue;

      const target = executionTarget(execution);
      const documentScope = expectation.locators.some((locator) => locator.type === "document-scope");
      const locatorMatch = documentScope ||
        (target && expectation.locators.some((locator) => matchLocator(locator, {
          target: { nativeLocator: target.value, locatorType: target.type, resolution: "resolved" }
        }).matched));
      if (!locatorMatch) continue;

      const existingAtTarget = observations.some((observation) => {
        if (normalizeUrl(observation.url) !== targetUrl) return false;
        if ((observation.engine?.name ?? observation.engine) !== execution.engine) return false;
        if (documentScope) return true;
        return expectation.locators.some((locator) => matchLocator(locator, observation).matched);
      });
      if (existingAtTarget) continue;

      derived.push({
        observationId: `derived:not-reported:${expectation.id}:${execution.engine}`,
        derived: true,
        derivedForExpectationId: expectation.id,
        engine: {
          name: execution.engine,
          label: execution.engine,
          version: execution.engineVersion,
          ruleId: null
        },
        outcome: "not-reported",
        nativeOutcome: "not-reported",
        kind: "not-reported",
        url: expectation.url,
        target: documentScope
          ? { nativeLocator: "document", locatorType: "document-scope", resolution: "resolved" }
          : { nativeLocator: target.value, locatorType: target.type, resolution: "resolved" },
        targetReached: true,
        withinEngineScope: execution.withinEngineScope,
        interactionState: execution.interactionState,
        testContext: execution.testContext,
        message: null,
        rawEvidenceRef: null,
        mapping: null
      });
    }
  }
  return derived;
}

export function buildReferenceComparison({
  reference,
  expectations,
  observationsArtifact,
  reviews = [],
  engines = null,
  generatedAt = new Date().toISOString()
}) {
  const observations = observationsArtifact?.observations ?? [];
  const executionByEngine = observationsArtifact?.scan?.engineExecution ?? {};
  const executions = normalizeExecutionRecords(observationsArtifact);
  const configuredEngines = [...new Set([
    ...(engines ?? []),
    ...(observationsArtifact?.scan?.enginesRequested ?? []),
    ...observations.map((observation) => observation.engine?.name),
    ...executions.map((execution) => execution.engine)
  ].filter(Boolean))].sort((left, right) => left.localeCompare(right));
  const derivedObservations = deriveNotReportedObservations(expectations, observations, executions);
  const allObservations = [...observations, ...derivedObservations];
  const effectiveReference = reviews && reviews.length > 0
    ? { ...reference, externalReviewDigest: datasetDigest(reviews) }
    : reference;
  const reviewsByObservation = new Map();
  for (const review of (reviews ?? []).filter((entry) => entry?.observationId)) {
    const list = reviewsByObservation.get(review.observationId) ?? [];
    list.push(review);
    reviewsByObservation.set(review.observationId, list);
  }

  const reviewForObservation = (observationId) => {
    const list = reviewsByObservation.get(observationId) ?? [];
    if (list.length === 0) return null;
    if (list.length === 1) return list[0];
    // Two current reviews for the same observation are contradictory until a
    // human resolves them. Keep the first visible but mark the conflict.
    return { ...list[0], conflict: true };
  };
  const comparisons = [];
  const matchedObservationIds = new Set();
  const matchedExpectationIds = new Set();
  const controlIdsEvaluated = new Set();

  for (const expectation of expectations) {
    const targetUrl = normalizeUrl(expectation.url);
    for (const observation of allObservations) {
      if (observation.derivedForExpectationId && observation.derivedForExpectationId !== expectation.id) continue;
      if (normalizeUrl(observation.url) !== targetUrl) continue;

      const fullFingerprintMatch = expectation.fingerprint?.value &&
        (observation.fingerprints?.occurrence?.value === expectation.fingerprint.value ||
         observation.fingerprints?.pattern?.value === expectation.fingerprint.pattern?.value);
      const locatorResults = expectation.locators.map((locator) => matchLocator(locator, observation));
      const locatorMatch = locatorResults.some((result) => result.matched);
      if (!fullFingerprintMatch && !locatorMatch) continue;

      const ambiguity = locatorResults
        .map((result) => result.ambiguity)
        .find((value) => Boolean(value)) ?? null;
      const review = reviewForObservation(observation.observationId);
      const result = compareOne(expectation, observation, {
        executionByEngine,
        review,
        locatorAmbiguity: ambiguity,
        referenceRevision: effectiveReference.referenceDigest ?? effectiveReference.datasetDigest
      });
      if (result.status === "requires-investigation" && result.requirement?.kind === "requirement-not-matched") {
        // The element matched but the claimed requirement did not. Keep it as an
        // unmatched observation rather than guessing that the control is a
        // false positive for a different requirement.
        continue;
      }

      if (!observation.derived) matchedObservationIds.add(observation.observationId);
      matchedExpectationIds.add(expectation.id);
      if (expectation.controlId) controlIdsEvaluated.add(expectation.controlId);
      comparisons.push({
        id: `comparison:${expectation.id}:${observation.observationId}`,
        referenceDatasetDigest: effectiveReference.datasetDigest,
        referenceDigest: effectiveReference.referenceDigest ?? null,
        controlManifestDigest: effectiveReference.controlManifestDigest ?? null,
        fixtureRevision: expectation.fingerprint?.value ?? expectation.id,
        expectation: {
          id: expectation.id,
          source: expectation.source,
          sourceId: expectation.sourceId,
          collection: expectation.collection ?? null,
          controlId: expectation.controlId ?? null,
          title: expectation.title,
          classification: expectation.classification,
          expected: expectation.expected,
          reviewStatus: expectation.reviewStatus,
          rationale: expectation.expectationRecord?.rationale ?? null,
          requirement: expectation.requirement
        },
        observation: {
          observationId: observation.observationId,
          derived: Boolean(observation.derived),
          engine: observation.engine,
          outcome: observation.outcome,
          nativeOutcome: observation.nativeOutcome ?? observation.outcome,
          url: observation.url,
          target: observation.target,
          htmlEvidence: observation.htmlEvidence ?? null,
          message: observation.message ?? null,
          testContext: observation.testContext,
          interactionState: observation.interactionState ?? null,
          rawEvidenceRef: observation.rawEvidenceRef ?? null,
          mapping: observation.mapping ?? null
        },
        match: {
          kind: fullFingerprintMatch ? "full-fingerprint" : "locator",
          requirement: result.requirement.kind,
          actRuleId: result.requirement.actRuleId,
          declaredActRulesUnmatched: result.requirement.declaredActRulesUnmatched ?? false,
          mappingStatus: result.mapping.status,
          mappingProvenance: result.mapping.provenance,
          ambiguity
        },
        execution: result.execution,
        interaction: result.interaction ?? null,
        status: result.status,
        interpretation: result.interpretation,
        reviewStatus: review?.reviewStatus ?? "not-independently-reviewed",
        reviewedConclusion: review?.conclusion ?? null,
        reviewEvidence: review
          ? {
              author: review.author ?? null,
              reviewedAt: review.reviewedAt ?? review.date ?? null,
              rationale: review.rationale ?? null,
              evidenceRefs: review.evidenceRefs ?? [],
              referenceRevision: review.referenceRevision ?? review.fixtureRevision ?? null
            }
          : null
      });
    }
  }

  const unmatchedObservations = observations
    .filter((observation) => !matchedObservationIds.has(observation.observationId))
    .map((observation) => {
      const nearest = expectations.filter((expectation) => normalizeUrl(expectation.url) === normalizeUrl(observation.url));
      const unsupportedLocators = unique(nearest.flatMap((expectation) =>
        expectation.locators.filter((locator) => ["role", "text"].includes(locator.type)).map((locator) => locator.type)
      ));
      return {
        observationId: observation.observationId,
        engine: observation.engine,
        url: observation.url,
        target: observation.target,
        message: observation.message ?? null,
        status: "unexpected-observation",
        locatorSupport: unsupportedLocators.length > 0
          ? `unsupported reference locator type(s): ${unsupportedLocators.join(", ")}`
          : null,
        interpretation: "No reference expectation matched this target and requirement. This is not automatically a false positive."
      };
    });

  const unobservedExpectations = expectations
    .filter((expectation) => !matchedExpectationIds.has(expectation.id))
    .map((expectation) => {
      const unsupportedLocators = unique(expectation.locators
        .filter((locator) => ["role", "text"].includes(locator.type))
        .map((locator) => locator.type));
      return {
        id: expectation.id,
        source: expectation.source,
        collection: expectation.collection ?? null,
        controlId: expectation.controlId ?? null,
        expected: expectation.expected,
        reviewStatus: expectation.reviewStatus,
        requirement: expectation.requirement,
        url: expectation.url,
        status: "not-observed",
        locatorSupport: unsupportedLocators.length > 0
          ? `reference locator type(s) ${unsupportedLocators.join(", ")} need DOM context`
          : null,
        interpretation: "No matching observation was captured. This is not a confirmed false negative."
      };
    });

  const classificationCounts = {};
  for (const comparison of comparisons) {
    classificationCounts[comparison.status] = (classificationCounts[comparison.status] ?? 0) + 1;
  }

  for (const expectation of expectations) {
    if (expectation.controlId && matchedExpectationIds.has(expectation.id)) controlIdsEvaluated.add(expectation.controlId);
  }

  const controlRecords = effectiveReference.controls ?? [];
  const reachedControlIds = new Set();
  for (const control of controlRecords) {
    const controlUrl = normalizeUrl(control.url);
    if (executions.some((execution) =>
      execution.url === controlUrl &&
      execution.status === "executed" &&
      execution.targetReached === true
    )) {
      reachedControlIds.add(control.id);
    }
  }

  const controlExpectations = expectations.filter((expectation) => expectation.kind === "control");
  const summary = {
    referenceExpectations: expectations.length,
    observations: observations.length,
    derivedNotReportedObservations: derivedObservations.length,
    matchedObservations: matchedObservationIds.size,
    unmatchedObservations: unmatchedObservations.length,
    unobservedExpectations: unobservedExpectations.length,
    curatedControlsAvailable: controlRecords.length,
    curatedControlsReached: reachedControlIds.size,
    curatedControlsEvaluated: controlIdsEvaluated.size,
    curatedExpectations: controlExpectations.length,
    reviewedExpectations: expectations.filter((expectation) => expectation.reviewStatus === "reviewed").length,
    unreviewedExpectations: expectations.filter((expectation) => expectation.reviewStatus !== "reviewed").length,
    explicitPasses: comparisons.filter((entry) => entry.status === "consistent-explicit-pass").length,
    consistentNonReporting: comparisons.filter((entry) => entry.status === "consistent-non-reporting").length,
    suspectedFalsePositives: comparisons.filter((entry) => entry.status === "suspected-false-positive").length,
    confirmedFalsePositives: comparisons.filter((entry) => entry.status === "confirmed-false-positive").length,
    potentialMissedFailures: comparisons.filter((entry) => entry.status === "potential-missed-failure").length,
    advisories: comparisons.filter((entry) => entry.status === "advisory").length,
    needsReview: comparisons.filter((entry) => entry.status === "needs-review").length,
    mappingReviewRequired: comparisons.filter((entry) => entry.status === "mapping-review-required").length,
    referenceReviewRequired: comparisons.filter((entry) => entry.status === "reference-review-required").length,
    unsupportedExecutions: comparisons.filter((entry) => entry.execution?.status === "unsupported").length,
    incompleteExecution: comparisons.filter((entry) => entry.status === "insufficient-execution-evidence").length,
    comparisonControls: effectiveReference.controlCounts?.comparisonControls ?? 0,
    actExamplesReused: (effectiveReference.actExampleLinks ?? []).filter((entry) => entry.reused).length,
    actExamplesAdded: (effectiveReference.actExampleLinks ?? []).filter((entry) => !entry.reused).length,
    notIndependentlyReviewed: comparisons.length === 0 || comparisons.every((entry) => entry.reviewStatus === "not-independently-reviewed"),
    referenceSnapshotStatus: effectiveReference.snapshot?.status ?? "no-snapshot-metadata"
  };

  const syntheticObservations = observationsArtifact?.synthetic === true ||
    observationsArtifact?.provenance?.synthetic === true;
  const comparison = {
    schemaVersion: GOOSE_REFERENCE_SCHEMA_VERSION,
    generatedAt,
    observationArtifact: {
      synthetic: syntheticObservations,
      note: observationsArtifact?.provenance?.note ?? null,
      generatedAt: observationsArtifact?.generatedAt ?? null
    },
    reference: effectiveReference,
    summary,
    classificationCounts,
    engines: configuredEngines,
    comparisons,
    unmatchedObservations,
    unobservedExpectations,
    executions,
    note:
      "Reference expectations are separate from engine observations. An unmatched observation is unexpected, not automatically a false positive. " +
      "An unobserved expectation is not a confirmed false negative. A not-reported result is not an explicit pass. No comparison establishes whole-page conformance."
  };

  comparison.controlMatrix = buildConformingControlMatrix({
    reference: effectiveReference,
    expectations,
    comparison
  });
  return comparison;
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
  snapshot = null,
  siteRoot = "https://mgifford.github.io/record-a-goose-sighting/"
}) {
  const data = loadReferenceData({
    defectManifest: readJson(defects),
    fixtureManifest: fixtures ? readJson(fixtures) : null,
    provenance: provenance ? readJson(provenance) : null,
    reviewIndex: reviews ? readJson(reviews) : null,
    controlManifest: controls ? readJson(controls) : null,
    reviews: evidenceReviews,
    snapshot,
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

function anchorId(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function comparisonCards(comparison) {
  const cards = [];

  for (const item of comparison.comparisons ?? []) {
    const label = STATUS_LABELS[item.status] ?? item.status;
    const confirmed = item.status === "confirmed-false-positive" || item.status === "confirmed-false-negative";
    const requirement = item.expectation.requirement;
    cards.push(`<article class="reference-comparison" id="${esc(anchorId(item.id))}" data-engine="${esc(item.observation.engine?.name)}" data-control="${esc(item.expectation.controlId ?? "")}" data-act-rule="${esc(requirement.actRuleIds.join(" "))}" data-wcag="${esc(requirement.wcagCriteria.join(" "))}" data-review="${esc(item.reviewStatus)}" data-status="${esc(item.status)}" data-fixture="${esc(item.expectation.id)}" data-resolution="${esc(item.reviewedConclusion ?? "not-recorded")}">
      <h3>${esc(item.expectation.title)} <span class="evidence-state ${confirmed ? "confirmed" : "unconfirmed"}">${esc(label)}</span></h3>
      <dl>
        <div><dt>Reference expectation</dt><dd>${esc(item.expectation.expected)} (${esc(item.expectation.reviewStatus)})</dd></div>
        <div><dt>Reference rationale</dt><dd>${esc(item.expectation.rationale ?? "not recorded")}</dd></div>
        <div><dt>Relevant requirement</dt><dd>ACT ${esc(requirement.actRuleIds.join(", ") || "none")}; WCAG ${esc(requirement.wcagCriteria.join(", ") || "none")}</dd></div>
        <div><dt>Engine observation</dt><dd>${esc(item.observation.engine?.label ?? item.observation.engine?.name)} ${esc(item.observation.outcome)}; rule <code>${esc(item.observation.engine?.ruleId ?? "none")}</code></dd></div>
        <div><dt>Original engine message</dt><dd>${esc(item.observation.message ?? "not recorded")}</dd></div>
        <div><dt>Target</dt><dd><a href="${esc(item.observation.url)}">${esc(item.observation.url)}</a><br><code>${esc(item.observation.target?.nativeLocator ?? "no locator")}</code></dd></div>
        <div><dt>Engine and mapping</dt><dd>${esc(item.observation.engine?.version ?? "unknown version")}; mapping ${esc(item.match.mappingStatus)} (${esc(item.match.requirement)})</dd></div>
        <div><dt>Execution</dt><dd>${esc(item.execution?.status ?? "unknown")}; target reached: ${item.execution?.targetReached === true ? "yes" : "no"}; interaction state: ${esc(item.observation.interactionState ?? "not recorded")}</dd></div>
        <div><dt>Fixture revision</dt><dd><code>${esc(item.fixtureRevision)}</code></dd></div>
        <div><dt>Reference revision</dt><dd><code>${esc(item.referenceDigest ?? item.referenceDatasetDigest)}</code></dd></div>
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
    "### Reporting more errors does not mean an accessibility engine is better.",
    "",
    "Accessibility engines differ in scope, rule implementations and reporting philosophies. An engine reporting more errors may identify additional genuine accessibility barriers, but it may also produce incorrect findings or report recommendations that are not WCAG violations.",
    "",
    "False positives consume development resources and can introduce accessibility regressions through unnecessary remediation. Conversely, conservative reporting may reduce incorrect findings while leaving some genuine barriers undetected.",
    "",
    comparison.note,
    "",
    `- Reference expectations: ${comparison.summary.referenceExpectations}`,
    `- Curated controls available: ${comparison.summary.curatedControlsAvailable}`,
    `- Curated controls reached: ${comparison.summary.curatedControlsReached}`,
    `- Curated controls evaluated: ${comparison.summary.curatedControlsEvaluated}`,
    `- Reviewed expectations: ${comparison.summary.reviewedExpectations}`,
    `- Unreviewed expectations: ${comparison.summary.unreviewedExpectations}`,
    `- Matched observations: ${comparison.summary.matchedObservations}`,
    `- Unmatched observations: ${comparison.summary.unmatchedObservations}`,
    `- Unobserved expectations: ${comparison.summary.unobservedExpectations}`,
    `- Explicit passes: ${comparison.summary.explicitPasses}`,
    `- Consistent non-reporting: ${comparison.summary.consistentNonReporting}`,
    `- Suspected false positives: ${comparison.summary.suspectedFalsePositives}`,
    `- Confirmed false positives: ${comparison.summary.notIndependentlyReviewed ? "None established (no independent review)" : comparison.summary.confirmedFalsePositives}`,
    `- Advisories: ${comparison.summary.advisories}`,
    `- Needs-review observations: ${comparison.summary.needsReview}`,
    `- Unsupported cases: ${comparison.summary.unsupportedExecutions}`,
    `- Incomplete execution: ${comparison.summary.incompleteExecution}`,
    ""
  ];

  if (comparison.observationArtifact?.synthetic) {
    lines.push("**Illustrative observations.** This report uses a synthetic observation artifact, not a production scan. It must not be read as observed engine behaviour.");
    lines.push("");
  }
  if (comparison.summary.notIndependentlyReviewed) {
    lines.push("**Not independently reviewed at the observation level.** The number of confirmed false positives and false negatives is therefore unknown. Reference expectation review is reported separately in the control matrix. An absence of confirmed false positives is not evidence that none exist.");
    lines.push("");
  }

  if (comparison.controlMatrix) {
    lines.push(renderControlMatrixMarkdown(comparison.controlMatrix));
    lines.push("");
  }

  for (const item of comparison.comparisons) {
    lines.push(`### ${item.expectation.title} — ${STATUS_LABELS[item.status] ?? item.status}`);
    lines.push("");
    lines.push(`- Expectation: ${item.expectation.expected} (${item.expectation.reviewStatus})`);
    lines.push(`- Rationale: ${item.expectation.rationale ?? "not recorded"}`);
    lines.push(`- Requirement: ACT ${item.expectation.requirement.actRuleIds.join(", ") || "none"}; WCAG ${item.expectation.requirement.wcagCriteria.join(", ") || "none"}`);
    lines.push(`- Engine: ${item.observation.engine?.name} ${item.observation.engine?.version ?? "unknown version"}; rule ${item.observation.engine?.ruleId ?? "none"}`);
    lines.push(`- Target: ${item.observation.url} (${item.observation.target?.nativeLocator ?? "no locator"})`);
    lines.push(`- Mapping: ${item.match.mappingStatus} (${item.match.requirement})`);
    lines.push(`- Execution: ${item.execution?.status ?? "unknown"}; interaction state: ${item.observation.interactionState ?? "not recorded"}`);
    lines.push(`- Fixture revision: ${item.fixtureRevision}`);
    lines.push(`- Reference revision: ${item.referenceDigest ?? item.referenceDatasetDigest}`);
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
  const matrix = comparison.controlMatrix
    ? renderControlMatrixHtml(comparison.controlMatrix)
    : "";
  const snapshot = comparison.reference.snapshot ?? null;
  const snapshotNote = snapshot
    ? `<p><strong>Reference snapshot:</strong> ${esc(snapshot.status ?? "unknown")}${snapshot.retrievedAt ? `, retrieved ${esc(snapshot.retrievedAt)}` : ""}${snapshot.cacheUsed ? " — some documents came from an explicitly supplied cache" : ""}.
      <strong>Control registry:</strong> ${esc(comparison.reference.controlRegistryVersion ?? "not supplied")}.</p>`
    : `<p><strong>Control manifest:</strong> ${esc(comparison.reference.controlManifestStatus)}.</p>`;

  return `<section id="finding-volume-explanation" aria-labelledby="finding-volume-explanation-heading">
      <h2 id="finding-volume-explanation-heading">Reporting more errors does not mean an accessibility engine is better.</h2>
      <p>Accessibility engines differ in scope, rule implementations and reporting philosophies. An engine reporting
      more errors may identify additional genuine accessibility barriers, but it may also produce incorrect findings
      or report recommendations that are not WCAG violations.</p>
      <p>False positives consume development resources and can introduce accessibility regressions through unnecessary
      remediation. Conversely, conservative reporting may reduce incorrect findings while leaving some genuine
      barriers undetected.</p>
      <p>Open Scans investigates these differences using reference expectations, W3C ACT rules, reproducible
      observations and reviewed evidence. <a href="https://mgifford.github.io/open-scans/methodology.html">Read the methodology and its limitations</a>.</p>
    </section>
    <section id="reference-discrepancies" aria-labelledby="reference-discrepancies-heading">
    <h2 id="reference-discrepancies-heading">Potential incorrect findings and applicability discrepancies</h2>
    <p>${esc(comparison.note)}</p>
    <p><strong>Reference data:</strong> defects ${esc(comparison.reference.registryVersion)}; controls ${esc(comparison.reference.controlRegistryVersion ?? comparison.reference.controlManifestStatus)} · <code>${esc(comparison.reference.referenceDigest ?? comparison.reference.datasetDigest)}</code>.</p>
    ${snapshotNote}
    ${comparison.observationArtifact?.synthetic ? `<p class="evidence-note" role="note"><strong>Illustrative observations.</strong> This report uses a synthetic observation artifact, not a production scan. It demonstrates the reporting contract and must not be read as observed engine behaviour.${comparison.observationArtifact.note ? ` ${esc(comparison.observationArtifact.note)}` : ""}</p>` : ""}
    ${comparison.summary.notIndependentlyReviewed ? `<p class="evidence-note" role="note"><strong>Not independently reviewed at the observation level.</strong> The number of confirmed false positives and false negatives is unknown. Reference expectation review is reported separately in the control matrix. An absence of confirmed false positives is not evidence that none exist.</p>` : ""}
    ${matrix}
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
    </section>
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
    .table-scroll { overflow-x:auto; }
    table { border-collapse:collapse; width:100%; }
    caption { text-align:left; font-weight:700; padding:0.5rem 0; }
    th, td { border:1px solid var(--border); padding:0.5rem; text-align:left; vertical-align:top; }
    thead th { background:var(--bg); }
    .control-counts { grid-template-columns:repeat(auto-fit,minmax(11rem,1fr)); }
    .control-cell { display:inline-block; border:1px solid currentColor; border-radius:3px; padding:0.1rem 0.35rem; }
    .control-mixed, .control-requires-investigation { border-style:dashed; }
    .control-confirmed-false-positive { border-left-width:5px; }
    .control-no-execution-evidence, .control-not-executed, .control-unsupported { border-style:dotted; }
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
