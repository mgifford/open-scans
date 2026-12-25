/**
 * Optional, deterministic EARL 1.0 JSON-LD export.
 *
 * This module never scans, fetches a page, launches a browser or calls a
 * model. It turns the already-redacted report/observation artifacts plus
 * explicit engine outcome detail into a portable EARL 1.0 graph and a
 * coverage manifest. The existing report formats, finding IDs and
 * observations stay authoritative; this is an additional representation.
 *
 * EARL 1.0 was published as a W3C Working Group Note, not a Recommendation.
 * An assertion here is one engine's explicit result for one subject and one
 * native rule. It is not a claim that the rule proves WCAG conformance.
 *
 * @module earl-export
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { buildDomIndex } from "./dom-index.mjs";
import { classifyLocator, OBSERVATION_SCHEMA_VERSION } from "./observations.mjs";
import { resolveTarget } from "./target-resolution.mjs";
import { getActRule, getMappingEvidence, getMappingsFor, loadActRegistry } from "./act-registry.mjs";

export const EARL_EXPORT_SCHEMA_VERSION = "open-scans-earl/1";
export const EARL_COVERAGE_SCHEMA_VERSION = "open-scans-earl-coverage/1";
export const EARL_EVIDENCE_SCHEMA_VERSION = "open-scans-earl-evidence/1";
export const EARL_CONTEXT_VERSION = "open-scans-earl-context/1";
export const EARL_EXTENSION_NAMESPACE = "https://mgifford.github.io/open-scans/ns/earl#";
export const DEFAULT_MAX_EARL_ASSERTIONS = 10000;

/** Symbol used to carry in-memory explicit engine outcomes without adding
 * them to report.json or the checkpoint. Symbol-keyed fields are not
 * serialized by JSON.stringify or structuredClone. */
export const EARL_EXPLICIT_OUTCOMES = Symbol.for("open-scans.earl.explicitOutcomes");

export const EARL_JSONLD_CONTEXT = Object.freeze(
  JSON.parse(readFileSync(new URL("./data/earl-context.json", import.meta.url), "utf8"))
);

export const EARL_OUTCOME_IRI = Object.freeze({
  failed: "earl:failed",
  passed: "earl:passed",
  cantTell: "earl:cantTell",
  inapplicable: "earl:inapplicable",
  untested: "earl:untested"
});

const ALL_ENGINES = Object.freeze(["axe", "alfa", "equalAccess", "accesslint", "sa11y"]);

/** Request aliases: scan requests use lowercase engine names. */
const ENGINE_BY_ALIAS = new Map([...ALL_ENGINES, "qualweb"].map((engine) => [engine.toLowerCase(), engine]));

/** Native levels that ask for human review. The ordinary report counts these
 * rows with failures, but the engine itself did not report a failure. */
const NATIVE_REVIEW_OUTCOMES = new Set(["potentialviolation", "manual"]);

const ENGINE_LABELS = Object.freeze({
  axe: "axe",
  alfa: "ALFA",
  equalAccess: "Equal Access",
  accesslint: "AccessLint",
  sa11y: "Sa11y",
  qualweb: "QualWeb"
});

/** The actual tool identity used in earl:assertedBy. This is the engine, not
 * Open Scans, because the engine produced the result. */
const ENGINE_TOOL_NAMES = Object.freeze({
  axe: "axe-core",
  alfa: "Siteimprove ALFA",
  equalAccess: "IBM Equal Access Accessibility Checker",
  accesslint: "AccessLint",
  sa11y: "Sa11y",
  qualweb: "QualWeb"
});

export class EarlExportError extends Error {
  constructor(message, code = "invalid-source", details = {}) {
    super(message);
    this.name = "EarlExportError";
    this.code = code;
    this.details = details;
  }
}

function digest(value) {
  return createHash("sha256").update(value).digest("hex");
}

function unique(values) {
  return [...new Set(values.filter((value) => value !== null && value !== undefined && value !== ""))];
}

function pruneNullish(value) {
  if (Array.isArray(value)) return value.map(pruneNullish).filter((item) => item !== null && item !== undefined);
  if (!value || typeof value !== "object") return value;
  const out = {};
  for (const [key, entry] of Object.entries(value)) {
    if (entry === null || entry === undefined) continue;
    out[key] = pruneNullish(entry);
  }
  return out;
}

function normalizeMaxAssertions(value) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return DEFAULT_MAX_EARL_ASSERTIONS;
  return Math.floor(parsed);
}

function contextKey(scanContext) {
  const viewport = scanContext?.viewport
    ? `${scanContext.viewport.width}x${scanContext.viewport.height}`
    : "unknown-viewport";
  return [
    scanContext?.browser || "unknown-browser",
    viewport,
    scanContext?.colorScheme || "unknown-color-scheme"
  ].join("|");
}

function viewportLabel(viewport) {
  if (!viewport || typeof viewport !== "object") return null;
  if (!Number.isFinite(viewport.width) || !Number.isFinite(viewport.height)) return null;
  return `${viewport.width}x${viewport.height}`;
}

function normalizeOutcome(value) {
  const text = String(value ?? "").trim().toLowerCase();
  if (text === "failed" || text === "failure" || text === "reported-failure") return "failed";
  if (text === "passed" || text === "pass") return "passed";
  if (text === "canttell" || text === "cant-tell" || text === "potential") return "cantTell";
  if (text === "inapplicable" || text === "notapplicable") return "inapplicable";
  if (text === "untested" || text === "not-tested") return "untested";
  return null;
}

function observationOutcome(observation) {
  if (!observation || typeof observation !== "object") return null;
  if (observation.outcome === "advisory" || observation.normalizedOutcome === "advisory") return null;
  if (observation.outcome === "failed") {
    return NATIVE_REVIEW_OUTCOMES.has(observation.engine?.originalOutcome) ? "cantTell" : "failed";
  }
  if (observation.outcome === "cantTell") return "cantTell";
  const fallback = normalizeOutcome(observation.outcome ?? observation.normalizedOutcome);
  return fallback === "advisory" ? null : fallback;
}

function testIdFor(engine, ruleId) {
  return `urn:open-scans:test:${engine}:${encodeURIComponent(String(ruleId))}`;
}

function toolIdFor(engine, version) {
  return `urn:open-scans:tool:${engine}:${encodeURIComponent(String(version ?? "unknown"))}`;
}

function exportRunId(issueNumber, scannedAt) {
  return digest(JSON.stringify([issueNumber ?? null, scannedAt ?? null]));
}

function assertionIdFor(runId, sourceKey) {
  return `urn:open-scans:assertion:${digest(JSON.stringify([runId, sourceKey]))}`;
}

function resultIdFor(assertionId) {
  return `${assertionId}:result`;
}

function pointerIdFor(assertionId) {
  return `${assertionId}:pointer`;
}

function engineOrderFor(summary, observations, explicitOutcomes) {
  const requestedRaw = observations?.scan?.enginesRequested ?? summary?.engines ?? [];
  const requested = [];
  for (const entry of Array.isArray(requestedRaw) ? requestedRaw : [requestedRaw]) {
    if (entry === "all") requested.push(...ALL_ENGINES);
    else if (entry) requested.push(ENGINE_BY_ALIAS.get(String(entry).toLowerCase()) ?? String(entry));
  }
  const seen = new Set();
  const ordered = [];
  for (const engine of [
    ...requested,
    ...Object.keys(observations?.scan?.engineExecution ?? {}),
    ...(observations?.observations ?? []).map((entry) => entry?.engine?.name),
    ...explicitOutcomes.map((entry) => entry?.engine),
    ...(summary?.results ?? []).flatMap((result) =>
      Object.entries(result ?? {})
        .filter(([, value]) => value && typeof value === "object" && value.executed !== false && !value.error)
        .map(([key]) => key)
    )
  ]) {
    if (!engine || seen.has(engine)) continue;
    if (!ALL_ENGINES.includes(engine) && engine !== "qualweb") continue;
    seen.add(engine);
    ordered.push(engine);
  }
  return ordered;
}

function describeMappings(engine, ruleId, observationMapping = null) {
  const registryMappings = getMappingsFor(engine, ruleId);
  const registryVerifiedIds = unique(
    registryMappings.filter((entry) => entry.status === "verified").map((entry) => entry.actRuleId)
  );
  const registryCandidateIds = unique(
    registryMappings.filter((entry) => entry.status === "candidate").map((entry) => entry.actRuleId)
  );
  const observedVerified = Array.isArray(observationMapping?.verifiedActRuleIds)
    ? observationMapping.verifiedActRuleIds
    : [];
  const observedCandidate = Array.isArray(observationMapping?.candidateActRuleIds)
    ? observationMapping.candidateActRuleIds
    : [];
  // Older observations recorded one actRuleIds list without separating verified
  // from candidate ids. Only the registry can say which is which; ids it does
  // not list stay visible as unconfirmed instead of being dropped or promoted.
  const legacyIds = observationMapping?.legacyActRuleIds ?? [];
  const verifiedIds = observationMapping
    ? unique([...observedVerified, ...legacyIds.filter((id) => registryVerifiedIds.includes(id))])
    : registryVerifiedIds;
  const candidateIds = observationMapping
    ? unique([...observedCandidate, ...legacyIds.filter((id) => registryCandidateIds.includes(id))])
        .filter((id) => !verifiedIds.includes(id))
    : registryCandidateIds;
  const unconfirmedIds = unique(legacyIds)
    .filter((id) => !verifiedIds.includes(id) && !candidateIds.includes(id));

  const enrich = (ids, status) => ids.map((actRuleId) => {
    const entries = registryMappings.filter((entry) => entry.actRuleId === actRuleId && entry.status === status);
    const entry = entries[0] ?? null;
    const rule = getActRule(actRuleId);
    return pruneNullish({
      "os:actRuleId": actRuleId,
      "os:actRuleTitle": rule?.title ?? null,
      "os:actRuleUrl": rule?.url ?? null,
      "os:actRuleRevision": rule?.revision ?? null,
      "os:mappingEvidence": status,
      "os:mappingSource": entry?.source ?? null,
      "os:mappingVerifiedAt": entry?.verifiedAt ?? null,
      "os:mappingEngineVersion": entry?.engineVersion ?? null,
      "os:mappingReportedEngineVersion": entry?.reportedEngineVersion ?? null,
      "os:versionAligned": entry?.versionAligned ?? observationMapping?.versionAligned ?? null,
      "os:mappingNotes": entry?.notes ?? null,
      ...(status === "candidate" ? { "os:equivalenceAsserted": false } : {})
    });
  });

  // Derived from the evidence itself, so the status can never claim more than
  // the mapping entries published beside it.
  const status = verifiedIds.length > 0 ? "verified" : candidateIds.length > 0 ? "candidate" : "unmapped";

  return {
    status,
    verified: enrich(verifiedIds, "verified"),
    candidate: enrich(candidateIds, "candidate"),
    unconfirmed: unconfirmedIds
  };
}

function mappingEvidenceFromObservation(observation) {
  const mapping = observation?.mapping;
  if (!mapping || typeof mapping !== "object") return undefined;
  const separated = Array.isArray(mapping.verifiedActRuleIds) || Array.isArray(mapping.candidateActRuleIds);
  const recordedIds = mapping.actRuleIds ?? observation.actRuleIds;
  return {
    legacyActRuleIds: !separated && Array.isArray(recordedIds) ? recordedIds : [],
    verifiedActRuleIds: mapping.verifiedActRuleIds,
    candidateActRuleIds: mapping.candidateActRuleIds,
    versionAligned: mapping.versionAligned
  };
}

/**
 * Collect the explicit non-failure outcomes captured by the engine adapters
 * during this scan process. The adapters attach them with a symbol so the
 * default report and checkpoint JSON are unchanged. It is best-effort:
 * checkpoint-reused results have no in-memory symbol, which the coverage
 * manifest reports as not collected rather than as a pass.
 *
 * @param {object[]} results
 * @param {{engineVersions?: Record<string, string|null>}} [options]
 * @returns {object[]}
 */
export function collectExplicitOutcomes(results = [], { engineVersions = {} } = {}) {
  const outcomes = [];
  for (const [resultIndex, result] of (Array.isArray(results) ? results : []).entries()) {
    const url = result?.finalUrl || result?.submittedUrl || "(unknown-url)";
    const scanContext = result?.scanContext ?? {};
    const domIndex = buildDomIndex(result?.axe?.renderedHtml ?? result?.documentHtml ?? null, { url });

    for (const [engineIndex, engine] of ["axe", "alfa", "equalAccess", "accesslint", "sa11y"].entries()) {
      const engineResult = result?.[engine];
      if (!engineResult || typeof engineResult !== "object") continue;
      const captured = engineResult[EARL_EXPLICIT_OUTCOMES];
      if (!Array.isArray(captured)) continue;

      for (const [outcomeIndex, entry] of captured.entries()) {
        if (!entry || typeof entry !== "object") continue;
        const outcome = normalizeOutcome(entry.outcome);
        if (!outcome) continue;
        const { nativeLocator, locatorType, nativeLocatorField } = classifyLocator(entry);
        const resolved = resolveTarget(domIndex, { locator: nativeLocator, locatorType });
        const effectiveContext = {
          browser: scanContext.browser ?? null,
          viewport: scanContext.viewport ?? null,
          colorScheme: entry.colorScheme ?? scanContext.colorScheme ?? null
        };
        outcomes.push({
          outcome,
          source: "explicit-engine-outcome",
          url,
          engine,
          engineVersion: engineVersions[engine] ?? engineResult.version ?? null,
          ruleId: String(entry.rule ?? entry.ruleId ?? "unknown-rule"),
          ruleUrl: entry.ruleUrl ?? null,
          message: entry.message ?? null,
          originalMessage: entry.originalMessage ?? entry.message ?? null,
          locator: nativeLocator,
          locatorType,
          locatorField: nativeLocatorField,
          specificLocator: Boolean(nativeLocator) && locatorType !== "html",
          resolution: resolved.resolution ?? "unresolved",
          resolutionMethod: resolved.method ?? "none",
          resolvedTargetId: resolved.resolvedTargetId ?? null,
          resolutionConfidence: resolved.confidence ?? "none",
          targetCandidates: resolved.candidates ?? [],
          ambiguity: resolved.resolution === "resolved" ? null : resolved.note ?? "ambiguous-or-unresolved",
          documentHash: resolved.documentHash ?? null,
          documentSnapshotAvailable: Boolean(domIndex?.available),
          viewport: effectiveContext.viewport,
          browser: effectiveContext.browser,
          colorScheme: effectiveContext.colorScheme,
          contextKey: contextKey(effectiveContext),
          framePath: Array.isArray(entry.framePath) && entry.framePath.length > 1 ? entry.framePath : null,
          interactionState: entry.interactionState ?? result?.scanContext?.interactionState ?? null,
          standardsReferences: Array.isArray(entry.standardsReferences)
            ? entry.standardsReferences
            : Array.isArray(entry.wcagSc) ? entry.wcagSc : [],
          sourceEvidenceRef: `report.json#/results/${resultIndex}/${engine}`,
          measurementSource: `explicit-outcome-capture:${engineIndex}:${outcomeIndex}`
        });
      }
    }
  }
  return outcomes;
}

/**
 * Describe whether the in-memory explicit outcome detail was available for
 * every executed run of each engine. Checkpoint-reused results lose the
 * symbol-keyed capture, so "partial" is a real state, not a success.
 *
 * @param {object[]} results
 * @param {{exportRequested?: boolean}} [options]
 * @returns {Record<string, string>}
 */
export function buildCaptureMapFromResults(results = [], { exportRequested = true } = {}) {
  const map = {};
  for (const engine of ALL_ENGINES) {
    if (engine === "accesslint") {
      map[engine] = "aggregate-only";
      continue;
    }
    if (!exportRequested) {
      map[engine] = "not-collected";
      continue;
    }
    const runs = (Array.isArray(results) ? results : [])
      .map((result) => result?.[engine])
      .filter((value) => value && typeof value === "object");
    const executedRuns = runs.filter((value) => value.executed !== false && !value.error);
    const capturedRuns = executedRuns.filter((value) => Array.isArray(value[EARL_EXPLICIT_OUTCOMES]));
    if (capturedRuns.length === 0) map[engine] = "not-collected";
    else if (capturedRuns.length < executedRuns.length) map[engine] = "partial";
    else map[engine] = "captured";
  }
  return map;
}

function descriptorFromObservation(observation) {
  const outcome = observationOutcome(observation);
  if (!outcome) return null;
  const target = observation.target ?? {};
  return {
    sourceType: "observation",
    sourceKey: `observation:${observation.observationId}`,
    observationId: observation.observationId,
    outcome,
    engine: observation.engine?.name ?? "unknown",
    engineVersion: observation.engine?.version ?? null,
    ruleId: observation.engine?.ruleId ?? "unknown-rule",
    originalRuleId: observation.engine?.originalRuleId ?? null,
    ruleUrl: observation.engine?.documentationUrl ?? null,
    message: observation.message ?? observation.engine?.originalMessage ?? null,
    originalMessage: observation.engine?.originalMessage ?? observation.message ?? null,
    locator: target.nativeLocator ?? null,
    locatorType: target.locatorType ?? "none",
    locatorField: target.nativeLocatorField ?? null,
    specificLocator: target.specificLocator === true,
    resolution: target.resolution ?? "unresolved",
    resolutionMethod: target.resolutionMethod ?? "none",
    resolvedTargetId: target.resolvedTargetId ?? null,
    resolutionConfidence: target.confidence ?? "none",
    targetCandidates: Array.isArray(target.candidates) ? target.candidates : [],
    ambiguity: target.ambiguity ?? null,
    documentHash: observation.document?.hash ?? null,
    documentSnapshotAvailable: observation.document?.available === true,
    browser: observation.testContext?.browser ?? null,
    viewport: observation.testContext?.viewport ?? null,
    colorScheme: observation.testContext?.colorScheme ?? null,
    contextKey: observation.testContext?.contextKey ?? null,
    framePath: target.framePath ?? null,
    interactionState: observation.interactionState ?? null,
    standardsReferences: Array.isArray(observation.engine?.standardsReferences)
      ? observation.engine.standardsReferences
      : Array.isArray(observation.wcagSc) ? observation.wcagSc : [],
    fingerprints: observation.fingerprints ?? null,
    rawEvidenceRef: observation.rawEvidenceRef ?? null,
    sourceEvidenceRef: observation.rawEvidenceRef ?? null,
    observationMapping: mappingEvidenceFromObservation(observation),
    nativeClassification: observation.engine?.nativeClassification ?? null,
    originalOutcome: observation.engine?.originalOutcome ?? null
  };
}

function descriptorFromExplicitOutcome(entry, occurrenceCount) {
  const outcome = normalizeOutcome(entry.outcome);
  if (!outcome) return null;
  const contentKey = JSON.stringify([
    entry.url ?? null,
    entry.engine ?? null,
    entry.engineVersion ?? null,
    entry.ruleId ?? null,
    outcome,
    entry.locator ?? null,
    entry.locatorType ?? null,
    entry.colorScheme ?? null,
    entry.framePath ?? null,
    entry.message ?? null
  ]);
  const explicitOutcomeId = occurrenceCount === 0
    ? digest(contentKey)
    : digest(JSON.stringify([contentKey, occurrenceCount]));
  const viewport = entry.viewport ?? null;
  return {
    sourceType: "explicit-outcome",
    sourceKey: `explicit-outcome:${explicitOutcomeId}`,
    explicitOutcomeId,
    url: entry.url ?? "(unknown-url)",
    outcome,
    engine: entry.engine ?? "unknown",
    engineVersion: entry.engineVersion ?? null,
    ruleId: entry.ruleId ?? entry.rule ?? "unknown-rule",
    originalRuleId: entry.originalRuleId ?? null,
    ruleUrl: entry.ruleUrl ?? null,
    message: entry.message ?? null,
    originalMessage: entry.originalMessage ?? entry.message ?? null,
    locator: entry.locator ?? null,
    locatorType: entry.locatorType ?? "none",
    locatorField: entry.locatorField ?? null,
    specificLocator: entry.specificLocator === true,
    resolution: entry.resolution ?? "unresolved",
    resolutionMethod: entry.resolutionMethod ?? "none",
    resolvedTargetId: entry.resolvedTargetId ?? null,
    resolutionConfidence: entry.resolutionConfidence ?? "none",
    targetCandidates: Array.isArray(entry.targetCandidates) ? entry.targetCandidates : [],
    ambiguity: entry.ambiguity ?? null,
    documentHash: entry.documentHash ?? null,
    documentSnapshotAvailable: entry.documentSnapshotAvailable === true,
    browser: entry.browser ?? null,
    viewport,
    colorScheme: entry.colorScheme ?? null,
    contextKey: entry.contextKey ?? contextKey({ browser: entry.browser, viewport, colorScheme: entry.colorScheme }),
    framePath: entry.framePath ?? null,
    interactionState: entry.interactionState ?? null,
    standardsReferences: Array.isArray(entry.standardsReferences)
      ? entry.standardsReferences
      : Array.isArray(entry.wcagSc) ? entry.wcagSc : [],
    fingerprints: null,
    rawEvidenceRef: null,
    sourceEvidenceRef: entry.sourceEvidenceRef ?? null,
    observationMapping: entry.observationMapping,
    nativeClassification: null,
    originalOutcome: entry.outcome ?? null,
    capturedEvidence: entry
  };
}

function pointerNode(descriptor, assertionId) {
  if (!descriptor.locator) return null;
  if (descriptor.locatorType !== "xpath" && descriptor.locatorType !== "css") return null;
  return pruneNullish({
    "@id": pointerIdFor(assertionId),
    "@type": ["ptr:Pointer", descriptor.locatorType === "xpath" ? "ptr:XPathPointer" : "ptr:CSSSelectorPointer"],
    "ptr:reference": { "@id": descriptor.url },
    "ptr:expression": descriptor.locator,
    "os:locatorType": descriptor.locatorType,
    "os:nativeLocatorField": descriptor.locatorField,
    "os:specificLocator": descriptor.specificLocator,
    "os:resolution": descriptor.resolution,
    "os:resolutionMethod": descriptor.resolutionMethod,
    "os:resolvedTargetId": descriptor.resolvedTargetId,
    "os:resolutionConfidence": descriptor.resolutionConfidence,
    "os:targetCandidates": descriptor.targetCandidates.length > 0 ? descriptor.targetCandidates : undefined,
    "os:ambiguity": descriptor.ambiguity
  });
}

function assertionNode(descriptor, context) {
  const { runId, scanDate, toolId, testId } = context;
  const assertionId = assertionIdFor(runId, descriptor.sourceKey);
  const pointer = pointerNode(descriptor, assertionId);
  const fp = descriptor.fingerprints ?? {};
  const rawEvidenceRef = descriptor.sourceType === "explicit-outcome"
    ? descriptor.evidenceRef ?? null
    : descriptor.rawEvidenceRef;
  const resultNode = pruneNullish({
    "@id": resultIdFor(assertionId),
    "@type": "earl:TestResult",
    "earl:outcome": { "@id": EARL_OUTCOME_IRI[descriptor.outcome] },
    "dct:date": scanDate ? { "@value": scanDate, "@type": "xsd:dateTime" } : undefined,
    "earl:info": descriptor.originalMessage ?? descriptor.message ?? undefined,
    ...(pointer ? { "earl:pointer": pointer } : {})
  });

  const extension = pruneNullish({
    "os:sourceType": descriptor.sourceType,
    "os:observationId": descriptor.observationId,
    "os:explicitOutcomeId": descriptor.explicitOutcomeId,
    "os:rawEvidenceRef": rawEvidenceRef,
    "os:nativeRuleId": descriptor.ruleId,
    "os:originalRuleId": descriptor.originalRuleId && descriptor.originalRuleId !== descriptor.ruleId
      ? descriptor.originalRuleId
      : undefined,
    "os:locatorType": descriptor.locatorType,
    "os:nativeLocatorField": descriptor.locatorField,
    "os:specificLocator": descriptor.specificLocator,
    "os:resolution": descriptor.resolution,
    "os:resolutionMethod": descriptor.resolutionMethod,
    "os:resolvedTargetId": descriptor.resolvedTargetId,
    "os:resolutionConfidence": descriptor.resolutionConfidence,
    "os:targetCandidates": descriptor.targetCandidates.length > 0 ? descriptor.targetCandidates : undefined,
    "os:ambiguity": descriptor.ambiguity,
    "os:documentHash": descriptor.documentHash,
    "os:documentSnapshotAvailable": descriptor.documentSnapshotAvailable,
    "os:browser": descriptor.browser,
    "os:viewport": viewportLabel(descriptor.viewport),
    "os:colorScheme": descriptor.colorScheme,
    "os:contextKey": descriptor.contextKey,
    "os:framePath": descriptor.framePath,
    "os:interactionState": descriptor.interactionState,
    "os:reportedStandardsReferences": descriptor.standardsReferences.length > 0
      ? descriptor.standardsReferences
      : undefined,
    "os:legacyFingerprint": fp?.legacy ?? undefined,
    "os:occurrenceFingerprint": fp?.occurrence?.value ?? undefined,
    "os:occurrenceDisplayId": fp?.occurrence?.displayId ?? undefined,
    "os:patternFingerprint": fp?.pattern?.value ?? undefined,
    "os:patternDisplayId": fp?.pattern?.displayId ?? undefined,
    "os:nativeClassification": descriptor.nativeClassification ?? undefined,
    "os:nativeOutcome": descriptor.originalOutcome ?? undefined,
    "os:severity": descriptor.severity ?? undefined
  });

  return pruneNullish({
    "@id": assertionId,
    "@type": "earl:Assertion",
    "earl:assertedBy": { "@id": toolId },
    "earl:subject": { "@id": descriptor.url },
    "earl:test": { "@id": testId },
    "earl:mode": { "@id": "earl:automatic" },
    "earl:result": resultNode,
    ...extension
  });
}

function toolNode(engine, version) {
  return pruneNullish({
    "@id": toolIdFor(engine, version),
    "@type": ["earl:Software", "earl:Assertor"],
    "dct:title": ENGINE_LABELS[engine] ?? engine,
    "doap:name": ENGINE_TOOL_NAMES[engine] ?? engine,
    ...(version ? { "dct:hasVersion": version } : {}),
    "os:engineId": engine,
    "os:versionKnown": Boolean(version),
    "os:collectedBy": "Open Scans"
  });
}

function testNodeFor(descriptor) {
  const mapping = describeMappings(descriptor.engine, descriptor.ruleId, descriptor.observationMapping);
  return pruneNullish({
    "@id": testIdFor(descriptor.engine, descriptor.ruleId),
    "@type": ["earl:TestCriterion", "earl:TestCase"],
    "dct:title": `${descriptor.engine}: ${descriptor.ruleId}`,
    "os:engineId": descriptor.engine,
    "os:nativeRuleId": descriptor.ruleId,
    ...(descriptor.originalRuleId && descriptor.originalRuleId !== descriptor.ruleId
      ? { "os:originalRuleId": descriptor.originalRuleId }
      : {}),
    ...(descriptor.ruleUrl ? { "os:documentationUrl": descriptor.ruleUrl } : {}),
    ...(descriptor.standardsReferences?.length
      ? { "os:reportedStandardsReferences": descriptor.standardsReferences }
      : {}),
    "os:actMappingStatus": mapping.status,
    ...(mapping.verified.length > 0 ? { "os:verifiedActMappings": mapping.verified } : {}),
    ...(mapping.candidate.length > 0 ? { "os:candidateActMappings": mapping.candidate } : {}),
    ...(mapping.unconfirmed.length > 0 ? { "os:unconfirmedActRuleIds": mapping.unconfirmed } : {})
  });
}

function engineNativeCounts(summary, engine) {
  const counts = { passed: 0, failed: 0, cantTell: 0, inapplicable: 0, warnings: 0 };
  let seen = false;
  for (const result of summary?.results ?? []) {
    const value = result?.[engine]?.counts;
    if (!value || typeof value !== "object") continue;
    seen = true;
    for (const key of Object.keys(counts)) {
      const number = Number(value[key]);
      if (Number.isFinite(number)) counts[key] += number;
    }
  }
  return seen ? counts : null;
}

function countOutcomes(descriptors) {
  const counts = { failed: 0, passed: 0, cantTell: 0, inapplicable: 0, untested: 0 };
  for (const descriptor of descriptors) {
    if (descriptor.outcome in counts) counts[descriptor.outcome] += 1;
  }
  return counts;
}

function countByEngineOutcome(descriptors) {
  const byEngine = {};
  for (const descriptor of descriptors) {
    if (!byEngine[descriptor.engine]) byEngine[descriptor.engine] = {};
    byEngine[descriptor.engine][descriptor.outcome] = (byEngine[descriptor.engine][descriptor.outcome] ?? 0) + 1;
  }
  return byEngine;
}

function sumCounts(counts) {
  return Object.values(counts).reduce((total, count) => total + count, 0);
}

/** Keep only positive numeric counts from a stored omittedByEngineOutcome map. */
function normalizeOmissions(value) {
  const out = {};
  for (const [engine, outcomes] of Object.entries(value ?? {})) {
    for (const [outcome, count] of Object.entries(outcomes ?? {})) {
      if (!(outcome in EARL_OUTCOME_IRI) || !Number.isInteger(count) || count <= 0) continue;
      (out[engine] ??= {})[outcome] = count;
    }
  }
  return out;
}

function mergeEngineOutcomeCounts(left, right) {
  const out = structuredClone(left);
  for (const [engine, outcomes] of Object.entries(right)) {
    out[engine] ??= {};
    for (const [outcome, count] of Object.entries(outcomes)) {
      out[engine][outcome] = (out[engine][outcome] ?? 0) + count;
    }
  }
  return out;
}

function validateObservations(observations) {
  if (!observations || typeof observations !== "object") {
    throw new EarlExportError("An observations artifact is required for EARL export.", "unsupported-source");
  }
  if (observations.schemaVersion !== OBSERVATION_SCHEMA_VERSION) {
    throw new EarlExportError(
      `Unsupported observations schema version: ${observations.schemaVersion ?? "missing"}. Expected ${OBSERVATION_SCHEMA_VERSION}.`,
      "unsupported-source",
      { observationsSchemaVersion: observations.schemaVersion ?? null }
    );
  }
  if (!Array.isArray(observations.observations)) {
    throw new EarlExportError("The observations artifact has no observations array.", "unsupported-source");
  }
}

function normalizeCaptureMap(capture, engines, explicitDescriptors, execution) {
  const map = {};
  for (const engine of engines) {
    const supplied = capture && typeof capture === "object" ? capture[engine] : null;
    let mode = supplied;
    if (!mode) {
      if (engine === "accesslint") mode = "aggregate-only";
      else if (explicitDescriptors.some((entry) => entry.engine === engine)) mode = "captured";
      else mode = "not-collected";
    }
    if (execution?.[engine]?.status === "failed") {
      // The engine was requested but produced no usable result. This is not a
      // reason to call capture "complete", even if an empty array was attached.
      if (mode === "captured" || mode === "partial") mode = "not-collected";
    }
    map[engine] = mode;
  }
  return map;
}

/**
 * Build an EARL 1.0 JSON-LD graph, its coverage manifest and the bounded
 * explicit-outcome evidence sidecar from one immutable scan record.
 *
 * The function is deterministic for the same inputs: it never reads the
 * current time unless generatedAt is supplied, and all IDs are content-derived.
 * It does not mutate its inputs.
 *
 * @param {object} options
 * @param {object} options.summary - redacted report.json
 * @param {object} options.observations - redacted observations.json
 * @param {object[]} [options.explicitOutcomes]
 * @param {Record<string,string>|null} [options.capture]
 * @param {Record<string, Record<string, number>>|null} [options.previouslyOmitted] -
 *   explicit outcomes an earlier capped export already dropped, from the
 *   evidence sidecar's omittedByEngineOutcome
 * @param {string|null} [options.generatedAt]
 * @param {number} [options.maxAssertions]
 * @param {boolean} [options.synthetic]
 * @returns {{earl: object, coverage: object, evidence: object}}
 */
export function buildEarlExport({
  summary,
  observations,
  explicitOutcomes = [],
  capture = null,
  previouslyOmitted = null,
  generatedAt = null,
  maxAssertions = DEFAULT_MAX_EARL_ASSERTIONS,
  synthetic = false
} = {}) {
  validateObservations(observations);
  const report = summary && typeof summary === "object" ? summary : {};
  const scan = observations.scan ?? {};
  const scanDate = scan.scannedAt ?? report.scannedAt ?? null;
  const effectiveGeneratedAt = generatedAt ?? observations.generatedAt ?? scanDate ?? null;
  const issueNumber = observations.issueNumber ?? report.issueNumber ?? null;
  const runId = exportRunId(issueNumber, scanDate);
  const limit = normalizeMaxAssertions(maxAssertions);
  const engineVersions = {
    ...(report.engineVersions ?? {}),
    ...(scan.engineVersions ?? {})
  };

  const observationDescriptors = [];
  const observationById = new Map();
  const advisoryObservations = [];
  for (const observation of observations.observations) {
    if (!observation || typeof observation !== "object") continue;
    observationById.set(observation.observationId, observation);
    const descriptor = descriptorFromObservation(observation);
    if (!descriptor) {
      advisoryObservations.push(observation.observationId ?? null);
      continue;
    }
    descriptor.url = observation.url ?? "(unknown-url)";
    observationDescriptors.push(descriptor);
  }

  const explicitDescriptors = [];
  const explicitOccurrences = new Map();
  const unmappedExplicitOutcomes = [];
  for (const [index, entry] of (Array.isArray(explicitOutcomes) ? explicitOutcomes : []).entries()) {
    if (!entry || typeof entry !== "object") continue;
    const contentForOccurrence = JSON.stringify([
      entry.url ?? null,
      entry.engine ?? null,
      entry.engineVersion ?? null,
      entry.ruleId ?? entry.rule ?? null,
      normalizeOutcome(entry.outcome),
      entry.locator ?? null,
      entry.locatorType ?? null,
      entry.colorScheme ?? null,
      entry.framePath ?? null,
      entry.message ?? null
    ]);
    const occurrence = explicitOccurrences.get(contentForOccurrence) ?? 0;
    explicitOccurrences.set(contentForOccurrence, occurrence + 1);
    const descriptor = descriptorFromExplicitOutcome(entry, occurrence);
    if (!descriptor) {
      unmappedExplicitOutcomes.push({ index, outcome: entry.outcome ?? null });
      continue;
    }
    descriptor.sourceIndex = index;
    explicitDescriptors.push(descriptor);
  }

  const allDescriptors = [...observationDescriptors, ...explicitDescriptors];
  const selectedDescriptors = allDescriptors.slice(0, limit);
  const omittedDescriptors = allDescriptors.slice(limit);
  const earlierOmissions = normalizeOmissions(previouslyOmitted);
  const earlierOmittedCount = Object.values(earlierOmissions)
    .reduce((total, outcomes) => total + sumCounts(outcomes), 0);
  const omittedCount = omittedDescriptors.length + earlierOmittedCount;
  const truncated = omittedCount > 0;

  const selectedObservations = selectedDescriptors.filter((entry) => entry.sourceType === "observation");
  const selectedExplicit = selectedDescriptors.filter((entry) => entry.sourceType === "explicit-outcome");
  const omittedObservations = omittedDescriptors.filter((entry) => entry.sourceType === "observation");
  const omittedExplicit = omittedDescriptors.filter((entry) => entry.sourceType === "explicit-outcome");

  // The evidence sidecar is bounded by the same assertion cap. Only explicit
  // outcomes selected as assertions are written, so every evidence row has
  // exactly one assertion and every assertion has a source record.
  const evidenceOutcomes = [];
  for (const descriptor of selectedExplicit) {
    const evidenceRef = `earl-evidence.json#/outcomes/${evidenceOutcomes.length}`;
    descriptor.evidenceRef = evidenceRef;
    evidenceOutcomes.push(pruneNullish({
      outcomeId: descriptor.explicitOutcomeId,
      evidenceRef,
      outcome: descriptor.outcome,
      url: descriptor.url,
      engine: descriptor.engine,
      engineVersion: descriptor.engineVersion,
      ruleId: descriptor.ruleId,
      ruleUrl: descriptor.ruleUrl,
      message: descriptor.message,
      originalMessage: descriptor.originalMessage,
      locator: descriptor.locator,
      locatorType: descriptor.locatorType,
      locatorField: descriptor.locatorField,
      specificLocator: descriptor.specificLocator,
      resolution: descriptor.resolution,
      resolutionMethod: descriptor.resolutionMethod,
      resolvedTargetId: descriptor.resolvedTargetId,
      resolutionConfidence: descriptor.resolutionConfidence,
      targetCandidates: descriptor.targetCandidates,
      ambiguity: descriptor.ambiguity,
      documentHash: descriptor.documentHash,
      documentSnapshotAvailable: descriptor.documentSnapshotAvailable,
      browser: descriptor.browser,
      viewport: descriptor.viewport,
      colorScheme: descriptor.colorScheme,
      contextKey: descriptor.contextKey,
      framePath: descriptor.framePath,
      interactionState: descriptor.interactionState,
      standardsReferences: descriptor.standardsReferences,
      sourceEvidenceRef: descriptor.sourceEvidenceRef,
      nativeOutcome: descriptor.originalOutcome
    }));
  }

  // Stable, explicit links: one node per engine+rule and one per engine+version.
  const tools = new Map();
  const tests = new Map();
  const assertions = [];
  for (const descriptor of selectedDescriptors) {
    descriptor.url = descriptor.url ?? "(unknown-url)";
    const toolId = toolIdFor(descriptor.engine, descriptor.engineVersion);
    if (!tools.has(toolId)) tools.set(toolId, toolNode(descriptor.engine, descriptor.engineVersion));
    const testId = testIdFor(descriptor.engine, descriptor.ruleId);
    if (!tests.has(testId)) tests.set(testId, testNodeFor(descriptor));
    assertions.push(assertionNode(descriptor, {
      runId,
      scanDate,
      toolId,
      testId
    }));
  }

  const engineOrder = engineOrderFor(report, observations, explicitOutcomes);
  const execution = scan.engineExecution ?? report.engineExecution ?? null;
  const captureMap = normalizeCaptureMap(capture, engineOrder, explicitDescriptors, execution);

  const assertionsByEngine = {};
  const assertionOutcomeByEngine = {};
  for (const descriptor of selectedDescriptors) {
    assertionsByEngine[descriptor.engine] = (assertionsByEngine[descriptor.engine] ?? 0) + 1;
    if (!assertionOutcomeByEngine[descriptor.engine]) assertionOutcomeByEngine[descriptor.engine] = countOutcomes([]);
    assertionOutcomeByEngine[descriptor.engine][descriptor.outcome] += 1;
  }

  const observationOutcomeByEngine = {};
  for (const descriptor of observationDescriptors) {
    if (!observationOutcomeByEngine[descriptor.engine]) observationOutcomeByEngine[descriptor.engine] = countOutcomes([]);
    observationOutcomeByEngine[descriptor.engine][descriptor.outcome] += 1;
  }

  const explicitOutcomeByEngine = {};
  for (const descriptor of explicitDescriptors) {
    if (!explicitOutcomeByEngine[descriptor.engine]) explicitOutcomeByEngine[descriptor.engine] = countOutcomes([]);
    explicitOutcomeByEngine[descriptor.engine][descriptor.outcome] += 1;
  }

  const omittedByEngineOutcome = mergeEngineOutcomeCounts(countByEngineOutcome(omittedDescriptors), earlierOmissions);
  const reviewReclassifiedByEngine = {};
  for (const descriptor of observationDescriptors) {
    if (descriptor.outcome !== "cantTell" || !NATIVE_REVIEW_OUTCOMES.has(descriptor.originalOutcome)) continue;
    reviewReclassifiedByEngine[descriptor.engine] = (reviewReclassifiedByEngine[descriptor.engine] ?? 0) + 1;
  }

  const aggregateOnlyByEngine = {};
  const aggregateOnlyTotal = { passed: 0, failed: 0, cantTell: 0, inapplicable: 0 };
  const perEngine = {};
  const statusReasons = [];
  const executionProblems = [];

  for (const engine of engineOrder) {
    const native = engineNativeCounts(report, engine);
    const asserted = assertionOutcomeByEngine[engine] ?? countOutcomes([]);
    const omitted = omittedByEngineOutcome[engine] ?? {};
    const aggregateOnly = {};
    const differenceReasons = [];
    const reviewReclassified = reviewReclassifiedByEngine[engine] ?? 0;
    if (reviewReclassified > 0) {
      differenceReasons.push(`failed: ${reviewReclassified} result(s) the report counts as failed are native review items (potentialviolation/manual) and are asserted as cantTell`);
    }
    for (const outcome of ["passed", "failed", "cantTell", "inapplicable"]) {
      if (!native) continue;
      const accounted = (asserted[outcome] ?? 0) + (omitted[outcome] ?? 0)
        + (outcome === "failed" ? reviewReclassified : 0);
      const remaining = Math.max(0, (native[outcome] ?? 0) - accounted);
      if (remaining > 0) {
        aggregateOnly[outcome] = remaining;
        aggregateOnlyTotal[outcome] += remaining;
        if (captureMap[engine] === "aggregate-only") {
          differenceReasons.push(`${outcome}: ${remaining} aggregate-only count(s) were not converted to named assertions`);
        } else if (captureMap[engine] === "not-collected") {
          differenceReasons.push(`${outcome}: ${remaining} native count(s) have no named explicit result in the source (not collected or summary-only)`);
        } else {
          differenceReasons.push(`${outcome}: ${remaining} native count(s) are not represented by an explicit source result`);
        }
      }
      if ((native[outcome] ?? 0) < accounted) {
        differenceReasons.push(`${outcome}: assertions exceed the reported aggregate count; treat the aggregate as not comparable`);
      }
    }
    // Capture is only complete when it explains the engine's own totals. An
    // engine can return summary counts for rows it was never asked to list.
    const uncaptured = ["passed", "cantTell", "inapplicable"].filter((outcome) => aggregateOnly[outcome] > 0);
    if (captureMap[engine] === "captured" && uncaptured.length > 0) captureMap[engine] = "partial";
    if (captureMap[engine] === "partial" && uncaptured.length > 0) {
      statusReasons.push(`${engine}: the engine counted results it did not name (${uncaptured.map((outcome) => `${outcome}: ${aggregateOnly[outcome]}`).join(", ")})`);
    }
    const engineExecution = execution?.[engine] ?? null;
    if (engineExecution && ["failed", "partial", "notRun"].includes(engineExecution.status)) {
      executionProblems.push(`${engine}: ${engineExecution.status}`);
    }
    if (captureMap[engine] === "not-collected" && explicitDescriptors.some((entry) => entry.engine === engine)) {
      // Historical export or a checkpoint reuse: failures remain exported but
      // explicit pass/cantTell/inapplicable detail was not retained.
      differenceReasons.push("explicit outcome detail was not collected for this engine; aggregate counts remain unasserted");
    }
    aggregateOnlyByEngine[engine] = aggregateOnly;
    perEngine[engine] = {
      executionStatus: engineExecution?.status ?? "not-recorded",
      execution: engineExecution,
      captureMode: captureMap[engine],
      nativeCounts: native,
      assertedCounts: asserted,
      observationCounts: observationOutcomeByEngine[engine] ?? null,
      explicitOutcomeCounts: explicitOutcomeByEngine[engine] ?? null,
      omittedByAssertionCap: omitted,
      reviewItemsAssertedAsCantTell: reviewReclassified,
      aggregateOnly,
      differenceReasons
    };
  }

  const resultErrors = (report.results ?? []).filter((result) => result?.error).length;
  if (executionProblems.length > 0) statusReasons.push(...executionProblems.map((item) => `engine execution problem: ${item}`));
  if (resultErrors > 0) statusReasons.push(`${resultErrors} result(s) have an error instead of a completed evaluation`);
  if (omittedDescriptors.length > 0) statusReasons.push(`assertion cap (${limit}) omitted ${omittedDescriptors.length} explicit result(s)`);
  if (earlierOmittedCount > 0) statusReasons.push(`an earlier capped export omitted ${earlierOmittedCount} explicit result(s) that are no longer in the stored evidence`);
  for (const [engine, mode] of Object.entries(captureMap)) {
    if (!["axe", "alfa", "equalAccess", "sa11y"].includes(engine)) continue;
    if (mode === "not-collected"
        && !["failed", "notRun"].includes(execution?.[engine]?.status ?? "")) {
      statusReasons.push(`${engine}: explicit pass/cantTell/inapplicable detail was not collected`);
    } else if (mode === "partial") {
      statusReasons.push(`${engine}: explicit pass/cantTell/inapplicable detail was collected for only some results (for example, checkpoint-reused results or levels the engine did not list)`);
    }
  }
  const skippedComparison = Number(report.skippedDueToTimeout ?? 0)
    + Number(report.skippedDueToPageCap ?? 0)
    + Number(report.skippedDueToErrAborted ?? 0)
    + Number(report.rejectedCount ?? 0);
  if (skippedComparison > 0) statusReasons.push(`${skippedComparison} submitted/requested URL(s) were skipped, rejected or capped`);

  let status = "complete";
  if (selectedDescriptors.length === 0) status = "empty";
  if (statusReasons.length > 0 || executionProblems.length > 0 || resultErrors > 0 || truncated) status = "partial";
  if (selectedDescriptors.length === 0 && statusReasons.length === 0 && executionProblems.length === 0) status = "empty";

  const observationsByOutcome = {
    failed: 0,
    cantTell: 0,
    advisory: 0
  };
  for (const observation of observations.observations) {
    if (!observation || typeof observation !== "object") continue;
    if (observation.outcome === "advisory" || observation.normalizedOutcome === "advisory") observationsByOutcome.advisory += 1;
    else if (observation.outcome === "cantTell") observationsByOutcome.cantTell += 1;
    else if (observationOutcome(observation)) observationsByOutcome.failed += 1;
  }

  const targetCounts = { resolved: 0, ambiguous: 0, unresolved: 0, unsupported: 0, unverified: 0 };
  for (const observation of observations.observations) {
    const resolution = observation?.target?.resolution;
    if (resolution && symbol_has(targetCounts, resolution)) targetCounts[resolution] += 1;
  }

  const assertionObservationIds = new Set(
    assertions.map((assertion) => assertion["os:observationId"]).filter(Boolean)
  );
  const assertionExplicitOutcomeIds = new Set(
    assertions.map((assertion) => assertion["os:explicitOutcomeId"]).filter(Boolean)
  );

  const registry = loadActRegistry();
  const documents = {
    pages: observations.documents?.length ?? 0,
    available: (observations.documents ?? []).filter((entry) => entry?.available).length,
    documentHashes: unique((observations.documents ?? []).map((entry) => entry?.documentHash))
  };

  const coverage = {
    schemaVersion: EARL_COVERAGE_SCHEMA_VERSION,
    generatedAt: effectiveGeneratedAt,
    synthetic: synthetic === true,
    exporter: {
      name: "open-scans",
      module: "scanner/earl-export.mjs",
      exportSchemaVersion: EARL_EXPORT_SCHEMA_VERSION,
      evidenceSchemaVersion: EARL_EVIDENCE_SCHEMA_VERSION,
      jsonldContextVersion: EARL_CONTEXT_VERSION,
      extensionNamespace: EARL_EXTENSION_NAMESPACE
    },
    status,
    statusReasons: unique(statusReasons),
    source: {
      reportArtifact: "report.json",
      observationsArtifact: "observations.json",
      evidenceArtifact: "earl-evidence.json",
      coverageArtifact: "earl-coverage.json",
      earlArtifact: "earl.jsonld",
      reportProfile: report.reportProfile ?? null,
      observationsSchemaVersion: observations.schemaVersion,
      reportScannedAt: report.scannedAt ?? scanDate,
      observationsGeneratedAt: observations.generatedAt ?? null,
      issueNumber,
      scanTitle: report.scanTitle ?? observations.scanTitle ?? null,
      actRegistry: {
        schemaVersion: registry.schemaVersion ?? null,
        generatedAt: registry.generatedAt ?? null,
        coverage: registry.coverage ?? null
      }
    },
    scope: {
      scannedAt: scanDate,
      scanContext: report.scanContext ?? scan.scanContext ?? null,
      totalSubmitted: report.totalSubmitted ?? null,
      acceptedCount: report.acceptedCount ?? null,
      scannedCount: report.scannedCount ?? (report.results ?? []).length,
      completedResults: (report.results ?? []).filter((result) => result && !result.error).length,
      failedResults: resultErrors,
      rejectedCount: report.rejectedCount ?? 0,
      interrupted: report.interrupted === true,
      skippedDueToTimeout: report.skippedDueToTimeout ?? 0,
      skippedDueToPageCap: report.skippedDueToPageCap ?? 0,
      skippedDueToErrAborted: report.skippedDueToErrAborted ?? 0,
      scanUrlCap: report.scanUrlCap ?? null,
      submittedUrls: unique((report.results ?? []).map((result) => result?.submittedUrl)),
      finalUrls: unique((report.results ?? []).map((result) => result?.finalUrl || result?.submittedUrl)),
      documents
    },
    engines: {
      requested: engineOrder,
      enginesRequestedRaw: scan.enginesRequested ?? report.engines ?? [],
      versions: engineVersions,
      execution,
      perEngine
    },
    counts: {
      assertions: selectedDescriptors.length,
      assertionsByOutcome: countOutcomes(selectedDescriptors),
      assertionsByEngine: assertionsByEngine,
      sourceObservations: observations.observations.length,
      observationsExported: selectedObservations.length,
      observationsNotExported: observations.observations.length - selectedObservations.length,
      advisoryObservationsNotMapped: advisoryObservations.length,
      explicitOutcomeRecords: explicitDescriptors.length,
      explicitOutcomeAssertions: selectedExplicit.length,
      explicitOutcomeRecordsOmittedByCap: omittedExplicit.length,
      unmappedExplicitOutcomes: unmappedExplicitOutcomes.length,
      aggregateOnlyByEngine,
      aggregateOnlyTotal,
      observationsByOutcome,
      targets: targetCounts
    },
    caps: {
      maxAssertions: limit,
      candidateAssertions: allDescriptors.length + earlierOmittedCount,
      exportedAssertions: selectedDescriptors.length,
      omittedAssertions: omittedCount,
      omittedByEarlierExport: earlierOmittedCount,
      truncated,
      omittedByEngineOutcome
    },
    reconciliation: {
      sourceObservationIdsPresentInAssertions: selectedObservations.every((descriptor) =>
        assertionObservationIds.has(descriptor.observationId)
      ),
      explicitOutcomeIdsPresentInAssertions: selectedExplicit.every((descriptor) =>
        assertionExplicitOutcomeIds.has(descriptor.explicitOutcomeId)
      ),
      everyAssertionHasSource: assertions.every((assertion) =>
        Boolean(assertion["os:observationId"] || assertion["os:explicitOutcomeId"])
      ),
      everyAssertionHasOutcome: assertions.every((assertion) =>
        Boolean(assertion["earl:result"]?.["earl:outcome"]?.["@id"])
      ),
      observationsAccountedFor:
        selectedObservations.length + omittedObservations.length + advisoryObservations.length
          === observations.observations.length,
      explicitOutcomesAccountedFor:
        selectedExplicit.length + omittedExplicit.length + unmappedExplicitOutcomes.length
          === (Array.isArray(explicitOutcomes) ? explicitOutcomes.length : 0),
      advisoryOutcomeIsNotMappedToPassOrFailure: true,
      countDifferencePolicy:
        "Native counts are reconciled as exported assertions + cap omissions + aggregateOnly, " +
        "plus reviewItemsAssertedAsCantTell for the failed count. " +
        "Aggregate-only counts are never converted into named pass assertions."
    },
    outcomeVocabulary: {
      failed: "earl:failed",
      passed: "earl:passed",
      cantTell: "earl:cantTell",
      inapplicable: "earl:inapplicable",
      untested: "earl:untested",
      note: "Advisory and unreviewed wording is not coerced into a pass or failure. No outcome is invented for an unobserved rule."
    },
    limitations: [
      "EARL 1.0 is a W3C Working Group Note, not a Recommendation.",
      "An assertion is one engine's explicit result for one native rule; it is not a WCAG conformance claim.",
      "An engine's silence, failure or aggregate count is not a pass.",
      "No node-level pass is created from an aggregate count. Untested is only used where the engine explicitly reported it.",
      "The existing report, observations, fingerprints and finding IDs are unchanged by this additional export.",
      ...(truncated ? [`The assertion cap omitted ${omittedCount} source result(s); see caps.omittedByEngineOutcome.`] : [])
    ],
    independentEvaluationChecklist: [
      "Decode earl.jsonld with an independent JSON-LD consumer using the embedded local context (no remote context fetch).",
      "Check every earl:Assertion has assertedBy, subject, test, mode and result, and result.outcome is an EARL outcome IRI.",
      "Match every assertion's source ID to observations.json or earl-evidence.json; confirm omitted/capped counts.",
      "Compare report.json, report.html, report IDs and counts with the export disabled: they must not change.",
      "Review ACT mappings separately: verified mappings are evidence-linked; candidate mappings are not equivalence assertions.",
      "Confirm historical exports and capped/failed/skipped engines are reported as partial or empty, never as clean passes."
    ]
  };

  const evidence = {
    schemaVersion: EARL_EVIDENCE_SCHEMA_VERSION,
    generatedAt: effectiveGeneratedAt,
    synthetic: synthetic === true,
    capture: captureMap,
    source: {
      reportArtifact: "report.json",
      observationsArtifact: "observations.json",
      issueNumber,
      scannedAt: scanDate
    },
    counts: {
      captured: explicitDescriptors.length + earlierOmittedCount,
      exported: evidenceOutcomes.length,
      omittedByAssertionCap: omittedExplicit.length + earlierOmittedCount,
      unmapped: unmappedExplicitOutcomes.length
    },
    omittedByEngineOutcome: mergeEngineOutcomeCounts(countByEngineOutcome(omittedExplicit), earlierOmissions),
    limitations: [
      "Explicit outcomes are the engine's passed/cantTell/inapplicable detail captured in this scan process.",
      "Checkpoint-reused results do not retain this in-memory detail; failures remain in observations.json.",
      "Only the selected evidence rows below have matching EARL assertions; omitted rows are counted."
    ],
    outcomes: evidenceOutcomes
  };

  const exportNode = pruneNullish({
    "@id": `urn:open-scans:earl-export:${runId}`,
    "@type": "os:EarlExport",
    "os:schemaVersion": EARL_EXPORT_SCHEMA_VERSION,
    "os:coverageSchemaVersion": EARL_COVERAGE_SCHEMA_VERSION,
    "os:evidenceSchemaVersion": EARL_EVIDENCE_SCHEMA_VERSION,
    "os:jsonldContextVersion": EARL_CONTEXT_VERSION,
    "os:generatedAt": effectiveGeneratedAt,
    "os:scannedAt": scanDate,
    "os:synthetic": synthetic === true,
    "os:issueNumber": issueNumber,
    "os:assertionCount": assertions.length,
    "os:coverage": { "@id": "urn:open-scans:artifact:earl-coverage" },
    "os:evidence": { "@id": "urn:open-scans:artifact:earl-evidence" },
    "os:sourceObservations": { "@id": "urn:open-scans:artifact:observations" },
    "os:coverageArtifact": "earl-coverage.json",
    "os:evidenceArtifact": "earl-evidence.json",
    "os:observationsArtifact": "observations.json",
    "os:actRegistryVersion": registry.generatedAt ?? null
  });

  const graph = [
    exportNode,
    ...assertions,
    ...tools.values(),
    ...tests.values()
  ];
  const earl = {
    "@context": EARL_JSONLD_CONTEXT,
    "@graph": graph
  };

  return { earl, coverage, evidence };
}

function symbol_has(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
}

/**
 * Write the three optional export artifacts beside the immutable report.
 * A partial write is avoided by writing each file to a temporary sibling and
 * renaming only after serialization succeeded.
 *
 * @param {string} outputDir
 * @param {{earl: object, coverage: object, evidence: object}} artifacts
 * @param {import("node:fs").typeof import("node:fs")} [fs]
 */
export function writeEarlArtifacts(outputDir, artifacts) {
  mkdirSync(outputDir, { recursive: true });
  const files = [
    ["earl.jsonld", artifacts.earl],
    ["earl-coverage.json", artifacts.coverage],
    ["earl-evidence.json", artifacts.evidence]
  ];
  const written = [];
  for (const [name, value] of files) {
    const finalPath = join(outputDir, name);
    const temporaryPath = `${finalPath}.tmp`;
    const text = JSON.stringify(value, null, 2) + "\n";
    writeFileSync(temporaryPath, text, "utf8");
    renameSync(temporaryPath, finalPath);
    written.push({ name, path: finalPath, bytes: Buffer.byteLength(text, "utf8") });
  }
  return written;
}
