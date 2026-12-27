/**
 * Versioned P0 contract for user-preference implementation evidence.
 *
 * This module describes and validates research evidence. It does not inspect a
 * page, run a browser, fetch a resource, call a model or decide compliance.
 * The registry and evidence document are deliberately separate from the
 * existing a11y/* fingerprint profiles.
 *
 * @module user-preference-evidence
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const REGISTRY_URL = new URL("./data/user-preferences.json", import.meta.url);

export const USER_PREFERENCE_REGISTRY_SCHEMA_VERSION = "user-preference-registry/1";
export const USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION = "user-preference-evidence/1";
export const USER_PREFERENCE_OBSERVATION_IDENTITY_VERSION =
  "user-preference-observation-identity/1";

const REQUIRED_PREFERENCE_IDS = Object.freeze([
  "colorScheme",
  "forcedColors",
  "contrast",
  "reducedMotion",
  "reducedTransparency",
  "reducedData",
  "monochrome",
  "typography",
  "zoom",
  "textSpacing",
  "focus",
  "pointer",
  "textCursor",
  "colorFilters",
  "autoplay",
  "language",
  "regionalFormatting",
  "units",
  "readingMode",
  "personalization"
]);

const SIGNAL_KIND_IDS = Object.freeze([
  "implementation",
  "metadata",
  "environment",
  "feature-present",
  "weak-signal",
  "override-candidate",
  "blocker-candidate",
  "native-accommodation",
  "preference-control",
  "site-personalization"
]);

const CONFIDENCE_IDS = Object.freeze(["observed", "candidate"]);
const INSPECTION_OUTCOME_IDS = Object.freeze([
  "observed",
  "not-observed",
  "partial",
  "not-run",
  "unsupported",
  "error",
  "not-applicable"
]);
const MECHANISM_IDS = Object.freeze([
  "css-media",
  "css-declaration",
  "css-source",
  "html-attribute",
  "html-control",
  "script-token",
  "runtime-call",
  "http-request",
  "http-response",
  "browser-environment",
  "platform-setting",
  "manual-observation"
]);
const PROBE_TYPE_IDS = Object.freeze([
  "passive-existing-page",
  "passive-existing-response",
  "behaviour-opt-in",
  "environment-check",
  "manual-platform",
  "not-planned"
]);
const CATEGORY_IDS = Object.freeze([
  "appearance",
  "motion",
  "typography",
  "interaction",
  "language-locale",
  "data",
  "personalization"
]);
const REDACTION_ITEMS = Object.freeze(["userinfo", "query", "fragment"]);
const STANDARD_RELATIONSHIPS = Object.freeze([
  "related-criterion-not-signal-verdict",
  "related-guideline-not-accessibility-requirement"
]);

const REGISTRY_ROOT_KEYS = Object.freeze([
  "schemaVersion",
  "registryVersion",
  "status",
  "date",
  "title",
  "purpose",
  "provenance",
  "normativeContext",
  "vocabulary",
  "preferences"
]);

const EVIDENCE_ROOT_KEYS = Object.freeze([
  "schemaVersion",
  "registryVersion",
  "registryDigest",
  "synthetic",
  "generatedAt",
  "collector",
  "context",
  "inspections",
  "observations",
  "limitations",
  "redaction"
]);

const OBSERVATION_KEYS = Object.freeze([
  "observationId",
  "preferenceId",
  "inspectionId",
  "signalKind",
  "confidence",
  "mechanism",
  "value",
  "source",
  "limitations"
]);

const INSPECTION_KEYS = Object.freeze([
  "inspectionId",
  "preferenceId",
  "scope",
  "outcome",
  "reason",
  "limitations"
]);

const SOURCE_KEYS = Object.freeze([
  "url",
  "framePath",
  "selector",
  "condition",
  "origin",
  "sameOrigin"
]);

export class UserPreferenceEvidenceError extends Error {
  constructor(errors) {
    super(`Invalid user-preference evidence: ${errors.join("; ")}`);
    this.name = "UserPreferenceEvidenceError";
    this.errors = errors;
  }
}

export function loadUserPreferenceRegistry() {
  return JSON.parse(readFileSync(REGISTRY_URL, "utf8"));
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isString(value, { nonEmpty = false } = {}) {
  return typeof value === "string" && (!nonEmpty || value.trim().length > 0);
}

function sortKeys(value) {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, sortKeys(value[key])]));
  }
  return value;
}

/**
 * Deterministic JSON used only for input identity and the registry digest.
 * Arrays retain their order because order can be meaningful for source paths.
 */
export function canonicalJson(value) {
  return JSON.stringify(sortKeys(value));
}

export function sha256Hex(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function computeUserPreferenceRegistryDigest(registry) {
  return sha256Hex(canonicalJson(registry));
}

function checkKeys(value, allowed, where, errors) {
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) errors.push(`${where}: unexpected property '${key}'`);
  }
}

function requireString(value, where, errors, { nonEmpty = true } = {}) {
  if (!isString(value, { nonEmpty })) errors.push(`${where}: must be a string${nonEmpty ? " (not empty)" : ""}`);
}

function requireStringArray(value, where, errors, { minItems = 0 } = {}) {
  if (!Array.isArray(value)) {
    errors.push(`${where}: must be an array`);
    return;
  }
  if (value.length < minItems) errors.push(`${where}: must contain at least ${minItems} item(s)`);
  value.forEach((entry, index) => requireString(entry, `${where}[${index}]`, errors));
}

function validateIdDefinitions(value, expectedIds, where, errors) {
  if (!Array.isArray(value) || value.length === 0) {
    errors.push(`${where}: must be a non-empty array`);
    return new Set();
  }
  const ids = new Set();
  for (const [index, entry] of value.entries()) {
    const at = `${where}[${index}]`;
    if (!isObject(entry)) {
      errors.push(`${at}: must be an object`);
      continue;
    }
    checkKeys(entry, ["id", "description"], at, errors);
    requireString(entry.id, `${at}.id`, errors);
    requireString(entry.description, `${at}.description`, errors);
    if (entry.id) {
      if (!/^[a-z][a-z-]*$/.test(entry.id)) errors.push(`${at}.id: invalid lowercase id`);
      if (ids.has(entry.id)) errors.push(`${where}: duplicate id '${entry.id}'`);
      ids.add(entry.id);
    }
  }
  for (const id of expectedIds) {
    if (!ids.has(id)) errors.push(`${where}: missing required id '${id}'`);
  }
  for (const id of ids) {
    if (!expectedIds.includes(id)) errors.push(`${where}: unexpected id '${id}' in schema version 1`);
  }
  return ids;
}

/**
 * Validate the registry structure and its stable vocabularies.
 *
 * @param {unknown} registry
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validateUserPreferenceRegistry(registry) {
  const errors = [];
  if (!isObject(registry)) return { ok: false, errors: ["registry: must be an object"] };
  checkKeys(registry, REGISTRY_ROOT_KEYS, "registry", errors);

  if (registry.schemaVersion !== USER_PREFERENCE_REGISTRY_SCHEMA_VERSION) {
    errors.push(`registry.schemaVersion: expected ${USER_PREFERENCE_REGISTRY_SCHEMA_VERSION}`);
  }
  if (registry.registryVersion !== "user-preferences/1") {
    errors.push("registry.registryVersion: expected user-preferences/1");
  }
  if (registry.status !== "proposed-p0-contract") {
    errors.push("registry.status: expected proposed-p0-contract");
  }
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(String(registry.date ?? ""))) {
    errors.push("registry.date: expected YYYY-MM-DD");
  }
  requireString(registry.title, "registry.title", errors);
  requireString(registry.purpose, "registry.purpose", errors);

  const provenance = registry.provenance;
  if (!isObject(provenance)) {
    errors.push("registry.provenance: must be an object");
  } else {
    checkKeys(provenance, ["basis", "prototypeArchive"], "registry.provenance", errors);
    requireStringArray(provenance.basis, "registry.provenance.basis", errors, { minItems: 1 });
    const archive = provenance.prototypeArchive;
    if (!isObject(archive)) {
      errors.push("registry.provenance.prototypeArchive: must be an object");
    } else {
      checkKeys(
        archive,
        ["url", "sha256", "codeReused", "licenseStatus"],
        "registry.provenance.prototypeArchive",
        errors
      );
      if (!/^https:\/\//.test(String(archive.url ?? ""))) {
        errors.push("registry.provenance.prototypeArchive.url: expected an https URL");
      }
      if (!/^[a-f0-9]{64}$/.test(String(archive.sha256 ?? ""))) {
        errors.push("registry.provenance.prototypeArchive.sha256: expected lowercase sha-256");
      }
      if (typeof archive.codeReused !== "boolean") {
        errors.push("registry.provenance.prototypeArchive.codeReused: must be boolean");
      }
      requireString(archive.licenseStatus, "registry.provenance.prototypeArchive.licenseStatus", errors);
    }
  }

  const normative = registry.normativeContext;
  if (!isObject(normative)) {
    errors.push("registry.normativeContext: must be an object");
  } else {
    checkKeys(
      normative,
      ["document", "version", "clause", "assessmentProcedure", "scope", "url", "quotation", "interpretation"],
      "registry.normativeContext",
      errors
    );
    if (normative.document !== "EN 301 549") errors.push("registry.normativeContext.document: expected EN 301 549");
    if (normative.clause !== "9.7") errors.push("registry.normativeContext.clause: expected 9.7");
    if (normative.assessmentProcedure !== "C.9.7") errors.push("registry.normativeContext.assessmentProcedure: expected C.9.7");
    if (normative.scope !== "web pages") errors.push("registry.normativeContext.scope: expected web pages");
    requireString(normative.version, "registry.normativeContext.version", errors);
    requireString(normative.url, "registry.normativeContext.url", errors);
    requireString(normative.quotation, "registry.normativeContext.quotation", errors);
    requireStringArray(normative.interpretation, "registry.normativeContext.interpretation", errors, { minItems: 1 });
  }

  const vocabulary = registry.vocabulary;
  if (!isObject(vocabulary)) {
    errors.push("registry.vocabulary: must be an object");
  } else {
    checkKeys(
      vocabulary,
      ["signalKinds", "confidenceLevels", "inspectionOutcomes", "mechanisms", "probeTypes", "categories"],
      "registry.vocabulary",
      errors
    );
    validateIdDefinitions(vocabulary.signalKinds, SIGNAL_KIND_IDS, "registry.vocabulary.signalKinds", errors);
    validateIdDefinitions(vocabulary.confidenceLevels, CONFIDENCE_IDS, "registry.vocabulary.confidenceLevels", errors);
    validateIdDefinitions(
      vocabulary.inspectionOutcomes,
      INSPECTION_OUTCOME_IDS,
      "registry.vocabulary.inspectionOutcomes",
      errors
    );
    validateIdDefinitions(vocabulary.mechanisms, MECHANISM_IDS, "registry.vocabulary.mechanisms", errors);
    validateIdDefinitions(vocabulary.probeTypes, PROBE_TYPE_IDS, "registry.vocabulary.probeTypes", errors);
    requireStringArray(vocabulary.categories, "registry.vocabulary.categories", errors, { minItems: 1 });
    if (Array.isArray(vocabulary.categories)) {
      const actual = [...new Set(vocabulary.categories)].sort();
      const expected = [...CATEGORY_IDS].sort();
      if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        errors.push("registry.vocabulary.categories: must match the version 1 category vocabulary");
      }
    }
  }

  if (!Array.isArray(registry.preferences)) {
    errors.push("registry.preferences: must be an array");
    return { ok: errors.length === 0, errors };
  }
  if (registry.preferences.length !== REQUIRED_PREFERENCE_IDS.length) {
    errors.push(`registry.preferences: expected ${REQUIRED_PREFERENCE_IDS.length} rows`);
  }

  const ids = new Set();
  const controlIds = new Set();
  for (const [index, preference] of registry.preferences.entries()) {
    const at = `registry.preferences[${index}]${preference?.id ? ` (${preference.id})` : ""}`;
    if (!isObject(preference)) {
      errors.push(`${at}: must be an object`);
      continue;
    }
    checkKeys(
      preference,
      [
        "id",
        "label",
        "category",
        "description",
        "probeTypes",
        "signalSources",
        "mediaFeatures",
        "candidateTokens",
        "platformApplicability",
        "supportLimitations",
        "controls",
        "reviewRequired",
        "standards"
      ],
      at,
      errors
    );
    requireString(preference.id, `${at}.id`, errors);
    if (preference.id) {
      if (!/^[a-z][A-Za-z0-9]*$/.test(preference.id)) errors.push(`${at}.id: invalid preference id`);
      if (ids.has(preference.id)) errors.push(`${at}.id: duplicate preference id`);
      ids.add(preference.id);
    }
    requireString(preference.label, `${at}.label`, errors);
    if (!CATEGORY_IDS.includes(preference.category)) errors.push(`${at}.category: unknown category`);
    requireString(preference.description, `${at}.description`, errors);

    for (const field of ["probeTypes", "signalSources", "supportLimitations", "candidateTokens"]) {
      requireStringArray(preference[field], `${at}.${field}`, errors, { minItems: 1 });
    }
    if (Array.isArray(preference.probeTypes)) {
      for (const value of preference.probeTypes) {
        if (!PROBE_TYPE_IDS.includes(value)) errors.push(`${at}.probeTypes: unknown value '${value}'`);
      }
    }
    if (Array.isArray(preference.signalSources)) {
      for (const value of preference.signalSources) {
        if (!MECHANISM_IDS.includes(value)) errors.push(`${at}.signalSources: unknown value '${value}'`);
      }
    }
    if (!Array.isArray(preference.mediaFeatures)) {
      errors.push(`${at}.mediaFeatures: must be an array`);
    } else {
      for (const [featureIndex, feature] of preference.mediaFeatures.entries()) {
        const featureAt = `${at}.mediaFeatures[${featureIndex}]`;
        if (!isObject(feature)) {
          errors.push(`${featureAt}: must be an object`);
          continue;
        }
        checkKeys(feature, ["name", "values"], featureAt, errors);
        requireString(feature.name, `${featureAt}.name`, errors);
        if (feature.name && !/^[a-z][a-z-]*$/.test(feature.name)) errors.push(`${featureAt}.name: invalid feature name`);
        requireStringArray(feature.values, `${featureAt}.values`, errors, { minItems: 1 });
      }
    }
    requireString(preference.platformApplicability, `${at}.platformApplicability`, errors);
    if (typeof preference.reviewRequired !== "boolean") errors.push(`${at}.reviewRequired: must be boolean`);

    if (!isObject(preference.controls)) {
      errors.push(`${at}.controls: must be an object`);
    } else {
      checkKeys(preference.controls, ["positive", "negative"], `${at}.controls`, errors);
      for (const kind of ["positive", "negative"]) {
        const list = preference.controls[kind];
        if (!Array.isArray(list) || list.length === 0) {
          errors.push(`${at}.controls.${kind}: must be a non-empty array`);
          continue;
        }
        for (const [controlIndex, control] of list.entries()) {
          const controlAt = `${at}.controls.${kind}[${controlIndex}]`;
          if (!isObject(control)) {
            errors.push(`${controlAt}: must be an object`);
            continue;
          }
          checkKeys(control, ["id", "description"], controlAt, errors);
          requireString(control.id, `${controlAt}.id`, errors);
          requireString(control.description, `${controlAt}.description`, errors);
          if (control.id) {
            if (!/^[a-z][a-z0-9-]*$/.test(control.id)) errors.push(`${controlAt}.id: invalid control id`);
            if (controlIds.has(control.id)) errors.push(`${controlAt}.id: duplicate control id '${control.id}'`);
            controlIds.add(control.id);
          }
        }
      }
    }

    if (!Array.isArray(preference.standards)) {
      errors.push(`${at}.standards: must be an array`);
    } else {
      for (const [standardIndex, mapping] of preference.standards.entries()) {
        const mappingAt = `${at}.standards[${standardIndex}]`;
        if (!isObject(mapping)) {
          errors.push(`${mappingAt}: must be an object`);
          continue;
        }
        checkKeys(mapping, ["framework", "version", "reference", "relationship"], mappingAt, errors);
        if (!["WCAG", "WSG"].includes(mapping.framework)) errors.push(`${mappingAt}.framework: expected WCAG or WSG`);
        requireString(mapping.version, `${mappingAt}.version`, errors);
        requireString(mapping.reference, `${mappingAt}.reference`, errors);
        if (!STANDARD_RELATIONSHIPS.includes(mapping.relationship)) {
          errors.push(`${mappingAt}.relationship: unknown relationship`);
        }
        if (mapping.framework === "WCAG" && mapping.relationship !== "related-criterion-not-signal-verdict") {
          errors.push(`${mappingAt}.relationship: WCAG entries must not imply a signal verdict`);
        }
        if (mapping.framework === "WSG" && mapping.relationship !== "related-guideline-not-accessibility-requirement") {
          errors.push(`${mappingAt}.relationship: WSG entries must remain separate guidance`);
        }
      }
    }
  }

  for (const id of REQUIRED_PREFERENCE_IDS) {
    if (!ids.has(id)) errors.push(`registry.preferences: missing required preference '${id}'`);
  }
  for (const id of ids) {
    if (!REQUIRED_PREFERENCE_IDS.includes(id)) errors.push(`registry.preferences: unexpected version 1 preference '${id}'`);
  }

  return { ok: errors.length === 0, errors };
}

export function assertValidUserPreferenceRegistry(registry) {
  const result = validateUserPreferenceRegistry(registry);
  if (!result.ok) throw new UserPreferenceEvidenceError(result.errors);
  return registry;
}

function assertSanitizedHttpUrl(value) {
  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return false;
  }
  return (
    ["http:", "https:"].includes(parsed.protocol) &&
    !parsed.username &&
    !parsed.password &&
    !parsed.search &&
    !parsed.hash
  );
}

/**
 * Remove URL components that can carry tokens or private context.
 * Returns null for values that cannot be read as an http(s) URL.
 *
 * @param {unknown} value
 * @param {{ base?: string | URL | null }} [options]
 * @returns {string | null}
 */
export function sanitizeUserPreferenceEvidenceUrl(value, { base = null } = {}) {
  if (typeof value !== "string" || value.trim() === "") return null;
  let parsed;
  try {
    parsed = base === null ? new URL(value) : new URL(value, base);
  } catch {
    return null;
  }
  if (!["http:", "https:"].includes(parsed.protocol)) return null;
  parsed.username = "";
  parsed.password = "";
  parsed.search = "";
  parsed.hash = "";
  return parsed.href;
}

/**
 * Stable content key for one observation. It is deliberately not a finding or
 * pattern fingerprint and is not included in any a11y/* fingerprint input.
 */
export function computeUserPreferenceObservationId(observation) {
  const source = observation?.source ?? {};
  const identity = {
    identityVersion: USER_PREFERENCE_OBSERVATION_IDENTITY_VERSION,
    preferenceId: observation?.preferenceId ?? null,
    signalKind: observation?.signalKind ?? null,
    confidence: observation?.confidence ?? null,
    mechanism: observation?.mechanism ?? null,
    value: observation?.value ?? null,
    source: {
      url: source.url ?? null,
      framePath: source.framePath ?? [],
      selector: source.selector ?? null,
      condition: source.condition ?? null
    }
  };
  return sha256Hex(canonicalJson(identity));
}

function validateSource(source, where, errors) {
  if (!isObject(source)) {
    errors.push(`${where}: must be an object`);
    return;
  }
  checkKeys(source, SOURCE_KEYS, where, errors);
  if (source.url !== null) {
    if (!isString(source.url, { nonEmpty: true })) {
      errors.push(`${where}.url: must be a non-empty URL string or null`);
    } else if (!assertSanitizedHttpUrl(source.url)) {
      errors.push(`${where}.url: must be an http(s) URL with userinfo, query and fragment removed`);
    }
  }
  if (!Array.isArray(source.framePath) || source.framePath.some((part) => typeof part !== "string")) {
    errors.push(`${where}.framePath: must be an array of strings`);
  }
  for (const field of ["selector", "condition"]) {
    if (source[field] !== null && typeof source[field] !== "string") {
      errors.push(`${where}.${field}: must be a string or null`);
    }
  }
  if (source.origin !== undefined && source.origin !== null) {
    if (!isString(source.origin, { nonEmpty: true })) {
      errors.push(`${where}.origin: must be an origin string or null`);
    } else {
      try {
        if (new URL(source.origin).origin !== source.origin) {
          errors.push(`${where}.origin: must contain only scheme, host and effective port`);
        }
      } catch {
        errors.push(`${where}.origin: must be a valid origin`);
      }
    }
  }
  if (source.sameOrigin !== undefined && source.sameOrigin !== null && typeof source.sameOrigin !== "boolean") {
    errors.push(`${where}.sameOrigin: must be boolean or null`);
  }
}

function validateContext(context, errors) {
  const where = "evidence.context";
  if (!isObject(context)) {
    errors.push(`${where}: must be an object`);
    return;
  }
  checkKeys(
    context,
    [
      "url",
      "browser",
      "browserVersion",
      "viewport",
      "requestedPreferenceProfile",
      "verifiedPreferenceProfile",
      "provenance",
      "pageKey"
    ],
    where,
    errors
  );
  if (!isString(context.url, { nonEmpty: true }) || !assertSanitizedHttpUrl(context.url)) {
    errors.push(`${where}.url: must be an http(s) URL with userinfo, query and fragment removed`);
  }
  requireString(context.browser, `${where}.browser`, errors);
  requireString(context.browserVersion, `${where}.browserVersion`, errors);
  if (
    !isObject(context.viewport) ||
    !Number.isInteger(context.viewport.width) ||
    context.viewport.width <= 0 ||
    !Number.isInteger(context.viewport.height) ||
    context.viewport.height <= 0
  ) {
    errors.push(`${where}.viewport: width and height must be positive integers`);
  }
  for (const field of ["requestedPreferenceProfile", "verifiedPreferenceProfile"]) {
    if (context[field] !== null && typeof context[field] !== "string") {
      errors.push(`${where}.${field}: must be a string or null`);
    }
  }
  requireString(context.provenance, `${where}.provenance`, errors);
  if (context.pageKey !== undefined && !isString(context.pageKey, { nonEmpty: true })) {
    errors.push(`${where}.pageKey: must be a non-empty string when present`);
  }
}

function validateRedaction(redaction, errors) {
  const where = "evidence.redaction";
  if (!isObject(redaction)) {
    errors.push(`${where}: must be an object`);
    return;
  }
  checkKeys(redaction, ["applied", "removed"], where, errors);
  if (typeof redaction.applied !== "boolean") errors.push(`${where}.applied: must be boolean`);
  if (!Array.isArray(redaction.removed)) {
    errors.push(`${where}.removed: must be an array`);
  } else {
    for (const item of redaction.removed) {
      if (!REDACTION_ITEMS.includes(item)) errors.push(`${where}.removed: unknown item '${item}'`);
    }
    if (new Set(redaction.removed).size !== redaction.removed.length) {
      errors.push(`${where}.removed: must not contain duplicates`);
    }
  }
}

/**
 * Validate one page-level evidence document against the version 1 contract.
 * The function reports shape and contradictions; it never emits a pass/fail
 * decision for a registry preference or for EN 301 549 clause 9.7.
 *
 * @param {unknown} evidence
 * @param {{ registry?: object }} [options]
 * @returns {{ ok: boolean, errors: string[] }}
 */
export function validateUserPreferenceEvidence(evidence, { registry = USER_PREFERENCE_REGISTRY } = {}) {
  const errors = [];
  const registryResult = validateUserPreferenceRegistry(registry);
  if (!registryResult.ok) {
    return { ok: false, errors: registryResult.errors.map((error) => `registry: ${error}`) };
  }
  if (!isObject(evidence)) return { ok: false, errors: ["evidence: must be an object"] };
  checkKeys(evidence, EVIDENCE_ROOT_KEYS, "evidence", errors);

  if (evidence.schemaVersion !== USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION) {
    errors.push(`evidence.schemaVersion: expected ${USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION}`);
  }
  if (evidence.registryVersion !== registry.registryVersion) {
    errors.push("evidence.registryVersion: does not match the registry");
  }
  if (!/^[a-f0-9]{64}$/.test(String(evidence.registryDigest ?? ""))) {
    errors.push("evidence.registryDigest: expected a sha-256 digest");
  } else if (evidence.registryDigest !== computeUserPreferenceRegistryDigest(registry)) {
    errors.push("evidence.registryDigest: does not match the registry content");
  }
  if (typeof evidence.synthetic !== "boolean") errors.push("evidence.synthetic: must be boolean");
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(String(evidence.generatedAt ?? ""))) {
    errors.push("evidence.generatedAt: must be an ISO UTC timestamp ending in Z");
  }

  if (!isObject(evidence.collector)) {
    errors.push("evidence.collector: must be an object");
  } else {
    checkKeys(evidence.collector, ["id", "version"], "evidence.collector", errors);
    requireString(evidence.collector.id, "evidence.collector.id", errors);
    requireString(evidence.collector.version, "evidence.collector.version", errors);
  }

  validateContext(evidence.context, errors);
  validateRedaction(evidence.redaction, errors);
  requireStringArray(evidence.limitations, "evidence.limitations", errors);

  const preferenceIds = new Set(registry.preferences.map((preference) => preference.id));
  const inspectionIds = new Set();
  const inspectionPreference = new Map();
  const observationsByInspection = new Map();

  if (!Array.isArray(evidence.inspections) || evidence.inspections.length === 0) {
    errors.push("evidence.inspections: must be a non-empty array");
  } else {
    for (const [index, inspection] of evidence.inspections.entries()) {
      const at = `evidence.inspections[${index}]`;
      if (!isObject(inspection)) {
        errors.push(`${at}: must be an object`);
        continue;
      }
      checkKeys(inspection, INSPECTION_KEYS, at, errors);
      requireString(inspection.inspectionId, `${at}.inspectionId`, errors);
      if (inspection.inspectionId) {
        if (!/^[a-z][a-z0-9._:-]*$/.test(inspection.inspectionId)) {
          errors.push(`${at}.inspectionId: invalid inspection id`);
        }
        if (inspectionIds.has(inspection.inspectionId)) {
          errors.push(`${at}.inspectionId: duplicate inspection id`);
        }
        inspectionIds.add(inspection.inspectionId);
      }
      if (!preferenceIds.has(inspection.preferenceId)) {
        errors.push(`${at}.preferenceId: unknown preference id`);
      }
      if (inspection.inspectionId) inspectionPreference.set(inspection.inspectionId, inspection.preferenceId);
      requireString(inspection.scope, `${at}.scope`, errors);
      if (!INSPECTION_OUTCOME_IDS.includes(inspection.outcome)) {
        errors.push(`${at}.outcome: unknown inspection outcome`);
      }
      if (inspection.reason !== null && typeof inspection.reason !== "string") {
        errors.push(`${at}.reason: must be a string or null`);
      }
      if (["partial", "not-run", "unsupported", "error", "not-applicable"].includes(inspection.outcome)) {
        if (!isString(inspection.reason, { nonEmpty: true })) {
          errors.push(`${at}.reason: required for outcome '${inspection.outcome}'`);
        }
      }
      requireStringArray(inspection.limitations, `${at}.limitations`, errors);
    }
  }

  const observationIds = new Set();
  if (!Array.isArray(evidence.observations)) {
    errors.push("evidence.observations: must be an array");
  } else {
    for (const [index, observation] of evidence.observations.entries()) {
      const at = `evidence.observations[${index}]`;
      if (!isObject(observation)) {
        errors.push(`${at}: must be an object`);
        continue;
      }
      checkKeys(observation, OBSERVATION_KEYS, at, errors);
      if (!/^[a-f0-9]{64}$/.test(String(observation.observationId ?? ""))) {
        errors.push(`${at}.observationId: expected a sha-256 digest`);
      } else {
        if (observationIds.has(observation.observationId)) errors.push(`${at}.observationId: duplicate id`);
        observationIds.add(observation.observationId);
        if (observation.observationId !== computeUserPreferenceObservationId(observation)) {
          errors.push(`${at}.observationId: does not match the observation identity`);
        }
      }
      if (!preferenceIds.has(observation.preferenceId)) errors.push(`${at}.preferenceId: unknown preference id`);
      if (!inspectionIds.has(observation.inspectionId)) {
        errors.push(`${at}.inspectionId: unknown inspection id`);
      } else if (inspectionPreference.get(observation.inspectionId) !== observation.preferenceId) {
        errors.push(`${at}.inspectionId: inspection belongs to a different preference`);
      }
      if (inspectionIds.has(observation.inspectionId)) {
        observationsByInspection.set(
          observation.inspectionId,
          (observationsByInspection.get(observation.inspectionId) ?? 0) + 1
        );
      }
      if (!SIGNAL_KIND_IDS.includes(observation.signalKind)) errors.push(`${at}.signalKind: unknown signal kind`);
      if (!CONFIDENCE_IDS.includes(observation.confidence)) errors.push(`${at}.confidence: unknown confidence`);
      if (!MECHANISM_IDS.includes(observation.mechanism)) errors.push(`${at}.mechanism: unknown mechanism`);
      requireString(observation.value, `${at}.value`, errors);
      if (typeof observation.value === "string" && observation.value.length > 500) {
        errors.push(`${at}.value: must be at most 500 characters`);
      }
      validateSource(observation.source, `${at}.source`, errors);
      requireStringArray(observation.limitations, `${at}.limitations`, errors);
    }
  }

  if (Array.isArray(evidence.inspections)) {
    for (const [index, inspection] of evidence.inspections.entries()) {
      if (!isObject(inspection)) continue;
      const count = observationsByInspection.get(inspection.inspectionId) ?? 0;
      if (inspection.outcome === "observed" && count === 0) {
        errors.push(`evidence.inspections[${index}]: outcome 'observed' requires at least one observation`);
      }
      if (
        ["not-observed", "not-run", "unsupported", "error", "not-applicable"].includes(inspection.outcome) &&
        count > 0
      ) {
        errors.push(
          `evidence.inspections[${index}]: outcome '${inspection.outcome}' cannot have linked observations`
        );
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

/**
 * Return the canonical form of a complete observation. A caller normally uses
 * this after resolving the source and before linking it to an inspection.
 */
export function createUserPreferenceObservation(observation) {
  const result = structuredClone(observation);
  if (typeof result?.source?.url === "string") {
    const clean = sanitizeUserPreferenceEvidenceUrl(result.source.url);
    if (clean) result.source.url = clean;
  }
  result.observationId = computeUserPreferenceObservationId(result);
  return result;
}

/**
 * Clone and normalize an evidence document without mutating the input.
 * Unsafe URL components are removed before validation. The function sorts
 * inspections and observations by stable id so serialization does not depend
 * on collector traversal order.
 *
 * @param {object} evidence
 * @param {{ registry?: object }} [options]
 * @returns {object}
 */
export function normalizeUserPreferenceEvidence(evidence, { registry = USER_PREFERENCE_REGISTRY } = {}) {
  if (!isObject(evidence)) {
    throw new UserPreferenceEvidenceError(["evidence: must be an object"]);
  }
  const normalized = structuredClone(evidence);
  const redaction = isObject(normalized.redaction)
    ? normalized.redaction
    : { applied: false, removed: [] };
  const removed = new Set(Array.isArray(redaction.removed) ? redaction.removed : []);

  const cleanUrl = (value, base = null) => {
    if (typeof value !== "string") return value;
    let parsed;
    try {
      parsed = base === null ? new URL(value) : new URL(value, base);
    } catch {
      return value;
    }
    if (!["http:", "https:"].includes(parsed.protocol)) return value;
    if (parsed.username || parsed.password) {
      removed.add("userinfo");
    }
    if (parsed.search) {
      removed.add("query");
    }
    if (parsed.hash) {
      removed.add("fragment");
    }
    return sanitizeUserPreferenceEvidenceUrl(parsed.href) ?? value;
  };

  if (isObject(normalized.context)) {
    normalized.context.url = cleanUrl(normalized.context.url);
  }
  if (Array.isArray(normalized.observations)) {
    for (const observation of normalized.observations) {
      if (isObject(observation?.source)) {
        observation.source.url = cleanUrl(observation.source.url, normalized.context?.url ?? null);
      }
    }
    normalized.observations.sort((a, b) => String(a?.observationId ?? "").localeCompare(String(b?.observationId ?? "")));
  }
  if (Array.isArray(normalized.inspections)) {
    normalized.inspections.sort((a, b) => String(a?.inspectionId ?? "").localeCompare(String(b?.inspectionId ?? "")));
  }
  normalized.redaction = {
    applied: Boolean(redaction.applied || removed.size > 0),
    removed: [...removed].sort()
  };

  const result = validateUserPreferenceEvidence(normalized, { registry });
  if (!result.ok) throw new UserPreferenceEvidenceError(result.errors);
  return normalized;
}

// Read-only defaults for consumers. Top-level objects are frozen below.
export const USER_PREFERENCE_REGISTRY = JSON.parse(readFileSync(REGISTRY_URL, "utf8"));
export const USER_PREFERENCE_REGISTRY_VERSION = USER_PREFERENCE_REGISTRY.registryVersion;
export const USER_PREFERENCE_REGISTRY_DIGEST = computeUserPreferenceRegistryDigest(USER_PREFERENCE_REGISTRY);
export const USER_PREFERENCE_IDS = Object.freeze(
  USER_PREFERENCE_REGISTRY.preferences.map((preference) => preference.id)
);

function deepFreeze(value) {
  if (!value || typeof value !== "object" || Object.isFrozen(value)) return value;
  for (const nested of Object.values(value)) deepFreeze(nested);
  return Object.freeze(value);
}

deepFreeze(USER_PREFERENCE_REGISTRY);
