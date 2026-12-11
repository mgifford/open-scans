/**
 * Scheduling-health summary.
 *
 * Rendered as a GitHub Actions job summary rather than a second dashboard
 * application: it is already accessible text, needs no client-side JavaScript,
 * and disappears with the run instead of becoming another surface to maintain.
 * A dedicated Pages dashboard remains a later phase.
 *
 * Status is always written as words. Nothing relies on colour alone.
 *
 * @module scheduling-health
 */

import { formatLocalTimestamp } from "./time-zone.mjs";

function escapeCell(value) {
  return String(value ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, " ")
    .trim();
}


function formatTimestamp(value, timeZone) {
  return formatLocalTimestamp(value, timeZone);
}

const MAX_ROWS = 40;

/**
 * @param {{
 *   generatedAt?: string,
 *   audits?: number,
 *   outstanding?: object[],
 *   dispatched?: object[],
 *   skipped?: object[],
 *   recovered?: object[]
 * }} plan
 * @param {{repository?: string, runUrl?: string, maxRows?: number}} [options]
 * @returns {string} Markdown
 */
export function renderSchedulingHealthMarkdown(plan = {}, {
  repository = process.env.GITHUB_REPOSITORY ?? "",
  runUrl = null,
  maxRows = MAX_ROWS,
  timeZone = "UTC"
} = {}) {
  const outstanding = Array.isArray(plan.outstanding) ? plan.outstanding : [];
  const dispatched = Array.isArray(plan.dispatched) ? plan.dispatched : [];
  const skipped = Array.isArray(plan.skipped) ? plan.skipped : [];
  const recovered = Array.isArray(plan.recovered) ? plan.recovered : [];
  const lines = [];

  lines.push("## Scheduling health");
  lines.push("");
  lines.push(
    `Known audits: ${Number(plan.audits ?? 0)}. Outstanding: ${outstanding.length}. ` +
    `Dispatched this run: ${dispatched.length}. Skipped: ${skipped.length}.`
  );
  if (runUrl) lines.push("");
  if (runUrl) lines.push(`[This dispatcher run](${runUrl})`);
  lines.push("");

  if (outstanding.length === 0) {
    lines.push("No outstanding audits. Every scheduled occurrence is complete or not yet due.");
  } else {
    lines.push("Outstanding audits, ordered by deadline. Status is text, not colour.");
    lines.push("");
    lines.push(`| Issue | Website | Scheduled (${timeZone}) | Deadline (${timeZone}) | Lifecycle | Coverage | Deadline | Recovery | Audit |`);
    lines.push("| --- | --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const audit of outstanding.slice(0, maxRows)) {
      const issueLink = repository
        ? `[#${escapeCell(audit.issueNumber)}](https://github.com/${repository}/issues/${escapeCell(audit.issueNumber)})`
        : `#${escapeCell(audit.issueNumber)}`;
      const website = audit.origin ? escapeCell(audit.origin) : "unknown";
      const coverage = audit.execution
        ? `${audit.execution.percentage}% (${audit.execution.completed}/${audit.execution.planned})`
        : "unknown";
      lines.push(
        `| ${issueLink} | ${website} | ${formatTimestamp(audit.scheduledFor, timeZone)} | ${formatTimestamp(audit.deadlineAt, timeZone)} | ` +
        `${escapeCell(audit.lifecycle)} | ${escapeCell(coverage)} | ${escapeCell(audit.deadline)} | ` +
        `${escapeCell(audit.recovery)} | \`${escapeCell(audit.auditId)}\` |`
      );
    }
    if (outstanding.length > maxRows) {
      lines.push("");
      lines.push(`${outstanding.length - maxRows} more outstanding audit(s) are not shown.`);
    }
  }

  if (recovered.length > 0) {
    lines.push("");
    lines.push("### State changes");
    lines.push("");
    for (const item of recovered) {
      const detail = item.reason ? `: ${escapeCell(item.reason)}` : "";
      lines.push(`- ${escapeCell(item.action)} \`${escapeCell(item.auditId)}\`${detail}`);
    }
  }

  if (skipped.length > 0) {
    lines.push("");
    lines.push("### Not dispatched");
    lines.push("");
    for (const item of skipped) {
      lines.push(`- Issue #${escapeCell(item.issueNumber)}: ${escapeCell(item.reason)}`);
    }
  }

  lines.push("");
  lines.push(
    "Execution coverage counts completed URL evaluations. It does not establish WCAG conformance."
  );
  return `${lines.join("\n")}\n`;
}
