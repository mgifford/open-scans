/**
 * Remediation backlog and issue-description exports (Phase 4).
 *
 * The exports are generated from the same remediation groups that render the
 * report. They do not rescan, call a model, or require authentication. Scanned
 * strings are treated as untrusted text and placed in indented code blocks
 * where they could otherwise be interpreted as Markdown/HTML.
 */

export const BACKLOG_SCHEMA_VERSION = "open-scans-remediation-backlog/1";

const ENGINE_LABELS = Object.freeze({
  axe: "axe",
  alfa: "ALFA",
  equalAccess: "Equal Access",
  accesslint: "AccessLint",
  sa11y: "Sa11y"
});

function pageList(group, limit = 10) {
  const pages = group.scope?.pageUrls ?? [];
  if (pages.length === 0) return ["Page inventory unavailable in this report."];
  const shown = pages.slice(0, limit);
  const lines = shown.map((url) => `- ${url}`);
  if (pages.length > limit) lines.push(`- …and ${pages.length - limit} more page(s). See the report backlog.`);
  return lines;
}

function indentBlock(value) {
  return String(value ?? "")
    .split("\n")
    .map((line) => `    ${line}`)
    .join("\n");
}

function wcagLines(group) {
  const wcag = group.standards?.wcag ?? [];
  if (wcag.length === 0) return ["- No verified WCAG mapping."];
  return wcag.map((item) => `- WCAG 2.2 SC ${item.criterion}${item.level ? ` (Level ${item.level})` : " (level unknown)"}`);
}

function memberLines(group) {
  const members = group.members ?? [];
  if (members.length === 0) return ["- No native rule member recorded."];
  return members.map((member) => (
    `- ${ENGINE_LABELS[member.engine] || member.engine}: ${member.displayRuleId} — ${member.priority?.level ?? "priority unknown"}; ` +
    `${member.scope?.distinctPageCount === null || member.scope?.distinctPageCount === undefined ? "page count unknown" : `${member.scope.distinctPageCount} page(s)`}; ` +
    `\`#${member.ruleAnchor}\``
  ));
}

function repairGuidanceLines(group) {
  const guidance = group.repairGuidance;
  if (!guidance) return [];
  if (guidance.status !== "matched") {
    return [
      "## Repair guidance",
      "",
      `Status: ${guidance.status}.`,
      guidance.reason || "No canonical repair reference was resolved for this group.",
      "",
      "No repair recommendation is asserted."
    ];
  }
  const canonical = guidance.canonicalReference || {};
  const technology = guidance.technologyContext || {};
  const lines = [
    "## Repair guidance",
    "",
    `Canonical reference: ${canonical.patternTitle || canonical.patternId} -> ${canonical.barrierTitle || canonical.barrierId}.`,
    ...((guidance.canonicalRequirements?.wcag ?? []).length
      ? [`Canonical pattern requirements: ${guidance.canonicalRequirements.wcag.map((item) => `WCAG ${item.id} (${item.relationship || "related"})`).join(", ")}.`, guidance.canonicalRequirements.note]
      : []),
    `Source: ${canonical.source || "ACCESSIBILITY.md"}, catalogue ${canonical.catalogueVersion || "unknown"}, commit ${String(canonical.sourceCommit || "").slice(0, 8)}; licence ${canonical.licence || "see source"}.`,
    `Technology context: ${guidance.technologyLabel || "Unknown"}; identity ${technology.identityStatus || "unknown"}; version ${technology.versionStatus || "unknown"}; component ownership ${technology.componentOwnershipStatus || "unknown"}.`,
    "",
    "Repair options:"
  ];
  for (const option of guidance.repairReferences ?? []) {
    lines.push(`- **${option.title}** (${option.applicability}; ${option.strategy || "strategy unknown"}).`);
    if (option.summary) lines.push(indentBlock(option.summary.trim()));
    if (option.applicabilityReason) lines.push(`  Applicability: ${option.applicabilityReason}`);
    for (const item of option.guidance ?? []) lines.push(`  - ${item}`);
    if ((option.limitations ?? []).length) lines.push(`  Limitations: ${option.limitations.join(" ")}`);
  }
  const plan = guidance.verificationPlan ?? {};
  lines.push("", "Verification plan (planned, not executed):");
  if ((plan.automated ?? []).length) lines.push(`- Automated: ${plan.automated.map((item) => `${item.engine} ${item.ruleId}`).join("; ")}.`);
  for (const item of plan.behavioral ?? []) lines.push(`- Interaction: ${item}`);
  for (const item of plan.manual ?? []) lines.push(`- Manual: ${item}`);
  for (const item of plan.assistiveTechnology ?? []) lines.push(`- Assistive technology: ${item}`);
  lines.push("- Record human outcomes in the report's manual assessment workspace; no outcome is prefilled.");
  if ((guidance.missingContext ?? []).length) lines.push("", `Missing context: ${guidance.missingContext.join(", ")}.`);
  if ((guidance.limitations ?? []).length) lines.push("", `Limitations: ${guidance.limitations.join(" ")}`);
  return lines;
}

/**
 * @param {object} group
 * @param {{issueNumber?: string|number, issueUrl?: string, scanTitle?: string, scannedAt?: string, targetLabel?: string}} reportMeta
 * @returns {string}
 */
export function renderIssueMarkdown(group, reportMeta = {}) {
  const priority = group.priority ?? {};
  const pages = pageList(group);
  const members = memberLines(group);
  const wcag = wcagLines(group);
  const actRules = (group.standards?.actRules ?? []).map((rule) => `- ACT ${rule.id}${rule.url ? ` — ${rule.url}` : ""}`);
  const roles = group.responsibilities?.displayNames ?? [];
  const reasons = priority.reasons ?? [];
  const steps = group.remediation?.verificationSteps ?? [];
  const examples = (group.examples ?? []).slice(0, 3);
  const issue = reportMeta.issueNumber != null ? `#${reportMeta.issueNumber}` : "unknown issue";
  const issueUrl = reportMeta.issueUrl ? ` (${reportMeta.issueUrl})` : "";
  const reportAnchor = `#${group.id}`;

  const evidenceLines = [
    `- Open Scans report: ${reportMeta.reportPath || "this report"} (anchor ${reportAnchor})`,
    `- Issue: ${issue}${issueUrl}`,
    reportMeta.scannedAt ? `- Scan date: ${reportMeta.scannedAt}` : null,
    reportMeta.targetLabel ? `- Target: ${reportMeta.targetLabel}` : null,
    `- Assessment status: automated finding; human verification pending.`,
    `- Priority model: ${priority.modelVersion ?? "unknown"} (${priority.status ?? "provisional"}); grouping model: ${group.groupingVersion ?? "unknown"}.`
  ].filter(Boolean);

  const guidanceLines = repairGuidanceLines(group);
  const exampleLines = [];
  for (const example of examples) {
    if (!example) continue;
    exampleLines.push(`### Representative evidence${example.url ? ` — ${example.url}` : ""}`);
    if (example.message) exampleLines.push(indentBlock(example.message));
    if (example.xpath) exampleLines.push(`XPath:\n${indentBlock(example.xpath)}`);
    if (example.html) exampleLines.push(`HTML:\n${indentBlock(example.html)}`);
  }

  return [
    "## Accessibility problem",
    "",
    group.actionTitle,
    "",
    "## User impact",
    "",
    group.userImpact?.description || "The automated evidence does not establish the practical user impact.",
    "",
    "## Recommended priority",
    "",
    `${priority.level ?? "unknown"}: ${priority.label ?? "unknown"} (provisional; human verification pending).`,
    "",
    reasons.length ? `Reasons:\n${reasons.map((reason) => `- ${reason}`).join("\n")}` : "Reasons: not recorded.",
    "",
    "## Affected pages and components",
    "",
    ...pages,
    "",
    `- Distinct reliable pages: ${group.scope?.distinctPageCount === null || group.scope?.distinctPageCount === undefined ? "unknown" : group.scope.distinctPageCount}`,
    `- Native observations: ${group.scope?.observationCount ?? "unknown"} (may overlap across engines; not a distinct-defect count)`,
    `- Shared-fix status: ${group.sharedFix?.status ?? "unknown"}${group.sharedFix?.status === "potential" ? " (hypothesis, not verified)" : ""}`,
    group.sharedFix?.candidates?.length ? `- Recorded pattern candidates: ${group.sharedFix.candidates.join(", ")}` : "- Recorded pattern candidates: none.",
    "",
    "## Applicable standard",
    "",
    ...wcag,
    ...(actRules.length ? ["", "ACT rules:", ...actRules] : []),
    "",
    "## Native evidence",
    "",
    ...members,
    "",
    "## Recommended remediation",
    "",
    group.remediation?.recommendation || "Review the affected element against the mapped criterion and the engine guidance; adapt the fix to the implementation.",
    "",
    "Generic rule guidance; the report does not know your source implementation.",
    "",
    ...guidanceLines,
    ...(guidanceLines.length ? [""] : []),
    "## Acceptance criteria",
    "",
    ...(steps.length ? steps.map((step) => `- [ ] ${step}`) : ["- [ ] Apply a context-appropriate fix.", "- [ ] Re-run the applicable automated check.", "- [ ] Verify with keyboard and assistive technology."]),
    "",
    "## Evidence",
    "",
    ...evidenceLines,
    "",
    ...(exampleLines.length ? ["## Example evidence", "", ...exampleLines] : [])
  ].join("\n").trim() + "\n";
}

/**
 * @param {object[]} groups
 * @param {object} reportMeta
 * @param {{generatedAt?: string}} [options]
 * @returns {object}
 */
export function buildRemediationBacklog(groups = [], reportMeta = {}, { generatedAt = new Date().toISOString() } = {}) {
  return {
    schemaVersion: BACKLOG_SCHEMA_VERSION,
    generatedAt,
    report: {
      issueNumber: reportMeta.issueNumber ?? null,
      issueUrl: reportMeta.issueUrl ?? null,
      scanTitle: reportMeta.scanTitle ?? null,
      scannedAt: reportMeta.scannedAt ?? null,
      target: reportMeta.targetLabel ?? null
    },
    priorityModelVersion: groups[0]?.priority?.modelVersion ?? null,
    groupingVersion: groups[0]?.groupingVersion ?? null,
    groups: groups.map((group) => ({
      id: group.id,
      familyKey: group.familyKey,
      title: group.actionTitle,
      priority: group.priority,
      userImpact: group.userImpact,
      standards: group.standards,
      responsibilities: group.responsibilities,
      scope: group.scope,
      sharedFix: group.sharedFix,
      remediation: group.remediation,
      repairGuidance: group.repairGuidance ?? null,
      members: group.members,
      evidenceRefs: group.evidenceRefs
    }))
  };
}

export function buildAllIssuesMarkdown(groups = [], reportMeta = {}) {
  return groups
    .map((group) => renderIssueMarkdown(group, reportMeta))
    .join("\n\n---\n\n");
}

export function toDataUri(content, mimeType) {
  return `data:${mimeType};charset=utf-8,${encodeURIComponent(String(content ?? ""))}`;
}
