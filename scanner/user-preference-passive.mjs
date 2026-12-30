/**
 * P1a/P1b passive user-preference evidence.
 *
 * Reads only material already present in the existing Playwright page visit:
 * accessible main-document CSSOM, inline style attributes, media attributes
 * and selected navigation preference headers.
 * It does not launch a browser, navigate, fetch, emulate a preference, inspect
 * frames or shadow roots, run source text through a language model or decide
 * compliance.
 *
 * @module user-preference-passive
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

import { redactSecrets } from "./redact-secrets.mjs";
import { withTimeout } from "./with-timeout.mjs";
import {
  USER_PREFERENCE_SCRIPT_SOURCE_LIMITS,
  USER_PREFERENCE_STYLE_SOURCE_LIMITS
} from "./user-preference-response-source-capture.mjs";
import {
  PASSIVE_MEDIA_PATTERN_SOURCE,
  PASSIVE_VALUE_TOKEN_PATTERN_SOURCE,
  classifyUserPreferenceControlLabels,
  classifyUserPreferenceHeaders,
  passivePreferencesInQuery,
  passiveSignalsForDeclaration,
  recognizeUserPreferenceCssSource,
  recognizeUserPreferenceScriptSource
} from "./user-preference-recognition.mjs";
export {
  PASSIVE_MEDIA_PATTERN_SOURCE,
  PASSIVE_VALUE_TOKEN_PATTERN_SOURCE,
  passivePreferencesInQuery,
  passiveSignalsForDeclaration,
  passiveSignalForDeclaration
} from "./user-preference-recognition.mjs";
import {
  USER_PREFERENCE_REGISTRY,
  USER_PREFERENCE_REGISTRY_DIGEST,
  USER_PREFERENCE_REGISTRY_VERSION,
  USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION,
  createUserPreferenceObservation,
  normalizeUserPreferenceEvidence,
  sanitizeUserPreferenceEvidenceUrl,
  validateUserPreferenceEvidence
} from "./user-preference-evidence.mjs";

export const USER_PREFERENCE_PASSIVE_COLLECTOR = Object.freeze({
  id: "open-scans-user-preference-passive/1",
  version: "1.12.0"
});
export const USER_PREFERENCE_EVIDENCE_COLLECTION_SCHEMA_VERSION =
  "user-preference-evidence-collection/1";
export const USER_PREFERENCE_PASSIVE_FILE = "user-preference-evidence.json";
export const USER_PREFERENCE_PAGE_EVIDENCE = Symbol.for("open-scans.userPreferenceEvidence.page");
export const USER_PREFERENCE_PAGE_KEY_VERSION = "open-scans-page/1";

/**
 * Stable, opaque page identity derived from the unredacted page URL, including
 * addressing query parameters but not the fragment. The evidence URL remains
 * separately redacted. This is a page/evidence correlation key, not a finding
 * fingerprint or a security boundary.
 */
export function createUserPreferencePageKey(value) {
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    url.username = "";
    url.password = "";
    url.hash = "";
    const digest = createHash("sha256").update(url.href).digest("hex");
    return `${USER_PREFERENCE_PAGE_KEY_VERSION}:${digest}`;
  } catch {
    return null;
  }
}

/**
 * The passive surface. This is not the full registry: it covers the P1b media
 * features plus closely related declarations and outline-review candidates.
 */
export const USER_PREFERENCE_PASSIVE_PREFERENCES = Object.freeze([
  {
    id: "colorScheme",
    inspectionId: "insp-color-scheme-source",
    scope: "main-document CSSOM, style attributes, media attributes, color-scheme meta, navigation preference hints, delivered and inline script source tokens and preference-control labels for colour scheme"
  },
  {
    id: "forcedColors",
    inspectionId: "insp-forced-colors-source",
    scope: "main-document CSSOM, style attributes, media attributes, delivered and inline script source tokens and preference-control labels for forced colours"
  },
  {
    id: "reducedMotion",
    inspectionId: "insp-reduced-motion-source",
    scope: "main-document CSSOM, media attributes, navigation preference hints, delivered and inline script source tokens and preference-control labels for reduced motion"
  },
  {
    id: "reducedTransparency",
    inspectionId: "insp-reduced-transparency-source",
    scope: "main-document CSSOM, media attributes, delivered and inline script source tokens and preference-control labels for reduced transparency"
  },
  {
    id: "reducedData",
    inspectionId: "insp-reduced-data-source",
    scope: "main-document CSSOM, media attributes, Save-Data hint, delivered and inline script source tokens and preference-control labels for reduced data"
  },
  {
    id: "monochrome",
    inspectionId: "insp-monochrome-source",
    scope: "main-document CSSOM, media attributes, delivered and inline script source tokens and preference-control labels for monochrome display"
  },
  {
    id: "contrast",
    inspectionId: "insp-contrast-source",
    scope: "main-document CSSOM, media attributes, delivered and inline script source tokens and preference-control labels for contrast"
  },
  {
    id: "focus",
    inspectionId: "insp-focus-outline-source",
    scope: "main-document outline declarations and preference-control labels that may indicate focus controls"
  }
]);

export const USER_PREFERENCE_PASSIVE_LIMITS = Object.freeze({
  maxStyleSheets: 64,
  maxRules: 4000,
  maxDeclarationsExamined: 20000,
  maxStyleAttributes: 500,
  maxMediaEntries: 500,
  maxDeclarationEntries: 500,
  maxObservationsPerPreference: 60,
  maxSourceStringLength: 500,
  timeBudgetMs: 1500,
  evaluateTimeoutMs: 5000,
  maxControls: 200,
  maxControlLabels: 8,
  maxControlLabelLength: 200,
  maxMetaColorSchemeEntries: 8,
  maxInlineScripts: 32,
  maxInlineScriptCharacters: 60000,
  maxInlineScriptTotalCharacters: 480000,
  ...USER_PREFERENCE_STYLE_SOURCE_LIMITS,
  ...USER_PREFERENCE_SCRIPT_SOURCE_LIMITS
});

const ROOT_LIMITATIONS = Object.freeze([
  "Only the top-level document's accessible CSSOM, inline style attributes, media attributes, color-scheme meta content, visible label text of interactive controls, selected navigation request/response preference hints, bounded response bodies for stylesheets whose CSSOM rules were denied, bounded source text of script responses delivered during navigation and bounded inline JavaScript text already present in the top-level document were inspected. Shadow roots, frames, non-JavaScript script blocks, inline event-handler attributes, other HTTP headers, other source bodies, control behavior, page interactions and real platform settings were not inspected.",
  "A declaration or media query is an implementation or risk signal. It does not establish that the declaration applies, that a user preference is respected, or that the page meets EN 301 549 clause 9.7.",
  "This passive capture used the existing navigation. It made no additional browser launch, navigation, asset request, interaction or preference emulation.",
  "Only colorScheme, forcedColors, contrast, reducedMotion, reducedTransparency, reducedData, monochrome and focus outline candidates were inspected. Other preferences in the registry were not inspected in this slice."
]);

const INSPECTION_OUTCOME_IDS = Object.freeze([
  "observed",
  "not-observed",
  "partial",
  "not-run",
  "unsupported",
  "error",
  "not-applicable"
]);

const COLLECTION_ROOT_KEYS = Object.freeze([
  "schemaVersion",
  "registryVersion",
  "registryDigest",
  "generatedAt",
  "collector",
  "scan",
  "pages",
  "notCollected",
  "summary",
  "limitations"
]);

function clip(value, max = USER_PREFERENCE_PASSIVE_LIMITS.maxSourceStringLength) {
  const text = String(value ?? "");
  return text.length > max ? text.slice(0, max) : text;
}

function safeString(value, max = USER_PREFERENCE_PASSIVE_LIMITS.maxSourceStringLength) {
  return clip(redactSecrets(String(value ?? "")), max);
}

function unique(values) {
  return [...new Set(values)];
}

function sourceForObservation({ url, selector = null, condition = null }, pageUrl) {
  const sourceUrl = url || pageUrl || null;
  let origin = null;
  let pageOrigin = null;
  try {
    if (sourceUrl) origin = new URL(sourceUrl).origin;
  } catch {
    origin = null;
  }
  try {
    if (pageUrl) pageOrigin = new URL(pageUrl).origin;
  } catch {
    pageOrigin = null;
  }
  return {
    url: sourceUrl,
    framePath: [],
    selector: selector === null || selector === undefined ? null : safeString(selector),
    condition: condition === null || condition === undefined ? null : safeString(condition),
    origin,
    sameOrigin: origin !== null && pageOrigin !== null ? origin === pageOrigin : null
  };
}

function cleanObservationUrl(rawUrl, baseUrl, removed) {
  if (typeof rawUrl !== "string" || rawUrl.trim() === "") return null;
  let parsed;
  try {
    parsed = new URL(rawUrl, baseUrl || undefined);
  } catch {
    return null;
  }
  if (!["http:", "https:"].includes(parsed.protocol)) return null;
  if (parsed.username || parsed.password) removed.add("userinfo");
  if (parsed.search) removed.add("query");
  if (parsed.hash) removed.add("fragment");
  return sanitizeUserPreferenceEvidenceUrl(parsed.href);
}

function coverageIssuesFrom(raw) {
  if (!raw || typeof raw !== "object" || !raw.coverage || typeof raw.coverage !== "object") {
    return ["No valid passive capture coverage was returned; absence cannot be concluded."];
  }
  const coverage = raw?.coverage ?? {};
  const issues = [];
  if (!Array.isArray(raw.mediaSignals) || !Array.isArray(raw.declarations)) {
    issues.push("The passive capture did not return the expected media and declaration arrays; absence cannot be concluded.");
  }
  if (Number(coverage.cssomDeniedSheets) > 0) {
    issues.push(`${Number(coverage.cssomDeniedSheets)} stylesheet(s) could not be read through CSSOM; their rules are uninspected.`);
  }
  if (Number(coverage.ruleReadErrors) > 0) {
    issues.push(`${Number(coverage.ruleReadErrors)} CSS rule(s) could not be inspected.`);
  }
  if (Number(coverage.controlReadErrors) > 0) {
    issues.push(`${Number(coverage.controlReadErrors)} control-label candidate source(s) could not be read.`);
  }
  if (Number(coverage.metaReadErrors) > 0) {
    issues.push(`${Number(coverage.metaReadErrors)} color-scheme meta source(s) could not be read.`);
  }
  if (Number(coverage.inlineScriptReadErrors) > 0) {
    issues.push(`${Number(coverage.inlineScriptReadErrors)} inline script source(s) could not be read.`);
  }
  if (Array.isArray(coverage.limitsReached) && coverage.limitsReached.length > 0) {
    issues.push(`Collection caps were reached: ${coverage.limitsReached.join(", ")}. Unvisited material is unknown.`);
  }
  if (coverage.timeBudgetReached === true) {
    issues.push("The passive inspection time budget was reached; remaining CSSOM material was not inspected.");
  }
  return unique(issues);
}

function observationLimitations(preferenceId, signalKind) {
  const limitations = [
    "This is an observation in inspected material only; it does not establish applied behavior, user impact or a standards outcome."
  ];
  if (preferenceId === "forcedColors" && signalKind === "override-candidate") {
    limitations.push("Essentiality and the actual effect on an accessible control have not been reviewed.");
  }
  if (preferenceId === "focus") {
    limitations.push("A keyboard focus interaction test is still required; an outline declaration is not a focus failure by itself.");
  }
  if (signalKind === "implementation") {
    limitations.push("No preference emulation or real-platform verification was performed in this passive capture.");
  }
  return limitations;
}

function inspectionFor(preference, observations, issues, reasonOverride = null) {
  if (reasonOverride) {
    return {
      inspectionId: preference.inspectionId,
      preferenceId: preference.id,
      scope: preference.scope,
      outcome: "error",
      reason: safeString(reasonOverride, 500),
      limitations: ["Passive inspection failed; no page evidence is available from this scope."]
    };
  }
  if (issues.length > 0) {
    return {
      inspectionId: preference.inspectionId,
      preferenceId: preference.id,
      scope: preference.scope,
      outcome: "partial",
      reason: safeString(issues.join(" "), 500),
      limitations: ["Partial coverage is not evidence that a signal is absent."]
    };
  }
  return {
    inspectionId: preference.inspectionId,
    preferenceId: preference.id,
    scope: preference.scope,
    outcome: observations.length > 0 ? "observed" : "not-observed",
    reason: null,
    limitations: []
  };
}

function contextFor(options) {
  const pageKey = options.pageKey || createUserPreferencePageKey(options.pageUrl);
  return {
    url: options.pageUrl,
    browser: options.browser || "unknown",
    browserVersion: options.browserVersion || "unknown",
    viewport: options.viewport || { width: 1280, height: 800 },
    requestedPreferenceProfile: options.requestedPreferenceProfile ?? null,
    verifiedPreferenceProfile: null,
    provenance: options.provenance || "existing-navigation-passive-inspection",
    ...(pageKey ? { pageKey } : {})
  };
}

/**
 * Turn a raw browser capture into a validated page-level evidence document.
 * This function is pure and performs no I/O.
 *
 * @param {object} raw
 * @param {object} options
 * @returns {object}
 */
export function buildUserPreferenceEvidenceArtifact(raw, options = {}) {
  const limits = { ...USER_PREFERENCE_PASSIVE_LIMITS, ...(options.limits ?? {}) };
  const pageUrl = options.pageUrl || raw?.pageUrl || null;
  const issues = coverageIssuesFrom(raw);
  for (const issue of Array.isArray(raw?.styleSourceIssues) ? raw.styleSourceIssues : []) {
    if (typeof issue === "string" && issue) issues.push(safeString(issue, 300));
  }
  for (const issue of Array.isArray(raw?.scriptSourceIssues) ? raw.scriptSourceIssues : []) {
    if (typeof issue === "string" && issue) issues.push(safeString(issue, 300));
  }
  const candidates = [];
  const redactionRemoved = new Set();

  function addScriptSourceDocument(sourceDocument, inline) {
    if (
      !sourceDocument ||
      typeof sourceDocument.text !== "string" ||
      (!inline && typeof sourceDocument.url !== "string")
    ) {
      issues.push(`A captured ${inline ? "inline " : ""}script source document was malformed and was not inspected.`);
      return;
    }
    const recognized = recognizeUserPreferenceScriptSource(sourceDocument.text);
    if (!recognized.ok) {
      issues.push(`A captured ${inline ? "inline " : ""}script source document could not be recognized: ${recognized.errors.join("; ")}`);
      return;
    }
    const sourceKind = inline ? "Inline JavaScript source" : "JavaScript source";
    for (const match of recognized.matches) {
      const preference = USER_PREFERENCE_PASSIVE_PREFERENCES.find((item) => item.id === match.preferenceId);
      if (!preference) continue;
      const excerpt = safeString(
        sourceDocument.text.slice(match.sourceOffset, match.sourceOffset + 120).replace(/\s+/g, " ").trim(),
        120
      );
      const limitations = observationLimitations(match.preferenceId, match.signalKind);
      limitations.push(inline
        ? "This is a static inline JavaScript source token from the top-level document; execution, listener registration and runtime effect were not verified."
        : "This is a static JavaScript source token from a script response delivered by the existing navigation; execution, listener registration and runtime effect were not verified.");
      if (match.token === "matchMedia-listener") {
        limitations.push("This directly chained listener token does not show that the listener was registered, the callback ran or a preference effect occurred.");
      }
      if (String(match.token).startsWith("navigator.preferences.")) {
        limitations.push("The User Preferences API is experimental; this token does not show that it is available or used at runtime, and the scanner did not request an override.");
      }
      if (match.token === "data-theme" || match.token === "dataset.theme") {
        limitations.push("This theme-state attribute token is a candidate site mechanism; it does not show that a user preference caused or controls it, or that presentation changed.");
      }
      if (match.storageKey !== undefined) {
        limitations.push("Storage-key tokens use an English-first key-name heuristic; no stored value, user choice or applied preference was verified, and unrelated storage is not reported.");
      }
      if (match.token === "getAnimations" || match.token === "requestAnimationFrame") {
        limitations.push("Animation API usage is only a weak candidate because this source also contains a reduced-motion query; it does not show that the animation is gated, necessary or problematic.");
      }
      candidates.push(
        createUserPreferenceObservation({
          preferenceId: match.preferenceId,
          inspectionId: preference.inspectionId,
          signalKind: match.signalKind,
          confidence: match.confidence,
          mechanism: "script-token",
          value: safeString(`${sourceKind} at offset ${match.sourceOffset} (${match.token}): ${excerpt}`, limits.maxSourceStringLength),
          source: sourceForObservation(
            {
              url: cleanObservationUrl(inline ? pageUrl : sourceDocument.url, pageUrl, redactionRemoved),
              selector: inline && typeof sourceDocument.selector === "string" ? sourceDocument.selector : null,
              condition: `${sourceKind} at offset ${match.sourceOffset}`
            },
            pageUrl
          ),
          limitations
        })
      );
    }
  }

  for (const entry of Array.isArray(raw?.mediaSignals) ? raw.mediaSignals : []) {
    if (entry?.mechanism !== "css-media" && entry?.mechanism !== "html-attribute") continue;
    for (const preferenceId of passivePreferencesInQuery(entry.text)) {
      const value = safeString(entry.text, limits.maxSourceStringLength);
      const condition = safeString(entry.condition || entry.text, limits.maxSourceStringLength);
      candidates.push(
        createUserPreferenceObservation({
          preferenceId,
          inspectionId: USER_PREFERENCE_PASSIVE_PREFERENCES.find((item) => item.id === preferenceId).inspectionId,
          signalKind: "implementation",
          confidence: "observed",
          mechanism: entry.mechanism,
          value,
          source: sourceForObservation(
            {
              url: cleanObservationUrl(entry.url || pageUrl, pageUrl, redactionRemoved),
              selector: entry.selector ?? null,
              condition
            },
            pageUrl
          ),
          limitations: observationLimitations(preferenceId, "implementation")
        })
      );
    }
  }

  for (const entry of Array.isArray(raw?.declarations) ? raw.declarations : []) {
    for (const classification of passiveSignalsForDeclaration(entry?.property, entry?.value)) {
      const preference = USER_PREFERENCE_PASSIVE_PREFERENCES.find((item) => item.id === classification.preferenceId);
      candidates.push(
        createUserPreferenceObservation({
          preferenceId: classification.preferenceId,
          inspectionId: preference.inspectionId,
          signalKind: classification.signalKind,
          confidence: classification.confidence,
          mechanism: "css-declaration",
          value: safeString(`${entry.property}: ${entry.value}`, limits.maxSourceStringLength),
          source: sourceForObservation(
            {
              url: cleanObservationUrl(entry.url || pageUrl, pageUrl, redactionRemoved),
              selector: entry.selector ?? null,
              condition: entry.condition ?? null
            },
            pageUrl
          ),
          limitations: observationLimitations(classification.preferenceId, classification.signalKind)
        })
      );
    }
  }

  for (const entry of Array.isArray(raw?.metaSignals) ? raw.metaSignals : []) {
    if (!entry || typeof entry.content !== "string") continue;
    for (const classification of passiveSignalsForDeclaration("color-scheme", entry.content)) {
      candidates.push(
        createUserPreferenceObservation({
          preferenceId: classification.preferenceId,
          inspectionId: USER_PREFERENCE_PASSIVE_PREFERENCES.find((item) => item.id === classification.preferenceId).inspectionId,
          signalKind: classification.signalKind,
          confidence: classification.confidence,
          mechanism: "html-attribute",
          value: safeString(`meta color-scheme: ${entry.content}`, limits.maxSourceStringLength),
          source: sourceForObservation(
            {
              url: cleanObservationUrl(entry.url || pageUrl, pageUrl, redactionRemoved),
              selector: entry.selector ?? 'meta[name="color-scheme"]',
              condition: 'meta[name="color-scheme"]'
            },
            pageUrl
          ),
          limitations: observationLimitations(classification.preferenceId, classification.signalKind)
        })
      );
    }
  }

  for (const sourceDocument of Array.isArray(raw?.styleSourceDocuments) ? raw.styleSourceDocuments : []) {
    if (!sourceDocument || typeof sourceDocument.url !== "string" || typeof sourceDocument.text !== "string") {
      issues.push("A captured stylesheet source document was malformed and was not inspected.");
      continue;
    }
    const recognized = recognizeUserPreferenceCssSource(sourceDocument.text);
    if (!recognized.ok) {
      issues.push(`A captured stylesheet source document could not be recognized: ${recognized.errors.join("; ")}`);
      continue;
    }
    for (const match of recognized.matches) {
      const preference = USER_PREFERENCE_PASSIVE_PREFERENCES.find((item) => item.id === match.preferenceId);
      if (!preference) continue;
      const excerpt = safeString(
        sourceDocument.text.slice(match.sourceOffset, match.sourceOffset + 120).replace(/\s+/g, " ").trim(),
        120
      );
      const limitations = observationLimitations(match.preferenceId, match.signalKind);
      limitations.push("This is a static CSS source fallback for a stylesheet whose CSSOM rules were not readable; selectors, cascade and applicability were not validated.");
      candidates.push(
        createUserPreferenceObservation({
          preferenceId: match.preferenceId,
          inspectionId: preference.inspectionId,
          signalKind: match.signalKind,
          confidence: "candidate",
          mechanism: "css-source",
          value: safeString(`CSS source at offset ${match.sourceOffset}: ${excerpt}`, limits.maxSourceStringLength),
          source: sourceForObservation(
            {
              url: cleanObservationUrl(sourceDocument.url, pageUrl, redactionRemoved),
              selector: null,
              condition: `CSS source at offset ${match.sourceOffset}`
            },
            pageUrl
          ),
          limitations
        })
      );
    }
  }

  for (const sourceDocument of Array.isArray(raw?.scriptSourceDocuments) ? raw.scriptSourceDocuments : []) {
    addScriptSourceDocument(sourceDocument, false);
  }
  for (const sourceDocument of Array.isArray(raw?.inlineScripts) ? raw.inlineScripts : []) {
    addScriptSourceDocument(sourceDocument, true);
  }

  const headerClassification = classifyUserPreferenceHeaders({
    requestHeaders: raw?.requestHeaders,
    responseHeaders: raw?.responseHeaders
  });
  if (!headerClassification.ok) {
    issues.push("Navigation preference header input was invalid; those headers were not treated as evidence.");
  }
  for (const match of headerClassification.matches) {
    const preference = USER_PREFERENCE_PASSIVE_PREFERENCES.find((item) => item.id === match.preferenceId);
    if (!preference) continue;
    const isRequest = match.input === "requestHeader";
    const limitations = observationLimitations(match.preferenceId, match.signalKind);
    limitations.push(isRequest
      ? "Request headers describe the capture environment; they are not author implementation evidence."
      : "Negotiation metadata does not establish that a preference-specific response was served or used.");
    candidates.push(
      createUserPreferenceObservation({
        preferenceId: match.preferenceId,
        inspectionId: preference.inspectionId,
        signalKind: match.signalKind,
        confidence: match.confidence,
        mechanism: isRequest ? "http-request" : "http-response",
        value: safeString(isRequest
          ? `request header ${match.header}`
          : `response header ${match.header}: ${match.token}`, limits.maxSourceStringLength),
        source: sourceForObservation(
          {
            url: pageUrl,
            selector: null,
            condition: `${isRequest ? "request" : "response"} header ${match.header}`
          },
          pageUrl
        ),
        limitations
      })
    );
  }

  const rawControls = Array.isArray(raw?.controls) ? raw.controls : [];
  const controlClassification = classifyUserPreferenceControlLabels(rawControls);
  if (!controlClassification.ok) {
    issues.push("Preference-control label input was invalid; those candidates were not treated as evidence.");
  }
  for (const match of controlClassification.matches) {
    const preference = USER_PREFERENCE_PASSIVE_PREFERENCES.find((item) => item.id === match.preferenceId);
    if (!preference) continue;
    const control = rawControls[match.index] ?? {};
    const role = typeof control.role === "string" && control.role.trim() ? `[role="${safeString(control.role, 60)}"]` : "";
    const limitations = observationLimitations(match.preferenceId, match.signalKind);
    limitations.push("Label text is a candidate from visible and associated text; accessible-name computation and actual control behavior were not verified.");
    candidates.push(
      createUserPreferenceObservation({
        preferenceId: match.preferenceId,
        inspectionId: preference.inspectionId,
        signalKind: match.signalKind,
        confidence: match.confidence,
        mechanism: "html-control",
        value: safeString(`${safeString(control.tag || "control", 40)}${role}: ${match.label}`, limits.maxSourceStringLength),
        source: sourceForObservation(
          {
            url: pageUrl,
            selector: typeof control.selector === "string" ? control.selector : null,
            condition: "control label"
          },
          pageUrl
        ),
        limitations
      })
    );
  }

  const byId = new Map();
  for (const candidate of candidates) {
    if (!byId.has(candidate.observationId)) byId.set(candidate.observationId, candidate);
  }
  const deduped = [...byId.values()];
  const observations = [];
  let observationCapHit = false;
  for (const preference of USER_PREFERENCE_PASSIVE_PREFERENCES) {
    const matches = deduped.filter((entry) => entry.preferenceId === preference.id);
    if (matches.length > limits.maxObservationsPerPreference) observationCapHit = true;
    observations.push(...matches.slice(0, limits.maxObservationsPerPreference));
    if (observations.length > limits.maxObservationsPerPreference * USER_PREFERENCE_PASSIVE_PREFERENCES.length) {
      observations.length = limits.maxObservationsPerPreference * USER_PREFERENCE_PASSIVE_PREFERENCES.length;
      observationCapHit = true;
    }
  }
  if (observationCapHit) {
    issues.push(`Per-preference observation cap (${limits.maxObservationsPerPreference}) was reached; further matching observations were omitted.`);
  }

  const inspections = USER_PREFERENCE_PASSIVE_PREFERENCES.map((preference) =>
    inspectionFor(preference, observations.filter((entry) => entry.preferenceId === preference.id), issues)
  );

  const draft = {
    schemaVersion: USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION,
    registryVersion: USER_PREFERENCE_REGISTRY_VERSION,
    registryDigest: USER_PREFERENCE_REGISTRY_DIGEST,
    synthetic: options.synthetic === true,
    generatedAt: options.generatedAt || new Date().toISOString(),
    collector: { id: USER_PREFERENCE_PASSIVE_COLLECTOR.id, version: USER_PREFERENCE_PASSIVE_COLLECTOR.version },
    context: contextFor({ ...options, pageUrl }),
    inspections,
    observations,
    limitations: [...ROOT_LIMITATIONS],
    redaction: {
      applied: redactionRemoved.size > 0,
      removed: [...redactionRemoved].sort()
    }
  };
  return normalizeUserPreferenceEvidence(draft, { registry: USER_PREFERENCE_REGISTRY });
}

/**
 * Produce a valid page evidence document for a failed passive capture. This
 * makes the failure visible without changing the ordinary scan or its report.
 */
export function buildFailedUserPreferenceEvidenceArtifact(error, options = {}) {
  const reason = safeString(error?.message || error || "Passive capture failed", 500);
  const draft = {
    schemaVersion: USER_PREFERENCE_EVIDENCE_SCHEMA_VERSION,
    registryVersion: USER_PREFERENCE_REGISTRY_VERSION,
    registryDigest: USER_PREFERENCE_REGISTRY_DIGEST,
    synthetic: options.synthetic === true,
    generatedAt: options.generatedAt || new Date().toISOString(),
    collector: { id: USER_PREFERENCE_PASSIVE_COLLECTOR.id, version: USER_PREFERENCE_PASSIVE_COLLECTOR.version },
    context: contextFor(options),
    inspections: USER_PREFERENCE_PASSIVE_PREFERENCES.map((preference) =>
      inspectionFor(preference, [], [], reason)
    ),
    observations: [],
    limitations: [
      ...ROOT_LIMITATIONS,
      "The passive capture failed before usable source evidence could be produced. This is not evidence that the page lacks a signal."
    ],
    redaction: { applied: false, removed: [] }
  };
  return normalizeUserPreferenceEvidence(draft, { registry: USER_PREFERENCE_REGISTRY });
}

/**
 * Browser-side traversal. Keep this function self-contained: Playwright
 * serializes it into the page and it must not close over Node imports.
 */
async function evaluatePassiveDocument(page, limits, mediaPatternSource, valuePatternSource) {
  const result = await page.evaluate(
    ({ limits: caps, mediaPatternSource: patternSource, valuePatternSource: tokenPatternSource }) => {
      const out = {
        pageUrl: location.href,
        mediaSignals: [],
        declarations: [],
        metaSignals: [],
        controls: [],
        inlineScripts: [],
        coverage: {
          sheetsListed: 0,
          sheetsRead: 0,
          rulesVisited: 0,
          declarationsExamined: 0,
          styleAttributesSeen: 0,
          cssomDeniedSheets: 0,
          cssomDeniedSheetUrls: [],
          ruleReadErrors: 0,
          controlReadErrors: 0,
          metaReadErrors: 0,
          inlineScriptsSeen: 0,
          inlineScriptsCaptured: 0,
          inlineScriptCharacters: 0,
          inlineScriptReadErrors: 0,
          limitsReached: [],
          timeBudgetReached: false
        }
      };

      const startedAt = performance.now();
      const targetPattern = new RegExp(patternSource, "i");
      const valueTokenPattern = new RegExp(tokenPatternSource, "i");
      const targetProperties = new Set([
        "color-scheme",
        "forced-color-adjust",
        "outline",
        "outline-style",
        "outline-width"
      ]);
      const visitedSheets = new WeakMap();
      const seenMedia = new Set();
      const seenDeclarations = new Set();

      function clip(value, max) {
        const text = String(value == null ? "" : value);
        return text.length > max ? text.slice(0, max) : text;
      }

      function absoluteUrl(value, fallback) {
        try {
          return new URL(value || "", fallback || location.href).href;
        } catch {
          return fallback || location.href;
        }
      }

      function overBudget() {
        if (performance.now() - startedAt <= caps.timeBudgetMs && out.coverage.timeBudgetReached === false) {
          return false;
        }
        out.coverage.timeBudgetReached = true;
        return true;
      }

      function limit(name) {
        if (!out.coverage.limitsReached.includes(name)) out.coverage.limitsReached.push(name);
      }

      function elementPath(element) {
        const parts = [];
        let node = element;
        for (let depth = 0; node && node.nodeType === 1 && depth < 4; depth += 1) {
          let part = node.tagName.toLowerCase();
          if (node.id) {
            part += `#${node.id}`;
          } else if (node.parentElement) {
            const siblings = Array.from(node.parentElement.children).filter(
              (child) => child.tagName === node.tagName
            );
            if (siblings.length > 1) part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
          }
          parts.unshift(part);
          node = node.parentElement;
        }
        return parts.join(" > ");
      }

      function addMedia(text, url, selector, mechanism, condition) {
        if (!text || !targetPattern.test(text)) return;
        const resolvedUrl = absoluteUrl(url, location.href);
        const cleanText = clip(text, caps.maxSourceStringLength);
        const cleanSelector = selector === null || selector === undefined
          ? null
          : clip(selector, caps.maxSourceStringLength);
        const cleanCondition = clip(condition || text, caps.maxSourceStringLength);
        const key = JSON.stringify([cleanText, resolvedUrl, cleanSelector, mechanism, cleanCondition]);
        if (seenMedia.has(key)) return;
        if (out.mediaSignals.length >= caps.maxMediaEntries) {
          limit("maxMediaEntries");
          return;
        }
        seenMedia.add(key);
        out.mediaSignals.push({
          text: cleanText,
          url: resolvedUrl,
          selector: cleanSelector,
          mechanism,
          condition: cleanCondition
        });
      }

      function addDeclarations(style, selector, url, conditions) {
        if (!style) return;
        const condition = clip(conditions.filter(Boolean).join(" and "), caps.maxSourceStringLength);
        for (let index = 0; index < style.length; index += 1) {
          if (overBudget()) return;
          if (out.coverage.declarationsExamined >= caps.maxDeclarationsExamined) {
            limit("maxDeclarationsExamined");
            return;
          }
          out.coverage.declarationsExamined += 1;
          const property = style.item(index);
          const value = style.getPropertyValue(property);
          if (!targetProperties.has(property) && !valueTokenPattern.test(value)) continue;
          const cleanProperty = clip(property, caps.maxSourceStringLength);
          const cleanValue = clip(value, caps.maxSourceStringLength);
          const cleanSelector = clip(selector || "", caps.maxSourceStringLength) || null;
          const cleanUrl = absoluteUrl(url, location.href);
          const key = JSON.stringify([cleanProperty, cleanValue, cleanSelector, cleanUrl, condition]);
          if (seenDeclarations.has(key)) continue;
          if (out.declarations.length >= caps.maxDeclarationEntries) {
            limit("maxDeclarationEntries");
            return;
          }
          seenDeclarations.add(key);
          out.declarations.push({
            property: cleanProperty,
            value: cleanValue,
            selector: cleanSelector,
            url: cleanUrl,
            condition: condition || null
          });
        }
      }

      function readMedia(mediaList) {
        try {
          return mediaList && mediaList.mediaText ? mediaList.mediaText : "";
        } catch {
          return "";
        }
      }

      function visitRule(rule, conditions, sourceUrl) {
        if (!rule || overBudget()) return;
        if (out.coverage.rulesVisited >= caps.maxRules) {
          limit("maxRules");
          return;
        }
        out.coverage.rulesVisited += 1;
        let localConditions = conditions;
        let ownMedia = "";
        try {
          ownMedia = readMedia(rule.media);
        } catch {
          out.coverage.ruleReadErrors += 1;
        }
        if (ownMedia && ownMedia.toLowerCase() !== "all") {
          addMedia(ownMedia, sourceUrl, null, "css-media", [...conditions, ownMedia].join(" and "));
          localConditions = [...conditions, ownMedia];
        }
        try {
          if (rule.selectorText && rule.style) {
            addDeclarations(rule.style, rule.selectorText, sourceUrl, localConditions);
          }
        } catch {
          out.coverage.ruleReadErrors += 1;
        }
        let nestedSheet = null;
        try {
          nestedSheet = rule.styleSheet || null;
        } catch {
          out.coverage.ruleReadErrors += 1;
        }
        if (nestedSheet) visitSheet(nestedSheet, localConditions, sourceUrl);
        let nestedRules = null;
        try {
          nestedRules = rule.cssRules || null;
        } catch {
          out.coverage.ruleReadErrors += 1;
        }
        if (nestedRules) {
          for (const nested of Array.from(nestedRules)) {
            if (overBudget()) break;
            visitRule(nested, localConditions, sourceUrl);
          }
        }
      }

      function visitSheet(sheet, conditions, fallbackUrl) {
        if (!sheet || overBudget()) return;
        let sheetUrl = fallbackUrl;
        try {
          sheetUrl = absoluteUrl(sheet.href, fallbackUrl);
        } catch {
          sheetUrl = fallbackUrl;
        }
        const conditionKey = conditions.join("\u0001");
        let seen = visitedSheets.get(sheet);
        if (!seen) {
          seen = new Set();
          visitedSheets.set(sheet, seen);
        }
        if (seen.has(conditionKey)) return;
        seen.add(conditionKey);

        let sheetMedia = "";
        try {
          sheetMedia = readMedia(sheet.media);
        } catch {
          out.coverage.ruleReadErrors += 1;
        }
        let localConditions = conditions;
        if (sheetMedia && sheetMedia.toLowerCase() !== "all") {
          addMedia(sheetMedia, sheetUrl, null, "css-media", [...conditions, sheetMedia].join(" and "));
          localConditions = [...conditions, sheetMedia];
        }
        let rules;
        try {
          rules = sheet.cssRules;
        } catch {
          out.coverage.cssomDeniedSheets += 1;
          if (/^https?:/i.test(sheetUrl)) out.coverage.cssomDeniedSheetUrls.push(sheetUrl);
          return;
        }
        out.coverage.sheetsRead += 1;
        for (const rule of Array.from(rules || [])) {
          if (overBudget()) break;
          visitRule(rule, localConditions, sheetUrl);
        }
      }

      try {
        const styleSheets = Array.from(document.styleSheets || []);
        const adopted = Array.from(document.adoptedStyleSheets || []);
        const allSheets = [...styleSheets, ...adopted];
        out.coverage.sheetsListed = allSheets.length;
        for (const sheet of allSheets) {
          if (out.coverage.sheetsRead + out.coverage.cssomDeniedSheets >= caps.maxStyleSheets) {
            limit("maxStyleSheets");
            break;
          }
          if (overBudget()) break;
          visitSheet(sheet, [], location.href);
        }
      } catch {
        out.coverage.ruleReadErrors += 1;
      }

      try {
        const elements = Array.from(document.querySelectorAll("[style], link[media], style[media], source[media]"));
        for (const element of elements) {
          if (overBudget()) break;
          const tag = element.tagName.toLowerCase();
          if (element.hasAttribute("style")) {
            if (out.coverage.styleAttributesSeen >= caps.maxStyleAttributes) {
              limit("maxStyleAttributes");
            } else {
              out.coverage.styleAttributesSeen += 1;
              addDeclarations(element.style, elementPath(element), location.href, ["style attribute"]);
            }
          }
          if (element.hasAttribute("media")) {
            const mediaText = element.getAttribute("media") || "";
            // Link/style stylesheet media is read through sheet.media; the
            // explicit attribute is still useful for elements with no sheet.
            if ((tag === "source" || !element.sheet) && targetPattern.test(mediaText)) {
              addMedia(
                mediaText,
                tag === "link" ? absoluteUrl(element.href, location.href) : location.href,
                elementPath(element),
                "html-attribute",
                mediaText
              );
            }
          }
        }
      } catch {
        out.coverage.ruleReadErrors += 1;
      }

      try {
        const controlSelector = 'button, input, select, option, summary, [role="button"], [role="switch"], [role="checkbox"], [role="radio"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="slider"], [role="tab"], [role="combobox"]';
        const controlElements = Array.from(document.querySelectorAll(controlSelector));
        for (const element of controlElements) {
          if (out.controls.length >= caps.maxControls) {
            limit("maxControls");
            break;
          }
          if (overBudget()) break;
          const labels = [];
          const addLabel = (value) => {
            const text = clip(String(value || "").replace(/\s+/g, " ").trim(), caps.maxControlLabelLength);
            if (!text || labels.includes(text)) return;
            if (labels.length >= caps.maxControlLabels) {
              limit("maxControlLabels");
              return;
            }
            labels.push(text);
          };
          addLabel(element.getAttribute("aria-label"));
          addLabel(element.getAttribute("title"));
          for (const id of (element.getAttribute("aria-labelledby") || "").split(/\s+/).filter(Boolean)) {
            const referenced = document.getElementById(id);
            if (referenced) addLabel(referenced.innerText || referenced.textContent);
          }
          try {
            for (const label of Array.from(element.labels || [])) {
              addLabel(label.innerText || label.textContent);
            }
          } catch {
            // Labels are an optional candidate source.
          }
          const tag = element.tagName.toLowerCase();
          if (!["input", "select"].includes(tag)) addLabel(element.innerText || element.textContent);
          if (tag === "input") {
            const type = String(element.type || "").toLowerCase();
            if (["button", "submit", "reset"].includes(type)) addLabel(element.value);
            addLabel(element.getAttribute("alt"));
          }
          addLabel(element.getAttribute("placeholder"));
          if (labels.length > 0) {
            out.controls.push({
              tag,
              role: String(element.getAttribute("role") || "").toLowerCase(),
              labels,
              selector: elementPath(element)
            });
          }
        }
      } catch {
        out.coverage.controlReadErrors += 1;
      }

      try {
        const metaElements = Array.from(document.querySelectorAll("meta[name]"))
          .filter((meta) => String(meta.getAttribute("name") || "").toLowerCase() === "color-scheme");
        for (const meta of metaElements) {
          if (out.metaSignals.length >= caps.maxMetaColorSchemeEntries) {
            limit("maxMetaColorSchemeEntries");
            break;
          }
          const content = clip(meta.getAttribute("content") || "", caps.maxSourceStringLength);
          if (!content) continue;
          out.metaSignals.push({
            content,
            url: location.href,
            selector: elementPath(meta)
          });
        }
      } catch {
        out.coverage.metaReadErrors += 1;
      }

      try {
        const javaScriptTypes = new Set([
          "application/ecmascript",
          "application/javascript",
          "application/x-ecmascript",
          "application/x-javascript",
          "text/ecmascript",
          "text/javascript",
          "text/javascript1.0",
          "text/javascript1.1",
          "text/javascript1.2",
          "text/javascript1.3",
          "text/javascript1.4",
          "text/javascript1.5",
          "text/jscript",
          "text/livescript",
          "text/x-ecmascript",
          "text/x-javascript"
        ]);
        const inlineScriptElements = Array.from(document.querySelectorAll("script"));
        for (const script of inlineScriptElements) {
          if (overBudget()) break;
          if (script.hasAttribute("src")) continue;
          const rawType = String(script.getAttribute("type") || "").split(";")[0].trim().toLowerCase();
          if (rawType && rawType !== "module" && !javaScriptTypes.has(rawType)) continue;
          const text = script.textContent || "";
          if (!text.trim()) continue;
          if (out.coverage.inlineScriptsSeen >= caps.maxInlineScripts) {
            limit("maxInlineScripts");
            break;
          }
          out.coverage.inlineScriptsSeen += 1;
          if (text.length > caps.maxInlineScriptCharacters) {
            limit("maxInlineScriptCharacters");
            continue;
          }
          if (out.coverage.inlineScriptCharacters + text.length > caps.maxInlineScriptTotalCharacters) {
            limit("maxInlineScriptTotalCharacters");
            break;
          }
          out.coverage.inlineScriptCharacters += text.length;
          out.coverage.inlineScriptsCaptured += 1;
          out.inlineScripts.push({
            text,
            selector: elementPath(script)
          });
        }
      } catch {
        out.coverage.inlineScriptReadErrors += 1;
      }

      return out;
    },
    { limits, mediaPatternSource, valuePatternSource }
  );
  return result;
}

/**
 * Collect one page's P1a evidence using the existing page. Extra navigation,
 * requests, emulation and script interaction do not occur here.
 */
export async function collectUserPreferenceEvidenceFromPage(page, options = {}) {
  const limits = { ...USER_PREFERENCE_PASSIVE_LIMITS, ...(options.limits ?? {}) };
  const fallbackUrl = options.pageUrl || (() => {
    try {
      return page.url();
    } catch {
      return null;
    }
  })();

  try {
    const evaluated = await withTimeout(
      evaluatePassiveDocument(
        page,
        limits,
        PASSIVE_MEDIA_PATTERN_SOURCE,
        PASSIVE_VALUE_TOKEN_PATTERN_SOURCE
      ),
      limits.evaluateTimeoutMs
    );
    if (evaluated.timedOut) {
      return buildFailedUserPreferenceEvidenceArtifact(
        new Error(`Passive CSSOM inspection timed out after ${limits.evaluateTimeoutMs}ms`),
        { ...options, pageUrl: fallbackUrl }
      );
    }
    const deniedSheetUrls = new Set(evaluated.value?.coverage?.cssomDeniedSheetUrls ?? []);
    const styleSourceDocuments = (Array.isArray(options.styleSourceDocuments)
      ? options.styleSourceDocuments
      : []).filter((document) => deniedSheetUrls.has(document?.url));
    return buildUserPreferenceEvidenceArtifact({
      ...evaluated.value,
      requestHeaders: options.requestHeaders,
      responseHeaders: options.responseHeaders,
      styleSourceDocuments,
      styleSourceIssues: deniedSheetUrls.size > 0 ? options.styleSourceIssues : [],
      scriptSourceDocuments: Array.isArray(options.scriptSourceDocuments) ? options.scriptSourceDocuments : [],
      scriptSourceIssues: options.scriptSourceIssues
    }, {
      ...options,
      pageUrl: evaluated.value?.pageUrl || fallbackUrl
    });
  } catch (error) {
    return buildFailedUserPreferenceEvidenceArtifact(error, { ...options, pageUrl: fallbackUrl });
  }
}

function notCollectedReason(result) {
  const withoutUrls = (value) => safeString(String(value ?? "").replace(/https?:\/\/[^\s)]+/gi, "[url]"), 300);
  if (result?.error) {
    return withoutUrls(`Page scan failed before passive inspection: ${result.error}`);
  }
  if (result?.axe?.error) {
    return withoutUrls(`Page inspection did not complete: ${result.axe.error}`);
  }
  return "Page was reused from a checkpoint, skipped or not opened for passive inspection in this run.";
}

/**
 * Separate page evidence carried on the hidden result symbol from pages for
 * which no passive evidence exists. This keeps the evidence out of report.json
 * and checkpoints while making missing coverage explicit.
 */
export function partitionUserPreferenceEvidenceResults(results = []) {
  const pages = [];
  const notCollected = [];
  for (const result of results) {
    const evidence = result?.axe?.[USER_PREFERENCE_PAGE_EVIDENCE];
    if (evidence) {
      pages.push(evidence);
    } else {
      const pageUrl = result?.finalUrl || result?.submittedUrl || null;
      notCollected.push({
        url: sanitizeUserPreferenceEvidenceUrl(pageUrl),
        pageKey: createUserPreferencePageKey(pageUrl),
        reason: notCollectedReason(result)
      });
    }
  }
  return { pages, notCollected };
}

/**
 * Create the collection envelope for one scan. `pages` are page-level
 * `user-preference-evidence/1` documents; `notCollected` records requested
 * pages that produced no document (for example checkpoint reuse).
 */
export function buildUserPreferenceEvidenceCollection({
  pages = [],
  notCollected = [],
  generatedAt = new Date().toISOString(),
  scan = {},
  limits = USER_PREFERENCE_PASSIVE_LIMITS
} = {}) {
  const normalizedPages = pages.map((pageEvidence) => {
    const result = validateUserPreferenceEvidence(pageEvidence, { registry: USER_PREFERENCE_REGISTRY });
    if (!result.ok) {
      throw new Error(`Invalid page evidence in collection: ${result.errors.join("; ")}`);
    }
    return pageEvidence;
  });

  const inspectionsByOutcome = Object.fromEntries(INSPECTION_OUTCOME_IDS.map((id) => [id, 0]));
  const observationsBySignalKind = Object.fromEntries(
    USER_PREFERENCE_REGISTRY.vocabulary.signalKinds.map((entry) => [entry.id, 0])
  );
  let inspectionCount = 0;
  let observationCount = 0;
  for (const pageEvidence of normalizedPages) {
    for (const inspection of pageEvidence.inspections) {
      inspectionsByOutcome[inspection.outcome] += 1;
      inspectionCount += 1;
    }
    for (const observation of pageEvidence.observations) {
      observationsBySignalKind[observation.signalKind] += 1;
      observationCount += 1;
    }
  }

  const collection = {
    schemaVersion: USER_PREFERENCE_EVIDENCE_COLLECTION_SCHEMA_VERSION,
    registryVersion: USER_PREFERENCE_REGISTRY_VERSION,
    registryDigest: USER_PREFERENCE_REGISTRY_DIGEST,
    generatedAt,
    collector: {
      id: USER_PREFERENCE_PASSIVE_COLLECTOR.id,
      version: USER_PREFERENCE_PASSIVE_COLLECTOR.version,
      limits: { ...limits }
    },
    scan: {
      issueNumber: Number.isInteger(scan.issueNumber) ? scan.issueNumber : null,
      issueUrl: typeof scan.issueUrl === "string"
        ? sanitizeUserPreferenceEvidenceUrl(scan.issueUrl)
        : null,
      scanTitle: typeof scan.scanTitle === "string" ? safeString(scan.scanTitle, 500) : null,
      scannedAt: typeof scan.scannedAt === "string" ? scan.scannedAt : null,
      browser: typeof scan.browser === "string" ? scan.browser : "unknown",
      viewport: scan.viewport && Number.isInteger(scan.viewport.width) && Number.isInteger(scan.viewport.height)
        ? { width: scan.viewport.width, height: scan.viewport.height }
        : { width: 1280, height: 800 },
      colorScheme: typeof scan.colorScheme === "string" ? scan.colorScheme : "unknown"
    },
    pages: normalizedPages,
    notCollected: notCollected.map((entry) => ({
      url: entry?.url ? sanitizeUserPreferenceEvidenceUrl(entry.url) : null,
      ...(entry?.pageKey ? { pageKey: entry.pageKey } : {}),
      reason: safeString(entry?.reason || "No passive evidence was captured in this run.", 300)
    })),
    summary: {
      pagesRequested: normalizedPages.length + notCollected.length,
      pagesWithEvidence: normalizedPages.length,
      pagesNotCollected: notCollected.length,
      inspections: inspectionCount,
      observations: observationCount,
      inspectionsByOutcome,
      observationsBySignalKind
    },
    limitations: [
      "This collection is research evidence about inspected source material. It is not a pass/fail assessment of any page, preference or EN 301 549 clause.",
      "Pages listed in notCollected were reused from a checkpoint, skipped or failed before passive evidence was captured. They are unknown, not negative results.",
      "The collection is generated only when the optional scan flag or environment variable is set. Its page documents are not embedded in report.json or the published HTML; report.json may carry a bounded page-count summary when generated."
    ]
  };
  return collection;
}

/**
 * Validate the collection envelope and its page documents.
 */
export function validateUserPreferenceEvidenceCollection(collection) {
  const errors = [];
  if (!collection || typeof collection !== "object" || Array.isArray(collection)) {
    return { ok: false, errors: ["collection: must be an object"] };
  }
  for (const key of Object.keys(collection)) {
    if (!COLLECTION_ROOT_KEYS.includes(key)) errors.push(`collection: unexpected property '${key}'`);
  }
  for (const key of COLLECTION_ROOT_KEYS) {
    if (!(key in collection)) errors.push(`collection: missing required '${key}'`);
  }
  if (collection.schemaVersion !== USER_PREFERENCE_EVIDENCE_COLLECTION_SCHEMA_VERSION) {
    errors.push(`collection.schemaVersion: expected ${USER_PREFERENCE_EVIDENCE_COLLECTION_SCHEMA_VERSION}`);
  }
  if (collection.registryVersion !== USER_PREFERENCE_REGISTRY_VERSION) errors.push("collection.registryVersion: mismatch");
  if (collection.registryDigest !== USER_PREFERENCE_REGISTRY_DIGEST) errors.push("collection.registryDigest: mismatch");
  if (!Array.isArray(collection.pages)) errors.push("collection.pages: must be an array");
  else {
    for (const [index, page] of collection.pages.entries()) {
      const result = validateUserPreferenceEvidence(page, { registry: USER_PREFERENCE_REGISTRY });
      if (!result.ok) errors.push(`collection.pages[${index}]: ${result.errors.join("; ")}`);
    }
  }
  if (!Array.isArray(collection.notCollected)) errors.push("collection.notCollected: must be an array");
  if (!collection.summary || typeof collection.summary !== "object") errors.push("collection.summary: must be an object");
  if (!Array.isArray(collection.limitations)) errors.push("collection.limitations: must be an array");
  return { ok: errors.length === 0, errors };
}

/**
 * Write the optional collection beside the other report artifacts. The report
 * writer does not call this unless the explicit flag is present.
 */
export function writeUserPreferenceEvidenceCollection(outputDir, collection) {
  const validation = validateUserPreferenceEvidenceCollection(collection);
  if (!validation.ok) throw new Error(validation.errors.join("; "));
  mkdirSync(outputDir, { recursive: true });
  const path = join(outputDir, USER_PREFERENCE_PASSIVE_FILE);
  const bytes = Buffer.byteLength(JSON.stringify(collection, null, 2) + "\n");
  writeFileSync(path, JSON.stringify(collection, null, 2) + "\n", "utf8");
  return { path, bytes };
}
