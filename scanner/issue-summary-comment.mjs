/**
 * Concise GitHub issue comments rendered from the canonical report summary.
 * Both SCAN and AUDIT share this renderer and the same metric definitions.
 *
 * @module issue-summary-comment
 */

import { DEFAULT_TIME_ZONE, formatLocalTimestamp } from "./time-zone.mjs";
import { formatEngineInventory } from "./report-summary.mjs";

function escapeCell(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

function n(value) {
  return Number.isFinite(value) ? Number(value).toLocaleString("en-US") : "—";
}

function shortDate(iso, timeZone) {
  if (!iso) return "Unknown";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unknown";
  const year = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric" }).format(date);
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    month: "short",
    day: "numeric",
    ...(year !== new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric" }).format(new Date())
      ? { year: "numeric" }
      : {})
  }).format(date);
}

function previousEntry(summary) {
  const history = summary.history ?? [];
  return history.length > 1 ? history[history.length - 2] : null;
}

export function comparisonStatus(summary) {
  if (!summary.coverage?.complete) return "Incomplete";
  const comparison = summary.comparison ?? {};
  if (comparison.status === "baseline") return "Baseline assessment";
  if (comparison.status === "not-comparable") return "Not comparable";
  if (comparison.status !== "comparable") return "Partially comparable";
  if (comparison.newlyDetected > 0 && comparison.noLongerDetected > 0) return "Mixed change";
  if (comparison.newlyDetected > 0) return "Deteriorating";
  if (comparison.noLongerDetected > 0) return "Improving";
  return "Stable";
}

function statusSentence(summary) {
  const current = summary.metrics ?? {};
  const previous = previousEntry(summary)?.metrics ?? null;
  const opportunities = current.remediationOpportunities;
  if (!Number.isFinite(opportunities)) return "";
  if (previous && Number.isFinite(previous.remediationOpportunities) && summary.comparison?.status === "comparable") {
    const delta = opportunities - previous.remediationOpportunities;
    if (delta === 0) return `${n(opportunities)} remediation opportunities, unchanged from the previous assessment.`;
    if (delta < 0) return `${n(opportunities)} remediation opportunities, down from ${n(previous.remediationOpportunities)} last time.`;
    return `${n(opportunities)} remediation opportunities, up from ${n(previous.remediationOpportunities)} last time.`;
  }
  return `${n(opportunities)} remediation opportunities in this assessment.`;
}

function trendTable(summary, timeZone) {
  const history = (summary.history ?? []).slice(-4);
  if (history.length < 2) return [];
  const title = summary.assessmentType === "audit" ? "Weekly trend" : "Trend";
  const lines = [
    `| ${title} | ${history.map((entry) => shortDate(entry.period, timeZone)).join(" | ")} |`,
    `| --- | ${history.map(() => "---:").join(" | ")} |`
  ];
  const rows = [
    ["Remediation opportunities", "remediationOpportunities"],
    ["Reported occurrences", "reportedOccurrences"],
    ["Reflow risks", "reflowRisks"]
  ];
  for (const [label, key] of rows) {
    const values = history.map((entry) => entry.metrics?.[key]);
    if (values.every((value) => value === null || value === undefined)) continue;
    lines.push(`| ${label} | ${values.map((value) => n(value)).join(" | ")} |`);
  }
  return lines;
}

function changeBullets(summary) {
  const bullets = [];
  const comparison = summary.comparison ?? {};
  for (const change of comparison.engineVersionChanges ?? []) {
    bullets.push(
      `Engine update: ${change.name} ${change.from.join(", ")} → ${change.to.join(", ")}. ` +
      `${change.name} findings are excluded from the comparison.`
    );
  }
  if (comparison.status === "baseline") {
    bullets.push("This is the first comparable baseline; findings are not described as newly introduced.");
  } else if (comparison.status === "comparable") {
    if (comparison.newlyDetected > 0) bullets.push(`${n(comparison.newlyDetected)} finding(s) newly detected.`);
    if (comparison.noLongerDetected > 0) bullets.push(`${n(comparison.noLongerDetected)} finding(s) no longer detected; this is not a verified fix.`);
    if (comparison.newlyDetected === 0 && comparison.noLongerDetected === 0) {
      bullets.push("No individual finding changes were detected in the comparable scope.");
    }
  } else if (comparison.status === "partially-comparable") {
    const newCount = comparison.newlyDetected ?? 0;
    const goneCount = comparison.noLongerDetected ?? 0;
    if (newCount || goneCount) {
      bullets.push(`Within comparable engines: ${n(newCount)} newly detected, ${n(goneCount)} no longer detected.`);
    }
    if (comparison.limitations?.length) bullets.push(`Comparison limited: ${comparison.limitations.join("; ")}.`);
  } else if (comparison.limitations?.length) {
    bullets.push(`Comparison not available: ${comparison.limitations.join("; ")}.`);
  }
  if (summary.advisories?.change &&
    summary.comparison?.status !== "not-comparable" &&
    summary.comparison?.status !== "baseline") {
    const largest = summary.advisories.patterns?.[0];
    bullets.push(
      `Editorial/advisory findings ${summary.advisories.change > 0 ? "increased" : "decreased"} ` +
      `from ${n(summary.advisories.previous)} to ${n(summary.advisories.current)}; these are not WCAG failures.` +
      (largest ? ` Largest pattern: ${n(largest.count)} × ${largest.rule}.` : "")
    );
  }
  for (const note of summary.operationalNotes ?? []) bullets.push(note);
  return bullets;
}

function priorityBullets(summary) {
  const priorities = summary.highlights ?? [];
  const messages = priorities
    .filter((item) => item.category === "priority")
    .slice(0, 3)
    .map((item) => item.message);
  const advisory = summary.advisories?.patterns?.[0];
  if (advisory?.count) {
    messages.push(
      `Editorial advisory: ${n(advisory.count)} × ${advisory.rule} warrant review; this is not a WCAG failure.`
    );
  }
  return messages;
}

function linksLine(summary) {
  const links = [];
  if (summary.links?.html) links.push(`[HTML report](${summary.links.html})`);
  if (summary.links?.markdown) links.push(`[Markdown report](${summary.links.markdown})`);
  return links.length ? `**Reports:** ${links.join(" · ")}` : null;
}

export function renderAuditSummaryComment({
  summary,
  audit,
  marker,
  timeZone = audit?.timeZone ?? DEFAULT_TIME_ZONE
}) {
  const lines = [];
  if (marker) lines.push(marker);
  const auditLabel = audit?.trigger === "manual" ? "Accessibility audit" : "Weekly accessibility audit";
  lines.push(`### ${auditLabel} | ${shortDate(summary.scheduledPeriod ?? audit?.scheduledFor, timeZone)}`);
  lines.push("");
  lines.push(`**Status:** ${comparisonStatus(summary)}`);
  const sentence = statusSentence(summary);
  if (sentence) {
    lines.push("");
    lines.push(sentence);
  }
  const trend = summary.comparison?.status === "partial" || summary.comparison?.status === "partially-comparable" || summary.comparison?.status === "not-comparable"
    ? []
    : trendTable(summary, timeZone);
  if (trend.length) {
    lines.push("");
    lines.push(...trend);
  }
  const changes = changeBullets(summary);
  const late = audit?.completedAt && audit?.deadlineAt &&
    Date.parse(audit.completedAt) > Date.parse(audit.deadlineAt);
  if (late) changes.push("Completed after the target window.");
  if (changes.length) {
    lines.push("");
    lines.push("**Changes this week**");
    lines.push("");
    for (const bullet of changes) lines.push(`- ${bullet}`);
  }
  lines.push("");
  lines.push(
    `**Coverage:** ${n(summary.coverage.assessedPages)}/${n(summary.coverage.plannedPages)} pages, ` +
    `${summary.engines.filter((engine) => engine.executed).length}/${summary.engines.filter((engine) => engine.requested).length} engines.`
  );
  const engines = summary.engines.filter((engine) => engine.executed);
  if (engines.length) {
    lines.push(`**Engines:** ${formatEngineInventory(engines)}.`);
  }
  const reports = linksLine(summary);
  if (reports) {
    lines.push("");
    lines.push(reports);
  }
  lines.push("");
  lines.push("Automated findings are potential issues, not WCAG conformance. A finding no longer detected is not a verified fix.");
  return `${lines.join("\n")}\n`;
}

export function renderScanSummaryComment({
  summary,
  scanTitle,
  scannedAt,
  timeZone = DEFAULT_TIME_ZONE
}) {
  const lines = [];
  lines.push(`### Accessibility scan | ${shortDate(scannedAt, timeZone)}`);
  if (scanTitle) {
    lines.push("");
    lines.push(`**Site:** ${escapeCell(scanTitle)}`);
  }
  lines.push("");
  lines.push(`**Coverage:** ${n(summary.coverage.assessedPages)} of ${n(summary.coverage.plannedPages)} pages assessed.`);
  lines.push("");
  lines.push("| Assessment | Result |");
  lines.push("| --- | ---: |");
  lines.push(`| Remediation opportunities | ${n(summary.metrics.remediationOpportunities)} |`);
  lines.push(`| Reported occurrences | ${n(summary.metrics.reportedOccurrences)} |`);
  lines.push(`| Semantic findings | ${n(summary.metrics.semanticFindings)} |`);
  lines.push(`| Reflow risks | ${n(summary.metrics.reflowRisks)} |`);
  const trend = summary.comparison?.status === "partially-comparable" || summary.comparison?.status === "not-comparable"
    ? []
    : trendTable(summary, timeZone);
  if (trend.length) {
    lines.push("");
    lines.push(...trend);
  }
  const priorities = priorityBullets(summary);
  if (priorities.length) {
    lines.push("");
    lines.push("**Priority areas**");
    lines.push("");
    for (const bullet of priorities) lines.push(`- ${bullet}`);
  }
  const changes = changeBullets(summary).filter(
    (message) => !message.startsWith("This is the first comparable baseline")
  );
  if (changes.length) {
    lines.push("");
    for (const bullet of changes) lines.push(`- ${bullet}`);
  }
  const engines = summary.engines.filter((engine) => engine.executed);
  if (engines.length) {
    lines.push("");
    lines.push(`**Engines:** ${formatEngineInventory(engines)}.`);
  }
  const reports = linksLine(summary);
  if (reports) {
    lines.push("");
    lines.push(reports);
  }
  lines.push("");
  lines.push("Automated findings are potential issues, not WCAG conformance.");
  return `${lines.join("\n")}\n`;
}

export function renderSummaryDate(iso, timeZone = DEFAULT_TIME_ZONE) {
  return formatLocalTimestamp(iso, timeZone);
}
