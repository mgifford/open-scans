/**
 * GitHub issue status comment for one audit.
 *
 * One comment per audit, updated in place, instead of a new comment for every
 * attempt. The marker is the stable identity the workflow searches for:
 *
 *   <!-- open-scans-audit-status: AUDIT_ID -->
 *
 * The comment reports execution coverage as coverage, never as WCAG
 * conformance, and it never invents per-engine numbers that the checkpoint
 * does not have.
 *
 * @module audit-comment
 */

import { summariseAuditStatus } from "./scheduled-audit.mjs";
import { DEFAULT_TIME_ZONE, formatLocalTimestamp } from "./time-zone.mjs";

export function auditStatusMarker(auditId) {
  return `<!-- open-scans-audit-status: ${auditId} -->`;
}

function formatTimestamp(value, timeZone) {
  return formatLocalTimestamp(value, timeZone);
}

function statusHeadline(status, audit) {
  if (status.recovery === "not-applicable") return "Not run: invalid configuration";
  if (status.coverage === "complete") {
    if (audit?.publication?.status === "none") return "Scanning complete, publication retry pending";
    if (status.deadline === "completed-late") return "Complete, after the target window";
    return "Complete";
  }
  if (status.lifecycle === "finished" && status.coverage === "partial") {
    return "Finished with excluded URL evaluations";
  }
  if (status.recovery === "exhausted") return "Incomplete, recovery budget exhausted";
  if (status.coverage === "partial") {
    return status.deadline === "overdue"
      ? "Partial results available, past the target window"
      : "Partial results available";
  }
  if (status.recovery === "in-progress") return "Running";
  return status.deadline === "overdue" ? "Overdue, not started" : "Queued";
}

function escapeCell(value) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

/**
 * @param {{
 *   audit: object,
 *   status?: object,
 *   reportUrl?: string|null,
 *   runUrl?: string|null,
 *   repository?: string
 * }} options
 * @returns {string} Markdown comment body
 */
export function renderAuditStatusComment({
  audit,
  status = summariseAuditStatus(audit),
  reportUrl = null,
  runUrl = null,
  repository = process.env.GITHUB_REPOSITORY ?? ""
}) {
  const lines = [];
  const execution = status.execution ?? {};
  const engines = audit?.configuration?.engines ?? [];
  // Audits created before time-zone support used UTC midnights; do not
  // reinterpret their stored occurrences as local time.
  const timeZone = audit?.timeZone ?? "UTC";
  const manifestUrl = repository && audit?.auditId
    ? `https://github.com/${repository}/blob/main/audit-state/issue-${audit.issueNumber}/${String(audit.auditId).replace(/[:.]/g, "-")}/manifest.json`
    : null;

  lines.push(auditStatusMarker(audit.auditId));
  lines.push(`## ${escapeCell(audit.issueTitle || "Scheduled accessibility audit")}`);
  lines.push("");
  lines.push(`**Status:** ${statusHeadline(status, audit)}`);
  lines.push("");
  lines.push(`- Scheduled: ${formatTimestamp(audit.scheduledFor, timeZone)} (${timeZone})`);
  lines.push(`- Target completion: ${formatTimestamp(audit.deadlineAt, timeZone)} (${timeZone})`);
  lines.push(`- Audit: \`${escapeCell(audit.auditId)}\``);
  if (engines.length > 0) lines.push(`- Engines: ${engines.map((engine) => escapeCell(engine)).join(", ")}`);
  if (audit?.engineVersions && Object.keys(audit.engineVersions).length > 0) {
    lines.push(`- Engine versions: ${Object.entries(audit.engineVersions)
      .map(([engine, version]) => `${escapeCell(engine)} ${escapeCell(version ?? "unknown")}`)
      .join(", ")}`);
  }
  lines.push("");
  lines.push(
    `Execution coverage: ${execution.completed ?? 0} of ${execution.planned ?? 0} planned URL evaluations ` +
    `(${execution.percentage ?? 0}%).`
  );
  lines.push("");
  lines.push("| Dimension | Value |");
  lines.push("| --- | --- |");
  lines.push(`| Lifecycle | ${escapeCell(status.lifecycle)} |`);
  lines.push(`| Coverage outcome | ${escapeCell(status.coverage)} |`);
  lines.push(`| Deadline | ${escapeCell(status.deadline)} |`);
  lines.push(`| Recovery | ${escapeCell(status.recovery)} |`);
  lines.push(
    `| Attempts | ${escapeCell(audit?.execution?.attempts ?? 0)} of ${escapeCell(audit?.execution?.maxAttempts ?? 0)} |`
  );
  if (execution.excluded) lines.push(`| Excluded (out of scope) | ${escapeCell(execution.excluded)} |`);
  if (execution.reused) lines.push(`| Reused from checkpoint | ${escapeCell(execution.reused)} |`);
  if (audit?.execution?.notBefore && status.coverage !== "complete" && status.lifecycle !== "finished") {
    lines.push(`| Next retry not before | ${formatTimestamp(audit.execution.notBefore, timeZone)} |`);
  }
  lines.push("");

  if (audit?.engineCoverage && Object.keys(audit.engineCoverage).length > 0) {
    lines.push("### Engine execution");
    lines.push("");
    lines.push("| Engine | Planned | Completed | Retry pending | Unsupported |");
    lines.push("| --- | ---: | ---: | ---: | ---: |");
    for (const [engine, counts] of Object.entries(audit.engineCoverage)) {
      lines.push(
        `| ${escapeCell(engine)} | ${counts.planned} | ${counts.completed} | ` +
        `${counts.retryPending} | ${counts.unsupported} |`
      );
    }
    lines.push("");
  }

  const links = [];
  if (reportUrl) links.push(`[View the available accessibility findings](${reportUrl})`);
  if (runUrl) links.push(`[Workflow run](${runUrl})`);
  if (manifestUrl) links.push(`[Audit manifest](${manifestUrl})`);
  if (links.length > 0) {
    lines.push(links.join(" · "));
    lines.push("");
  }

  if (status.coverage !== "complete" && status.lifecycle !== "finished") {
    const remaining = Number.isFinite(Number(execution.pending))
      ? Number(execution.pending)
      : Math.max(
        0,
        Number(execution.planned ?? 0) -
        Number(execution.completed ?? 0) -
        Number(execution.failed ?? 0) -
        Number(execution.excluded ?? 0)
      );
    lines.push(
      `The audit is incomplete: ${remaining} URL evaluation(s) are still pending` +
      `${execution.failed ? ` and ${execution.failed} failed` : ""}. ` +
      "It will be resumed automatically while its recovery budget allows."
    );
    lines.push("");
  } else if (audit?.publication?.status === "none") {
    lines.push(
      "All planned URL evaluations completed, but no report was published yet. " +
      "Publication will be retried from the checkpoint without rescanning."
    );
    lines.push("");
  }

  lines.push(
    "Execution coverage counts completed URL evaluations. It does not establish WCAG conformance."
  );
  return `${lines.join("\n")}\n`;
}

/**
 * Find the audit comment in a list of issue comments.
 *
 * @param {Array<{id: number, body?: string}>} comments
 * @param {string} auditId
 * @returns {{id: number, body?: string}|null}
 */
export function findAuditStatusComment(comments, auditId) {
  return selectAuditStatusComments(comments, auditId).primary;
}

/**
 * Select the authoritative comment for an audit and any duplicates a
 * concurrent run may have created. The first comment is kept; the workflow
 * updates it and deletes the rest.
 */
export function selectAuditStatusComments(comments, auditId) {
  const marker = auditStatusMarker(auditId);
  const matches = (comments ?? []).filter((comment) => String(comment?.body ?? "").includes(marker));
  return {
    marker,
    primary: matches[0] ?? null,
    duplicates: matches.slice(1)
  };
}
