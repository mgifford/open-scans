/**
 * Independent engine outcomes and targeted retries.
 *
 * A URL result can be usable even when one engine failed. Historically a single
 * engine error marked the whole URL as failed, and the next attempt re-ran every
 * engine for that URL. This module classifies each engine from the existing
 * result object, selects only the missing work and merges preserved results
 * back into a targeted retry. It does not introduce a new finding schema.
 *
 * @module engine-retry
 */

import { createHash } from "node:crypto";

export const ENGINE_KEYS = Object.freeze([
  "axe",
  "alfa",
  "equalAccess",
  "accesslint",
  "sa11y",
  "qualweb"
]);

export const PAGE_INDICATOR_KEYS = Object.freeze(["reflowRisk", "semantica11y"]);

const ENGINE_ID_TO_KEY = Object.freeze({
  axe: "axe",
  alfa: "alfa",
  equalaccess: "equalAccess",
  equalAccess: "equalAccess",
  accesslint: "accesslint",
  sa11y: "sa11y",
  qualweb: "qualweb"
});

/** Short hash of the frozen audit configuration, used in evaluation identity. */
export function configurationHashFor(configuration) {
  return createHash("sha256").update(JSON.stringify(configuration ?? {})).digest("hex").slice(0, 16);
}

/** Stable identity for one logical evaluation. */
export function createEvaluationId({
  auditId,
  urlId,
  engineId,
  browserProfileId,
  configurationHash
}) {
  const fields = [auditId, urlId, engineId, browserProfileId, configurationHash];
  if (fields.some((value) => typeof value !== "string" || value.length === 0)) {
    throw new TypeError("Evaluation identity requires non-empty strings");
  }
  return createHash("sha256").update(JSON.stringify(fields)).digest("hex");
}

function isUnsupported(message) {
  return /non-html|non-web document|unsupported/i.test(String(message ?? ""));
}

function isNotRequested(message) {
  return /Skipped \(not requested\)/i.test(String(message ?? ""));
}

/**
 * @param {object|null|undefined} engineResult
 * @returns {"completed"|"retry-pending"|"unsupported"|"not-requested"|"excluded"|"missing"}
 */
export function classifyEngineOutcome(engineResult) {
  if (!engineResult || typeof engineResult !== "object") return "missing";
  if (engineResult.excluded === true) return "excluded";
  if (engineResult.executed === true && !engineResult.error) return "completed";
  const message = engineResult.error ?? "";
  if (isNotRequested(message)) return "not-requested";
  if (isUnsupported(message)) return "unsupported";
  // Timeouts, browser crashes, fetch failures and engine exceptions are all
  // retryable; they are not treated as a completed evaluation.
  return "retry-pending";
}

/**
 * Engines requested by the scan request, in canonical order. QualWeb is not a
 * selectable engine and `all` includes Sa11y, matching determineScannersToRun.
 */
export function requestedEngineKeys(engines = []) {
  const list = Array.isArray(engines) ? engines : [];
  if (list.length === 0 || list.includes("all")) {
    // AccessLint is legacy/opt-in only; default and "all" match the scanner.
    return ["axe", "alfa", "equalAccess", ...(list.includes("all") ? ["sa11y"] : [])];
  }
  const keys = new Set(["axe"]);
  for (const engine of list) {
    const key = ENGINE_ID_TO_KEY[String(engine).toLowerCase()];
    if (key) keys.add(key);
  }
  return ENGINE_KEYS.filter((key) => keys.has(key));
}

/**
 * Decide which engines must run again for a URL.
 *
 * @param {{result: object, engines?: string[], includePageIndicators?: boolean}} options
 */
export function planEngineRetry({ result, engines = [], includePageIndicators = true } = {}) {
  const keys = requestedEngineKeys(engines);
  const outcomes = {};
  const retry = [];
  if (!result) return { keys, outcomes, retry: keys, needsRetry: true, excluded: false };
  if (result.outOfScope === true) {
    for (const key of keys) outcomes[key] = "excluded";
    if (includePageIndicators) {
      for (const key of PAGE_INDICATOR_KEYS) outcomes[key] = "excluded";
    }
    return { keys, outcomes, retry: [], needsRetry: false, excluded: true };
  }
  for (const key of keys) {
    const status = classifyEngineOutcome(result[key]);
    outcomes[key] = status;
    if (status === "retry-pending" || status === "missing") retry.push(key);
  }
  if (includePageIndicators) {
    for (const key of PAGE_INDICATOR_KEYS) {
      const status = classifyEngineOutcome(result[key]);
      outcomes[key] = status;
      if (status === "retry-pending" || status === "missing") retry.push(key);
    }
  }
  return { keys, outcomes, retry, needsRetry: retry.length > 0, excluded: false };
}

/**
 * Copy preserved engine objects for engines that were not re-run.
 * @param {object} fresh - result from the targeted attempt
 * @param {object|null} preserved - earlier result for the same URL
 * @param {string[]} retryKeys - keys that were executed again
 * @param {string[]} allKeys - keys to preserve when not retried
 */
export function mergeEngineResults(fresh, preserved, retryKeys = [], allKeys = ENGINE_KEYS) {
  if (!fresh || !preserved) return fresh;
  const retried = new Set(retryKeys);
  for (const key of [...allKeys, ...PAGE_INDICATOR_KEYS]) {
    if (retried.has(key)) continue;
    if (preserved[key] !== undefined) fresh[key] = preserved[key];
  }
  if (preserved.outOfScope === true) fresh.outOfScope = true;
  return fresh;
}

/**
 * Engine-level coverage for a completed audit attempt.
 *
 * @param {object[]} results
 * @param {string[]} engines
 */
export function buildEngineCoverage(results = [], engines = []) {
  const keys = requestedEngineKeys(engines);
  const coverage = Object.fromEntries(keys.map((key) => [key, {
    planned: 0,
    completed: 0,
    retryPending: 0,
    terminalFailures: 0,
    excluded: 0,
    unsupported: 0
  }]));
  for (const result of results ?? []) {
    for (const key of keys) {
      coverage[key].planned += 1;
      switch (classifyEngineOutcome(result?.[key])) {
        case "completed": coverage[key].completed += 1; break;
        case "excluded": coverage[key].excluded += 1; break;
        case "unsupported": coverage[key].unsupported += 1; break;
        case "retry-pending": coverage[key].retryPending += 1; break;
        case "missing": coverage[key].retryPending += 1; break;
        default: break;
      }
    }
  }
  return coverage;
}

/**
 * Evaluation envelopes for a result, used in checkpoint metadata. The engine
 * result itself stays in the existing shape.
 */
export function buildEvaluationEnvelopes({
  result,
  engines = [],
  auditId = "audit",
  urlId = null,
  browserProfileId = "default",
  configurationHash = "default",
  attemptId = "attempt"
} = {}) {
  const keys = requestedEngineKeys(engines);
  const envelopes = {};
  for (const key of keys) {
    envelopes[key] = {
      evaluationId: createEvaluationId({
        auditId,
        urlId: urlId ?? "url",
        engineId: key,
        browserProfileId,
        configurationHash
      }),
      auditId,
      urlId: urlId ?? null,
      engineId: key,
      attemptId,
      status: classifyEngineOutcome(result?.[key])
    };
  }
  return envelopes;
}
