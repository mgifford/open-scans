/**
 * Historical comparison of two correlation artifacts.
 *
 * A correlated issue id embeds the document hash, so it is deliberately not
 * stable across page revisions. That is correct: the same finding on a page
 * that changed is not the same evidence. Historical comparison therefore uses
 * two identities:
 *
 * - `correlatedIssueId`: exact evidence identity (document version included).
 * - continuity key `(url, ACT rules or failure family, DOM path)`: the same
 *   problem on the same element, independent of the document version. When an
 *   issue carries ACT ids they take precedence over the family label, so a
 *   family rename (for example `text-alternative` becoming `act:23a2a8`) does
 *   not make every issue look new.
 *
 * Changes are attributed to a cause before anything is called new or gone:
 * correlation logic, test conditions, engine versions, mapping data, or the
 * source page itself. A finding that a run no longer reports is `not-observed`,
 * never "fixed" — an engine can stop reporting for reasons that say nothing
 * about the page.
 *
 * @module history-compare
 */
import { createHash } from "node:crypto";
import { readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

import { failurePolicyDiffers } from "./failure-policy.mjs";

export const HISTORY_COMPARISON_VERSION = "history-comparison/1";

const ATTRIBUTIONS = Object.freeze({
  correlationLogic: "correlation-logic-change",
  executionConditions: "execution-condition-change",
  engineVersion: "engine-version-change",
  mappingData: "mapping-data-change",
  sourcePage: "source-page-change",
  engineReporting: "engine-reporting-change",
  unknown: "unknown"
});

function correlationDigest(value) {
  return createHash("sha256").update(value).digest("hex");
}

function pathOfTargetId(targetId) {
  const parts = String(targetId ?? "").split(":");
  return parts.length >= 4 ? parts.slice(3).join(":") : null;
}

function documentHashOfTargetId(targetId) {
  const parts = String(targetId ?? "").split(":");
  return parts.length >= 3 ? parts[2] : null;
}

export function continuityKey(issue) {
  const path = pathOfTargetId(issue?.targetId);
  if (!path) return null;
  const actRuleIds = Array.isArray(issue?.actRuleIds) ? [...issue.actRuleIds].sort() : [];
  const mechanism = actRuleIds.length > 0 ? `act:${actRuleIds.join("+")}` : issue.family;
  return JSON.stringify([issue.url, mechanism, path]);
}

/** Artifacts written before the policy was recorded have no field. That means
 * the old counting rule, but only when Equal Access actually ran. */
function countingPolicy(artifact) {
  const recorded = artifact?.scan?.equalAccessFailurePolicy;
  if (recorded) return recorded;
  const execution = artifact?.scan?.engineExecution ?? {};
  const status = (execution.equalAccess ?? execution.equalaccess)?.status;
  return status === "executed" || status === "partial" ? "unrecorded" : null;
}

function countingRuleChanged(previous, current) {
  return failurePolicyDiffers(countingPolicy(previous), countingPolicy(current));
}

function compareMetadata(previous, current) {
  const differences = [];
  const previousAlgorithm = previous?.algorithm ?? {};
  const currentAlgorithm = current?.algorithm ?? {};

  if (previousAlgorithm.correlationVersion !== currentAlgorithm.correlationVersion) {
    differences.push({
      kind: ATTRIBUTIONS.correlationLogic,
      detail: `correlation ${previousAlgorithm.correlationVersion} -> ${currentAlgorithm.correlationVersion}`
    });
  }
  if (previousAlgorithm.semanticsVersion !== currentAlgorithm.semanticsVersion) {
    differences.push({
      kind: ATTRIBUTIONS.mappingData,
      detail: `rule semantics ${previousAlgorithm.semanticsVersion} -> ${currentAlgorithm.semanticsVersion}`
    });
  }
  if (
    previousAlgorithm.mappingRegistryVersion &&
    currentAlgorithm.mappingRegistryVersion &&
    previousAlgorithm.mappingRegistryVersion !== currentAlgorithm.mappingRegistryVersion
  ) {
    differences.push({
      kind: ATTRIBUTIONS.mappingData,
      detail: `ACT registry ${previousAlgorithm.mappingRegistryVersion} -> ${currentAlgorithm.mappingRegistryVersion}`
    });
  }

  const previousEngines = previous?.scan?.engineVersions ?? null;
  const currentEngines = current?.scan?.engineVersions ?? null;
  if (previousEngines && currentEngines) {
    for (const engine of new Set([...Object.keys(previousEngines), ...Object.keys(currentEngines)])) {
      if (previousEngines[engine] !== currentEngines[engine]) {
        differences.push({
          kind: ATTRIBUTIONS.engineVersion,
          detail: `${engine} ${previousEngines[engine] ?? "absent"} -> ${currentEngines[engine] ?? "absent"}`
        });
      }
    }
  }

  if (countingRuleChanged(previous, current)) {
    differences.push({
      kind: ATTRIBUTIONS.engineReporting,
      detail: "Equal Access potential violations and manual checks are counted differently"
    });
  }

  const previousContext = JSON.stringify(previous?.scan?.scanContext ?? null);
  const currentContext = JSON.stringify(current?.scan?.scanContext ?? null);
  if (previousContext !== currentContext) {
    differences.push({
      kind: ATTRIBUTIONS.executionConditions,
      detail: "scan context differs"
    });
  }

  return differences;
}

function attributionFor(issue, metadataDifferences, previousIssue) {
  const reasons = [];

  const previousDocument = previousIssue ? documentHashOfTargetId(previousIssue.targetId) : null;
  const currentDocument = documentHashOfTargetId(issue.targetId);
  if (previousIssue && previousDocument && currentDocument && previousDocument !== currentDocument) {
    reasons.push({ kind: ATTRIBUTIONS.sourcePage, detail: "document hash changed" });
  }

  for (const difference of metadataDifferences) {
    if (difference.kind === ATTRIBUTIONS.sourcePage) continue;
    reasons.push(difference);
  }

  return reasons.length > 0 ? reasons : [{ kind: ATTRIBUTIONS.unknown, detail: "no cause identified" }];
}

/**
 * Compare two correlation artifacts.
 *
 * @param {{previous: object|null, current: object}} input
 * @returns {object} history-comparison/1 artifact
 */
export function compareRuns({ previous = null, current }) {
  if (!previous) {
    return {
      schemaVersion: HISTORY_COMPARISON_VERSION,
      generatedAt: new Date().toISOString(),
      previous: null,
      current: summarize(current),
      comparable: false,
      comparability: assessComparability(previous, current),
      reason: "no previous correlation artifact",
      counts: null,
      changes: { persisting: [], changed: [], new: [], notObserved: [] },
      attribution: [],
      reconciliation: null
    };
  }

  const metadataDifferences = compareMetadata(previous, current);
  const previousIssues = previous.issues ?? [];
  const currentIssues = current.issues ?? [];

  const previousById = new Map(previousIssues.map((issue) => [issue.correlatedIssueId, issue]));
  const previousByContinuity = new Map();
  for (const issue of previousIssues) {
    const key = continuityKey(issue);
    if (key) previousByContinuity.set(key, issue);
  }

  const persisting = [];
  const changed = [];
  const considered = [];
  const matchedPreviousIds = new Set();

  for (const issue of currentIssues) {
    const exact = previousById.get(issue.correlatedIssueId);
    if (exact) {
      persisting.push({ issue, previousIssue: exact });
      matchedPreviousIds.add(exact.correlatedIssueId);
      considered.push(issue.correlatedIssueId);
      continue;
    }

    const key = continuityKey(issue);
    const continuityMatch = key ? previousByContinuity.get(key) : null;
    if (continuityMatch) {
      changed.push({
        issue,
        previousIssue: continuityMatch,
        attribution: attributionFor(issue, metadataDifferences, continuityMatch),
        continuityKey: key
      });
      matchedPreviousIds.add(continuityMatch.correlatedIssueId);
      considered.push(issue.correlatedIssueId);
      continue;
    }

    // No exact or continuity match: this finding is new in this run.
  }

  const consideredSet = new Set(considered);
  const newIssues = currentIssues.filter((issue) => !consideredSet.has(issue.correlatedIssueId));
  const notObserved = previousIssues
    .filter((issue) => !matchedPreviousIds.has(issue.correlatedIssueId))
    .map((issue) => ({
      issue,
      attribution: attributionFor(issue, metadataDifferences, issue),
      note: "Not observed in this run. This is not evidence that the problem was fixed."
    }));

  return {
    schemaVersion: HISTORY_COMPARISON_VERSION,
    generatedAt: new Date().toISOString(),
    previous: summarize(previous),
    current: summarize(current),
    comparable: true,
    comparability: assessComparability(previous, current),
    comparisonId: correlationDigest(
      JSON.stringify([
        HISTORY_COMPARISON_VERSION,
        previous.generatedAt ?? null,
        current.generatedAt ?? null
      ])
    ),
    metadataDifferences,
    counts: {
      previousIssues: previousIssues.length,
      currentIssues: currentIssues.length,
      persisting: persisting.length,
      changed: changed.length,
      new: newIssues.length,
      notObserved: notObserved.length
    },
    reconciliation: {
      currentAccountedFor: persisting.length + changed.length + newIssues.length,
      currentIssues: currentIssues.length,
      previousAccountedFor: persisting.length + changed.length + notObserved.length,
      previousIssues: previousIssues.length,
      complete:
        persisting.length + changed.length + newIssues.length === currentIssues.length &&
        persisting.length + changed.length + notObserved.length === previousIssues.length
    },
    changes: {
      persisting: persisting.map((entry) => ({
        correlatedIssueId: entry.issue.correlatedIssueId,
        url: entry.issue.url,
        family: entry.issue.family,
        targetId: entry.issue.targetId
      })),
      changed: changed.map((entry) => ({
        correlatedIssueId: entry.issue.correlatedIssueId,
        previousIssueId: entry.previousIssue.correlatedIssueId,
        url: entry.issue.url,
        family: entry.issue.family,
        previousTargetId: entry.previousIssue.targetId,
        targetId: entry.issue.targetId,
        attribution: entry.attribution
      })),
      new: newIssues.map((issue) => ({
        correlatedIssueId: issue.correlatedIssueId,
        url: issue.url,
        family: issue.family,
        targetId: issue.targetId
      })),
      notObserved: notObserved.map((entry) => ({
        correlatedIssueId: entry.issue.correlatedIssueId,
        url: entry.issue.url,
        family: entry.issue.family,
        targetId: entry.issue.targetId,
        note: entry.note
      }))
    },
    attribution: metadataDifferences
  };
}

const CONDITION_FIELDS = Object.freeze(["browser", "viewport", "colorScheme", "operatingSystem", "userPreferences", "interactionProcedure"]);

/**
 * Decide whether two correlation artifacts are sufficiently comparable and
 * name every condition that changed. A condition change is a confounder, not
 * an explanation of a finding-count difference.
 */
export function assessComparability(previous, current, {
  previousReference = null,
  currentReference = null,
  previousScannerIntegration = null,
  currentScannerIntegration = null
} = {}) {
  if (!previous) {
    return {
      status: "no-previous-evidence",
      comparable: false,
      confounders: [],
      reasons: ["no previous correlation artifact"]
    };
  }

  const left = previous?.scan?.scanContext ?? null;
  const right = current?.scan?.scanContext ?? null;
  const confounders = [];
  const reasons = [];

  if (!left || !right) {
    reasons.push("one execution has no recorded scan context");
  } else {
    for (const field of CONDITION_FIELDS) {
      const previousValue = left[field] ?? null;
      const currentValue = right[field] ?? null;
      if (previousValue === null || currentValue === null) {
        reasons.push(`${field} is not recorded in both executions`);
      } else if (JSON.stringify(previousValue) !== JSON.stringify(currentValue)) {
        confounders.push({ kind: "execution-condition-change", field, previous: previousValue, current: currentValue });
      }
    }
  }

  const previousEngines = previous?.scan?.engineVersions ?? null;
  const currentEngines = current?.scan?.engineVersions ?? null;
  if (previousEngines && currentEngines) {
    for (const engine of new Set([...Object.keys(previousEngines), ...Object.keys(currentEngines)])) {
      if (previousEngines[engine] !== currentEngines[engine]) {
        confounders.push({
          kind: "engine-version-change",
          field: engine,
          previous: previousEngines[engine] ?? null,
          current: currentEngines[engine] ?? null
        });
      }
    }
  } else {
    reasons.push("engine versions are not recorded in both executions");
  }

  if (countingRuleChanged(previous, current)) {
    confounders.push({
      kind: ATTRIBUTIONS.engineReporting,
      field: "equalAccess",
      previous: countingPolicy(previous),
      current: countingPolicy(current)
    });
  }

  if (previousReference?.datasetDigest && currentReference?.datasetDigest &&
      previousReference.datasetDigest !== currentReference.datasetDigest) {
    confounders.push({
      kind: "fixture-expectation-change",
      field: "reference-dataset",
      previous: previousReference.datasetDigest,
      current: currentReference.datasetDigest
    });
  }
  if (previousReference?.reviewDigest && currentReference?.reviewDigest &&
      previousReference.reviewDigest !== currentReference.reviewDigest) {
    confounders.push({
      kind: "reference-review-change",
      field: "reference-review",
      previous: previousReference.reviewDigest,
      current: currentReference.reviewDigest
    });
  }
  if (previousScannerIntegration && currentScannerIntegration &&
      previousScannerIntegration !== currentScannerIntegration) {
    confounders.push({
      kind: "scanner-integration-change",
      field: "scanner-integration",
      previous: previousScannerIntegration,
      current: currentScannerIntegration
    });
  }

  const status = confounders.length > 0
    ? "comparable-with-confounders"
    : reasons.length > 0
      ? "comparable-with-unknown-conditions"
      : "comparable";

  return {
    status,
    comparable: true,
    confounders,
    reasons
  };
}

/**
 * Name a longitudinal change without implying that a difference in volume is
 * an improvement, a regression or a fix.
 *
 * @param {object} input
 * @returns {string}
 */
export function classifyLongitudinalChange({
  change = "unknown",
  attribution = [],
  comparability = null,
  reviewConclusion = null,
  fixtureExpectationChanged = false,
  mappingChanged = false,
  scannerIntegrationChanged = false,
  ruleCoverageChanged = false
} = {}) {
  if (comparability?.status === "incomparable") return "incomparable-results";
  if (scannerIntegrationChanged) return "changed-scanner-integration";
  if (fixtureExpectationChanged) return "changed-fixture-expectations";
  if (mappingChanged) return "changed-rule-coverage";
  if (ruleCoverageChanged) return "changed-rule-coverage";
  if (change === "new") {
    if (reviewConclusion === "confirmed-failure") return "confirmed-new-detection-capability";
    if (reviewConclusion === "confirmed-false-positive") return "newly-observed-potential-false-positive";
    return "newly-reported-finding";
  }
  if (change === "not-observed") {
    if (reviewConclusion === "confirmed-false-positive") return "confirmed-false-positive-resolution";
    if (reviewConclusion === "confirmed-failure") return "confirmed-detection-regression";
    return "no-longer-reported";
  }
  if (change === "changed") {
    const kinds = new Set(attribution.map((reason) => reason.kind));
    if (kinds.has(ATTRIBUTIONS.executionConditions)) return "changed-applicability";
    return "changed-evidence";
  }
  if (change === "persisting") return "detection-preserved";
  return "unresolved-longitudinal-change";
}

/**
 * Only make the stronger, evidence-supported narrative when every condition
 * is satisfied. Otherwise use neutral language.
 */
export function buildLongitudinalNarrative(comparison, {
  reviewedGenuineFailuresPreserved = false,
  reviewedIncorrectFindingsResolved = false,
  detectionRegression = false,
  sourcePageChanged = false
} = {}) {
  const comparability = comparison?.comparability;
  if (comparability?.status === "incomparable" || comparability?.status === "no-previous-evidence") {
    return {
      evidenceSupported: false,
      narrative: "Finding volume changed between these executions. The cause has not been independently established."
    };
  }
  if (reviewedIncorrectFindingsResolved && reviewedGenuineFailuresPreserved && !detectionRegression && !sourcePageChanged) {
    return {
      evidenceSupported: true,
      narrative:
        "The newer engine version reports fewer findings against the unchanged fixture collection. " +
        "Reviewed evidence identifies several previously incorrect findings that are no longer reported. " +
        "Detection of the reviewed genuine failures has been preserved."
    };
  }
  return {
    evidenceSupported: false,
    narrative: "Finding volume changed between these executions. The cause has not been independently established."
  };
}

function summarize(artifact) {
  if (!artifact) return null;
  return {
    generatedAt: artifact.generatedAt ?? null,
    issueNumber: artifact.issueNumber ?? null,
    scanTitle: artifact.scanTitle ?? null,
    algorithm: artifact.algorithm ?? null,
    scan: artifact.scan
      ? { engineVersions: artifact.scan.engineVersions ?? null, scanContext: artifact.scan.scanContext ?? null }
      : null,
    counts: artifact.counts ?? null
  };
}

/**
 * Find the most recent previous correlation artifact for an issue.
 *
 * The scan writes into a working directory such as `.scan-output`, not into
 * the report tree, so the previous run cannot be inferred from the output
 * path alone. Look in `reports/issues/issue-<n>/` from the repository root
 * (and beside the output directory as a fallback), newest first.
 *
 * @param {{issueNumber?: number|null, outputDir?: string|null, cwd?: string}} options
 * @returns {string|null} path to a correlation.json, or null
 */
export function findPreviousCorrelationPath({ issueNumber = null, outputDir = null, cwd = process.cwd() } = {}) {
  const directories = [];
  const currentName = outputDir ? outputDir.split(/[\\/]/).filter(Boolean).pop() : null;

  if (issueNumber) {
    directories.push(join(cwd, "reports", "issues", `issue-${issueNumber}`));
  }
  if (outputDir) {
    directories.push(dirname(outputDir));
  }

  for (const directory of directories) {
    if (!existsSync(directory)) continue;
    const names = readdirSync(directory, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name !== currentName)
      .map((entry) => entry.name)
      .sort()
      .reverse();
    for (const name of names) {
      const candidate = join(directory, name, "correlation.json");
      if (existsSync(candidate)) return candidate;
    }
  }

  return null;
}

/** Markdown fragment for a history comparison. */
export function renderHistoryMarkdown(comparison) {
  if (!comparison) return "";
  const lines = [];
  lines.push("## 🕓 Changes since the previous comparable run");
  lines.push("");

  if (!comparison.comparable) {
    lines.push(`No comparison was made: ${comparison.reason}.`);
    lines.push("");
    return lines.join("\n");
  }

  const { counts } = comparison;
  if (comparison.comparability) {
    lines.push(`- Comparability: ${comparison.comparability.status}`);
    for (const confounder of comparison.comparability.confounders ?? []) {
      lines.push(`- Confounding change: ${confounder.kind} (${confounder.field})`);
    }
    for (const reason of comparison.comparability.reasons ?? []) {
      lines.push(`- Condition uncertainty: ${reason}`);
    }
    lines.push("");
  }
  lines.push(`- Previous correlated issues: ${counts.previousIssues}`);
  lines.push(`- Current correlated issues: ${counts.currentIssues}`);
  lines.push(`- Persisting: ${counts.persisting}`);
  lines.push(`- Changed evidence (same page element, document changed): ${counts.changed}`);
  lines.push(`- Newly observed: ${counts.new}`);
  lines.push(`- Not observed in this run: ${counts.notObserved} (this is not the same as fixed)`);
  lines.push("");

  if (comparison.metadataDifferences.length > 0) {
    lines.push("### Comparison conditions that changed");
    lines.push("");
    for (const difference of comparison.metadataDifferences) {
      lines.push(`- ${difference.kind}: ${difference.detail}`);
    }
    lines.push("");
  }

  if (comparison.changes.notObserved.length > 0) {
    lines.push("### Not observed in this run");
    lines.push("");
    lines.push("These findings were correlated previously and are absent now. Absence can come from a page change, an engine change, a mapping change or an execution-condition change; it does not by itself mean the problem was fixed.");
    lines.push("");
    for (const entry of comparison.changes.notObserved) {
      lines.push(`- ${entry.family} — ${entry.url} (\`${entry.targetId}\`)`);
    }
    lines.push("");
  }

  if (comparison.changes.changed.length > 0) {
    lines.push("### Same element, changed evidence");
    lines.push("");
    for (const entry of comparison.changes.changed) {
      lines.push(
        `- ${entry.family} — ${entry.url}: ${entry.attribution.map((reason) => reason.kind).join(", ")}`
      );
    }
    lines.push("");
  }

  return lines.join("\n");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * HTML fragment for the history comparison. It never turns a disappearance
 * into a fix and names confounders before any change narrative.
 */
export function renderHistoryHtml(comparison) {
  if (!comparison) return "";
  if (!comparison.comparable) {
    return `<div class="history-comparison"><h3>Comparison with the previous run</h3><p>No comparison was made: ${escapeHtml(comparison.reason)}.</p></div>`;
  }
  const counts = comparison.counts;
  const confounders = (comparison.comparability?.confounders ?? [])
    .map((entry) => `<li>${escapeHtml(entry.kind)} (${escapeHtml(entry.field)}): ${escapeHtml(entry.previous)} → ${escapeHtml(entry.current)}</li>`)
    .join("");
  const uncertainties = (comparison.comparability?.reasons ?? [])
    .map((reason) => `<li>${escapeHtml(reason)}</li>`)
    .join("");
  return `<div class="history-comparison">
    <h3>Comparison with the previous run</h3>
    <p>Finding volume changed between these executions. A change in finding volume does not establish that accessibility has improved or deteriorated. The cause has not been independently established.</p>
    <dl class="scan-summary">
      <div><dt>Persisting</dt><dd>${counts.persisting}</dd></div>
      <div><dt>Changed evidence</dt><dd>${counts.changed}</dd></div>
      <div><dt>Newly observed</dt><dd>${counts.new}</dd></div>
      <div><dt>Not observed</dt><dd>${counts.notObserved}</dd></div>
    </dl>
    <p><strong>Comparability:</strong> ${escapeHtml(comparison.comparability?.status ?? "unknown")}.</p>
    ${confounders ? `<p>Changed conditions:</p><ul>${confounders}</ul>` : ""}
    ${uncertainties ? `<p>Condition uncertainty:</p><ul>${uncertainties}</ul>` : ""}
    <p>Not observed is not the same as fixed. The page, engine, rules, mapping, configuration or execution environment may have changed. <a href="#changes">Review the change details</a>.</p>
  </div>`;
}
