/**
 * Canonical finding fingerprint collection from report results.
 *
 * Reports already contain fingerprints on each native failure/observation.
 * This module is the single place that walks a result set for them, so the
 * scanner, report summary and historical comparison do not drift.
 *
 * @module finding-keys
 */

import { OBSERVATION_ENGINES } from "./observations.mjs";

export function collectFindingFingerprints(results = []) {
  const keys = new Set();
  for (const result of results ?? []) {
    for (const engine of OBSERVATION_ENGINES) {
      for (const failure of result?.[engine]?.failures ?? []) {
        if (failure?.fingerprint) keys.add(failure.fingerprint);
      }
    }
    for (const issue of result?.semantica11y?.issues ?? []) {
      if (issue?.fingerprint) keys.add(issue.fingerprint);
    }
    if (result?.reflowRisk?.executed && result.reflowRisk.result !== "passed") {
      keys.add(result.reflowRisk.fingerprint ??
        `reflow-risk|${result.finalUrl ?? result.submittedUrl ?? ""}`);
    }
  }
  return keys;
}
