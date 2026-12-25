/**
 * Canonical, renderer-neutral summary for GitHub comments and reports.
 *
 * It derives everything from the existing report data: remediation groups,
 * observations, engine execution, scan context and fingerprints. Renderers must
 * not recalculate these values.
 *
 * @module report-summary
 */

import { COUNTING_CHANGE_NOTE, equalAccessCountingChanged } from "./failure-policy.mjs";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

import { buildRemediationGroups, REMEDIATION_GROUPING_VERSION } from "./remediation-priority.mjs";
import { OBSERVATION_ENGINES, ENGINE_LABELS } from "./observations.mjs";

export const REPORT_SUMMARY_SCHEMA = "open-scans-report-summary/1";
// The comment comparison uses the legacy finding fingerprints already attached
// to each result. Record the algorithm and grouping versions so a future change
// cannot silently compare incompatible history.
export const FINDING_FINGERPRINT_VERSION = "legacy-finding-fingerprint/v1";

const ENGINE_ORDER = OBSERVATION_ENGINES;
const SUPPORTED_ENGINES = ENGINE_ORDER.filter((engine) => engine !== "qualweb");
const ENGINE_ALIASES = Object.freeze({ equalaccess: "equalAccess" });
const TOTALS_KEYS = Object.freeze({
  axe: "axeTotals",
  alfa: "alfaTotals",
  equalAccess: "equalAccessTotals",
  accesslint: "accesslintTotals",
  sa11y: "sa11yTotals"
});

function canonicalEngine(value) {
  return ENGINE_ALIASES[String(value ?? "").toLowerCase()] ?? value;
}

function executionMap(report) {
  const map = {};
  for (const [engine, info] of Object.entries(report?.engineExecution ?? {})) {
    map[canonicalEngine(engine)] = info;
  }
  return map;
}

function hasTotals(report, engine) {
  const totals = report?.[TOTALS_KEYS[engine]];
  return Boolean(totals) && ["passed", "failed", "uniqueFailed", "cantTell", "warnings"]
    .some((key) => Number(totals[key] ?? 0) > 0);
}

function numberOrNull(value) {
  return Number.isFinite(value) ? value : null;
}

function requestedEngines(report) {
  const requested = (Array.isArray(report?.engines) ? report.engines : []).map(canonicalEngine);
  const execution = executionMap(report);
  if (requested.includes("all")) return [...SUPPORTED_ENGINES];
  if (requested.length === 0) return ["axe", "alfa", "equalAccess"];
  return SUPPORTED_ENGINES.filter((engine) => requested.includes(engine));
}

export function formatEngineInventory(engines = []) {
  return engines
    .filter((engine) => engine.executed)
    .map((engine) => {
      const versions = [...new Set((engine.observedVersions ?? []).map((v) => String(v ?? "").trim()).filter(Boolean))];
      if (versions.length > 1) return `${engine.name} (${versions.join(", ")})`;
      const version = versions[0] ?? String(engine.version ?? "").trim();
      return version && !/^(unknown|n\/a|null|undefined)$/i.test(version)
        ? `${engine.name} ${version}`
        : engine.name;
    })
    .join(", ");
}

function engineInventory(report, audit) {
  const requested = new Set(requestedEngines(report));
  const execution = executionMap(report);
  const versions = { ...(report?.engineVersions ?? {}), ...(audit?.engineVersions ?? {}) };
  return ENGINE_ORDER
    .filter((engine) => requested.has(engine) || execution[engine]?.status === "executed" || hasTotals(report, engine))
    .map((engine) => {
      const run = execution[engine] ?? {};
      const executedRuns = numberOrNull(run.executedRuns);
      const executed = run.status === "executed" || executedRuns > 0 || hasTotals(report, engine);
      const observedVersions = observedVersionsFor(report, audit, engine);
      return {
        id: engine,
        name: ENGINE_LABELS[engine] ?? engine,
        version: observedVersions[0],
        observedVersions,
        requested: requested.has(engine),
        executed,
        assessedPages: executed
          ? (executedRuns > 0 ? executedRuns : numberOrNull(report?.scannedCount))
          : 0,
        plannedPages: numberOrNull(report?.acceptedCount)
      };
    });
}

function actionableGroups(report) {
  return buildRemediationGroups(report?.enhanced?.consolidatedFailures ?? [])
    .filter((group) => !group.scope?.excludedOnly);
}

function advisoryPatterns(report) {
  const patterns = new Map();
  for (const result of report?.results ?? []) {
    for (const warning of result?.sa11y?.warnings ?? []) {
      const rule = String(warning?.rule ?? "").trim();
      if (!rule) continue;
      const entry = patterns.get(rule) ?? {
        rule,
        engine: "Sa11y",
        count: 0,
        message: warning?.message ?? null,
        exampleUrl: result.finalUrl ?? result.submittedUrl ?? null,
        developer: warning?.developer === true
      };
      entry.count += 1;
      patterns.set(rule, entry);
    }
  }
  return [...patterns.values()].sort((a, b) => b.count - a.count);
}

function metricsFor(report, actionable = actionableGroups(report)) {
  return {
    remediationOpportunities: actionable.length,
    reportedOccurrences: numberOrNull(report?.observationSummary?.rawFailures),
    reflowRisks: numberOrNull(report?.reflowRiskTotals?.failed),
    advisoryFindings: numberOrNull(report?.sa11yTotals?.warnings),
    semanticFindings: (report?.results ?? []).reduce(
      (sum, result) => sum + (result?.semantica11y?.issues?.length ?? 0),
      0
    )
  };
}

function engineVersionsFor(report, audit) {
  return { ...(report?.engineVersions ?? {}), ...(audit?.engineVersions ?? {}) };
}

function observedVersionsFor(report, audit, engine) {
  const observed = audit?.engineVersionsObserved?.[engine] ??
    report?.engineVersionsObserved?.[engine] ?? null;
  if (Array.isArray(observed) && observed.length > 0) {
    return [...new Set(observed.map(String).filter((value) => value.trim() && !/^(unknown|n\/a|null|undefined)$/i.test(value)))];
  }
  const value = engineVersionsFor(report, audit)[engine];
  return value && !/^(unknown|n\/a|null|undefined)$/i.test(String(value)) ? [String(value)] : [];
}

function versionFor(report, audit, engine) {
  return observedVersionsFor(report, audit, engine);
}

function findingsByEngine(report) {
  const map = new Map();
  for (const engine of SUPPORTED_ENGINES) {
    const keys = new Set();
    for (const result of report?.results ?? []) {
      for (const failure of result?.[engine]?.failures ?? []) {
        if (failure?.fingerprint) keys.add(failure.fingerprint);
      }
    }
    map.set(engine, keys);
  }
  return map;
}

function executionStatus(report) {
  const execution = executionMap(report);
  const map = new Map();
  for (const engine of SUPPORTED_ENGINES) {
    const run = execution[engine];
    map.set(engine, Boolean(run?.status === "executed" || Number(run?.executedRuns ?? 0) > 0 || hasTotals(report, engine)));
  }
  return map;
}

/**
 * Compare only the engine subsets that share the same assessment conditions.
 * An ALFA upgrade excludes ALFA, not the unchanged axe results.
 */
function compareFindings(current, previous, currentAudit = null) {
  if (!previous) return { status: "baseline", limitations: [] };

  const limitations = [];
  const engineVersionChanges = [];
  for (const engine of SUPPORTED_ENGINES) {
    const currentVersion = versionFor(current, currentAudit, engine);
    const previousVersion = versionFor(previous, null, engine);
    if (currentVersion.length > 0 && previousVersion.length > 0 &&
      currentVersion.join(",") !== previousVersion.join(",")) {
      engineVersionChanges.push({
        engine,
        name: ENGINE_LABELS[engine] ?? engine,
        from: previousVersion,
        to: currentVersion
      });
    }
  }

  for (const key of ["browser", "colorScheme"]) {
    if ((current?.scanContext?.[key] ?? null) !== (previous?.scanContext?.[key] ?? null)) {
      return {
        status: "not-comparable",
        limitations: [`${key} configuration changed; no comparable subset`],
        engineVersionChanges,
        newlyDetected: undefined,
        noLongerDetected: undefined,
        persistent: undefined
      };
    }
  }
  const currentViewport = current?.scanContext?.viewport;
  const previousViewport = previous?.scanContext?.viewport;
  if (currentViewport?.width !== previousViewport?.width || currentViewport?.height !== previousViewport?.height) {
    return {
      status: "not-comparable",
      limitations: ["Viewport configuration changed; no comparable subset"],
      engineVersionChanges,
      newlyDetected: undefined,
      noLongerDetected: undefined,
      persistent: undefined
    };
  }

  const previousConfig = previous?.reportSummary?.assessmentConfiguration ?? null;
  if (previousConfig?.fingerprintVersion && previousConfig.fingerprintVersion !== FINDING_FINGERPRINT_VERSION) {
    return {
      status: "not-comparable",
      limitations: [`Finding fingerprint version changed (${previousConfig.fingerprintVersion} to ${FINDING_FINGERPRINT_VERSION})`],
      engineVersionChanges,
      newlyDetected: undefined,
      noLongerDetected: undefined,
      persistent: undefined
    };
  }
  if (previousConfig?.remediationGroupingVersion &&
    previousConfig.remediationGroupingVersion !== REMEDIATION_GROUPING_VERSION) {
    return {
      status: "not-comparable",
      limitations: [`Remediation grouping version changed (${previousConfig.remediationGroupingVersion} to ${REMEDIATION_GROUPING_VERSION})`],
      engineVersionChanges,
      newlyDetected: undefined,
      noLongerDetected: undefined,
      persistent: undefined
    };
  }

  const currentSet = requestedEngines(current).join(",");
  const previousSet = requestedEngines(previous).join(",");
  if (currentSet !== previousSet) {
    limitations.push(`Engine set changed (${previousSet || "none"} to ${currentSet || "none"})`);
  }

  const currentExecuted = executionStatus(current);
  const previousExecuted = executionStatus(previous);
  const currentFindings = findingsByEngine(current);
  const previousFindings = findingsByEngine(previous);
  const comparableEngines = [];
  let newlyDetected = 0;
  let noLongerDetected = 0;
  let persistent = 0;

  for (const engine of SUPPORTED_ENGINES) {
    if (!currentExecuted.get(engine) || !previousExecuted.get(engine)) {
      continue;
    }
    const currentVersion = versionFor(current, currentAudit, engine);
    const previousVersion = versionFor(previous, null, engine);
    if (currentVersion.length > 0 && previousVersion.length > 0 &&
      currentVersion.join(",") !== previousVersion.join(",")) {
      continue;
    }
    if (currentVersion.length === 0 || previousVersion.length === 0) {
      limitations.push(`${ENGINE_LABELS[engine] ?? engine} version metadata is incomplete`);
    }
    if (engine === "equalAccess" && equalAccessCountingChanged(previous, current)) {
      limitations.push(COUNTING_CHANGE_NOTE);
      continue;
    }
    comparableEngines.push(engine);
    const currentKeys = currentFindings.get(engine) ?? new Set();
    const previousKeys = previousFindings.get(engine) ?? new Set();
    for (const key of currentKeys) {
      if (previousKeys.has(key)) persistent += 1;
      else newlyDetected += 1;
    }
    for (const key of previousKeys) {
      if (!currentKeys.has(key)) noLongerDetected += 1;
    }
  }

  if (comparableEngines.length === 0) {
    return {
      status: "not-comparable",
      limitations: limitations.length ? limitations : ["No engine was executed in both assessments"],
      engineVersionChanges,
      newlyDetected: undefined,
      noLongerDetected: undefined,
      persistent: undefined
    };
  }

  return {
    status: (limitations.length || engineVersionChanges.length) ? "partially-comparable" : "comparable",
    limitations,
    engineVersionChanges,
    comparableEngines,
    newlyDetected,
    noLongerDetected,
    persistent
  };
}

function historyEntry(report, period) {
  return {
    period: period ?? report?.scannedAt ?? null,
    assessmentId: report?.assessmentId ?? report?.auditId ?? null,
    comparable: true,
    metrics: metricsFor(report)
  };
}

/**
 * @param {object} options
 * @param {object} options.report - parsed report.json
 * @param {object|null} [options.audit] - audit manifest, when available
 * @param {object|null} [options.previousReport] - previous comparable report.json
 * @param {object[]} [options.historyReports] - previous reports, oldest first
 * @param {string|null} [options.htmlUrl]
 * @param {string|null} [options.markdownUrl]
 */
export function buildReportSummary({
  report,
  audit = null,
  previousReport = null,
  historyReports = [],
  htmlUrl = null,
  markdownUrl = null
}) {
  const actionable = actionableGroups(report);
  const metrics = metricsFor(report, actionable);
  const previousMetrics = previousReport ? metricsFor(previousReport) : null;
  const comparison = compareFindings(report, previousReport, audit);
  const engines = engineInventory(report, audit);
  const history = historyReports
    .map((entry) => historyEntry(entry.report ?? entry, entry.period ?? entry.report?.scannedAt))
    .filter((entry) => entry.period);
  history.push(historyEntry(report, audit?.scheduledFor ?? report?.scannedAt));

  const highlights = [];
  if (comparison.newlyDetected > 0) {
    highlights.push({
      category: "new",
      message: `${comparison.newlyDetected} remediation finding(s) newly detected`,
      evidenceIds: []
    });
  }
  if (comparison.noLongerDetected > 0) {
    highlights.push({
      category: "resolved",
      message: `${comparison.noLongerDetected} finding(s) no longer detected (not verified as fixed)`,
      evidenceIds: []
    });
  }
  for (const group of actionable.slice(0, 3)) {
    if (!group.actionTitle) continue;
    highlights.push({
      category: "priority",
      message: group.actionTitle,
      evidenceIds: group.evidenceRefs ?? []
    });
  }
  if (comparison.status === "partially-comparable") {
    highlights.push({
      category: "limitation",
      message: `Comparison is limited: ${comparison.limitations.join("; ")}`,
      evidenceIds: []
    });
  }

  const operationalNotes = [];
  if (report?.skippedDueToTimeout > 0) operationalNotes.push(`${report.skippedDueToTimeout} URL(s) skipped at the time limit`);
  if (report?.skippedDueToPageCap > 0) operationalNotes.push(`${report.skippedDueToPageCap} URL(s) skipped at the URL cap`);
  if (report?.interrupted) operationalNotes.push("The scan was interrupted; coverage is partial");

  return {
    schemaVersion: REPORT_SUMMARY_SCHEMA,
    assessmentType: audit ? "audit" : "scan",
    assessmentId: audit?.auditId ?? report?.auditId ?? null,
    scheduledPeriod: audit?.scheduledFor ?? null,
    coverage: {
      plannedPages: numberOrNull(report?.acceptedCount),
      assessedPages: numberOrNull(report?.scannedCount),
      plannedEvaluations: numberOrNull(report?.totalSubmitted),
      completedEvaluations: numberOrNull(report?.scannedCount),
      complete: !report?.interrupted &&
        Number(report?.skippedDueToTimeout ?? 0) === 0 &&
        Number(report?.skippedDueToPageCap ?? 0) === 0
    },
    engines,
    assessmentConfiguration: {
      fingerprintVersion: FINDING_FINGERPRINT_VERSION,
      remediationGroupingVersion: REMEDIATION_GROUPING_VERSION,
      engines: requestedEngines(report),
      browser: report?.scanContext?.browser ?? null,
      viewport: report?.scanContext?.viewport ?? null,
      colorScheme: report?.scanContext?.colorScheme ?? null,
      maxUrls: report?.scanUrlCap ?? null
    },
    metrics,
    comparison,
    advisories: {
      current: metrics.advisoryFindings,
      previous: previousMetrics?.advisoryFindings ?? null,
      change: previousMetrics?.advisoryFindings != null && metrics.advisoryFindings != null
        ? metrics.advisoryFindings - previousMetrics.advisoryFindings
        : null,
      patterns: advisoryPatterns(report).slice(0, 3)
    },
    history,
    highlights,
    operationalNotes,
    links: { html: htmlUrl, markdown: markdownUrl }
  };
}

export function summarizeReportMetrics(report) {
  return metricsFor(report);
}

/**
 * Previous completed, non-manual audits for one issue, oldest first.
 * It reads the durable manifests rather than guessing from publication times,
 * so retries and recovered checkpoints do not become extra weekly periods.
 */
export function loadAuditHistory({
  issueNumber,
  stateDir = "audit-state",
  reportsRoot = "reports",
  excludeAuditId = null,
  limit = 4
} = {}) {
  const issueDir = `${stateDir}/issue-${issueNumber}`;
  let entries = [];
  try {
    entries = readdirSync(issueDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `${issueDir}/${entry.name}/manifest.json`)
      .filter((path) => existsSync(path))
      .map((path) => {
        try { return JSON.parse(readFileSync(path, "utf8")); } catch { return null; }
      })
      .filter(Boolean);
  } catch {
    return [];
  }

  return entries
    .filter((audit) => audit.auditId !== excludeAuditId)
    .filter((audit) => audit.trigger !== "manual")
    .filter((audit) => audit.execution?.coverage === "complete")
    .filter((audit) => audit.publication?.status === "complete" && audit.publication?.reportPath)
    .sort((a, b) => String(a.scheduledFor).localeCompare(String(b.scheduledFor)))
    .slice(-Math.max(0, limit))
    .map((audit) => {
      const reportPath = audit.publication.reportPath.replace(/^\.?\//, "").replace(/report\.html$/, "report.json");
      try {
        return {
          period: audit.scheduledFor,
          auditId: audit.auditId,
          report: JSON.parse(readFileSync(reportPath, "utf8"))
        };
      } catch {
        return null;
      }
    })
    .filter(Boolean);
}

/**
 * Previous completed reports for a SCAN issue, oldest first. Unlike scheduled
 * audits there is no manifest history, so this reads the report artifacts and
 * excludes partial/interrupted scans.
 */
export function loadScanHistory({
  issueNumber,
  reportsRoot = "reports",
  excludeReportPath = null,
  before = null,
  limit = 4
} = {}) {
  const issueDir = `${reportsRoot}/issues/issue-${issueNumber}`;
  const excluded = excludeReportPath ? resolve(excludeReportPath) : null;
  let entries = [];
  try {
    entries = readdirSync(issueDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `${issueDir}/${entry.name}/report.json`)
      .filter((path) => existsSync(path))
      .filter((path) => !excluded || resolve(path) !== excluded)
      .map((path) => {
        try {
          const report = JSON.parse(readFileSync(path, "utf8"));
          const complete = !report.interrupted &&
            Number(report.skippedDueToTimeout ?? 0) === 0 &&
            Number(report.skippedDueToPageCap ?? 0) === 0;
          return complete ? { period: report.scannedAt ?? null, path, report } : null;
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
  const cutoff = before ? String(before) : null;
  return entries
    .filter((entry) => entry.period)
    .filter((entry) => !cutoff || String(entry.period) < cutoff)
    .sort((a, b) => String(a.period).localeCompare(String(b.period)))
    .slice(-Math.max(0, limit));
}
