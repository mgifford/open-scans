/**
 * Remediation-first report views (Phase 1).
 *
 * These functions render semantic HTML from the existing report data. They do
 * not run scans, calculate evidence coverage, or mutate findings. The caller
 * passes already-derived groups and metrics; all scanned/rule text is escaped
 * before it reaches the document.
 */

import { PRIORITY_LABELS, PRIORITY_MODEL_VERSION } from "./remediation-priority.mjs";
import { renderIssueMarkdown, toDataUri } from "./remediation-export.mjs";

function pageCountText(group) {
  const count = group.scope.distinctPageCount;
  if (count === null) return "Unknown";
  return `${count} page${count === 1 ? "" : "s"}`;
}

function wcagText(group) {
  if (!group.standards.wcag.length) return "No verified WCAG mapping";
  return `WCAG 2.2 ${group.standards.wcag
    .slice(0, 3)
    .map((item) => `${item.criterion} (${item.level || "level unknown"})`)
    .join(", ")}`;
}

function rolesText(group) {
  return group.responsibilities.displayNames.length
    ? group.responsibilities.displayNames.join(", ")
    : "Not established";
}

function sharedText(group) {
  return group.sharedFix.status === "potential"
    ? "Potential shared fix"
    : "Not established";
}

const ENGINE_LABELS = Object.freeze({
  axe: "axe",
  alfa: "ALFA",
  equalAccess: "Equal Access",
  accesslint: "AccessLint",
  sa11y: "Sa11y"
});

function engineList(group) {
  return (group.engines ?? []).map((engine) => ENGINE_LABELS[engine] || engine).join(", ");
}

function evidenceRelationshipText(group) {
  if (group.evidenceRelationship === "semantic-grouping-across-engines") {
    return "Semantic group across engines. The engines may describe related observations, not a verified equivalent defect.";
  }
  if (group.evidenceRelationship === "semantic-grouping") {
    return "Semantic group of related rules from one engine. Equivalence of the underlying defects is not verified.";
  }
  return "";
}

function renderRepairGuidance(group, esc) {
  const guidance = group.repairGuidance;
  if (!guidance) return "";
  if (guidance.status !== "matched") {
    return `<details class="repair-guidance">
      <summary>Repair guidance unavailable</summary>
      <p>${esc(guidance.reason || "No canonical repair reference was resolved for this group.")}</p>
      <p class="data-note">No repair recommendation is asserted.</p>
    </details>`;
  }
  const canonical = guidance.canonicalReference || {};
  const technology = guidance.technologyContext || {};
  const options = guidance.repairReferences ?? [];
  const plan = guidance.verificationPlan ?? {};
  return `<details class="repair-guidance">
    <summary>Repair guidance and verification</summary>
    <p class="repair-source">Canonical reference: <strong>${esc(canonical.patternTitle || canonical.patternId)}</strong>
      → ${esc(canonical.barrierTitle || canonical.barrierId)}
      — ${esc(canonical.source)} catalogue ${esc(canonical.catalogueVersion)}, commit ${esc(String(canonical.sourceCommit || "").slice(0, 8))}.
      <span class="data-note">Licence: ${esc(canonical.licence || "see source")}.</span>
    </p>
    ${(guidance.canonicalRequirements?.wcag ?? []).length ? `<p><strong>Canonical pattern requirements:</strong> ${guidance.canonicalRequirements.wcag.map((item) => `WCAG ${esc(item.id)} (${esc(item.relationship || "related")})`).join(", ")}. <span class="data-note">${esc(guidance.canonicalRequirements.note)}</span></p>` : ""}
    <p><strong>Technology context:</strong> ${esc(guidance.technologyLabel || "Unknown")}.
      Identity: ${esc(technology.identityStatus || "unknown")};
      version: ${esc(technology.versionStatus || "unknown")};
      component ownership: ${esc(technology.componentOwnershipStatus || "unknown")}.
    </p>
    <h4>Repair options</h4>
    <ol class="repair-options">
      ${options.map((option) => `<li>
        <p><strong>${esc(option.title)}</strong>
          <span class="repair-applicability">${esc(option.applicability)}</span>
          <span class="data-note">${esc(option.strategy || "")}</span></p>
        ${option.summary ? `<p>${esc(option.summary)}</p>` : ""}
        ${option.applicabilityReason ? `<p class="data-note">${esc(option.applicabilityReason)}</p>` : ""}
        ${(option.guidance ?? []).length ? `<ul>${option.guidance.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : ""}
        ${(option.limitations ?? []).length ? `<p class="data-note">Limitations: ${option.limitations.map((item) => esc(item)).join(" ")}</p>` : ""}
      </li>`).join("")}
    </ol>
    <details class="repair-verification">
      <summary>Verification plan (planned, not executed)</summary>
      ${(plan.automated ?? []).length ? `<p><strong>Automated:</strong> ${plan.automated.map((item) => `${esc(item.engine)} ${esc(item.ruleId)}`).join("; ")}. ${esc(plan.note || "")}</p>` : ""}
      ${(plan.behavioral ?? []).length ? `<p><strong>Interaction checks:</strong></p><ul>${plan.behavioral.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : ""}
      ${(plan.manual ?? []).length ? `<p><strong>Manual checks:</strong></p><ul>${plan.manual.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : ""}
      ${(plan.assistiveTechnology ?? []).length ? `<p><strong>Assistive-technology checks:</strong></p><ul>${plan.assistiveTechnology.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>` : ""}
      <p><a href="#manual-assessment">Record human verification in the manual assessment workspace</a>. ${esc(plan.localAssessment?.note || "")}</p>
    </details>
    ${(guidance.missingContext ?? []).length ? `<p class="data-note">Missing context: ${guidance.missingContext.map((item) => esc(item)).join(", ")}.</p>` : ""}
    ${(guidance.limitations ?? []).length ? `<p class="data-note">Limitations: ${guidance.limitations.map((item) => esc(item)).join(" ")}</p>` : ""}
  </details>`;
}

function renderMemberEvidence(group, esc) {
  const members = group.members ?? [];
  if (members.length === 0) return "";
  const relationshipNote = evidenceRelationshipText(group);
  return `<details class="member-evidence">
    <summary>Supporting native rules (${members.length})</summary>
    <ul>
      ${members.map((member) => `<li><a href="#${esc(member.ruleAnchor)}">${esc(ENGINE_LABELS[member.engine] || member.engine)}: ${esc(member.displayRuleId)}</a>
        — ${esc(member.priority?.level || "unknown")}; ${member.scope?.distinctPageCount === null || member.scope?.distinctPageCount === undefined ? "page count unknown" : esc(`${member.scope.distinctPageCount} page${member.scope.distinctPageCount === 1 ? "" : "s"}`)}</li>`).join("")}
    </ul>
${relationshipNote ? `<p class="data-note">${esc(relationshipNote)}</p>` : ""}
  </details>`;
}

function priorityBadge(group, esc) {
  const level = group.priority.level;
  return `<span class="priority-badge priority-${esc(level.toLowerCase())}">${esc(level)}</span>
    <span class="priority-label">${esc(PRIORITY_LABELS[level] || group.priority.label)}</span>
    <span class="provisional-status">Provisional</span>`;
}

/**
 * @param {object} overview
 * @param {string} overview.scanTitle
 * @param {string|null} overview.siteUrl
 * @param {string|null} overview.issueUrl
 * @param {string|number|null} overview.issueNumber
 * @param {string} overview.isoDate
 * @param {string} overview.formattedDate
 * @param {string} overview.targetLabel
 * @param {number|null} overview.reliablePages
 * @param {number|null} overview.acceptedPages
 * @param {number|null} overview.notReliablePages
 * @param {number|null} overview.priorityP0
 * @param {number|null} overview.priorityP1
 * @param {number|null} overview.sharedFixCount
 * @param {string} overview.changesSummary
 * @param {string} overview.reliabilityNoteHtml
 * @param {Array<[string,string]>} overview.navEntries
 * @param {string} overview.scanContextHtml
 * @param {string} overview.modeSummaryHtml
 * @param {string} overview.themePreferenceHtml
 * @param {(value: any) => string} esc
 */
export function renderOverviewHeader(overview, esc) {
  const reliable = overview.reliablePages === null
    ? "Unavailable"
    : `${overview.reliablePages}${overview.acceptedPages !== null ? ` of ${overview.acceptedPages}` : ""}`;
  const notReliable = overview.notReliablePages === null ? "Unknown" : String(overview.notReliablePages);
  const p0 = overview.priorityP0 === null ? "Unavailable" : String(overview.priorityP0);
  const p1 = overview.priorityP1 === null ? "Unavailable" : String(overview.priorityP1);
  const shared = overview.sharedFixCount === null ? "Unavailable" : String(overview.sharedFixCount);
  const site = overview.siteUrl
    ? `<p class="report-site-url"><a href="${esc(overview.siteUrl)}" target="_blank" rel="noopener noreferrer">${esc(overview.siteUrl)}</a></p>`
    : "";
  const issue = overview.issueUrl
    ? `<a href="${esc(overview.issueUrl)}" target="_blank" rel="noopener noreferrer">#${esc(overview.issueNumber ?? "unknown")}</a>`
    : "Unavailable";

  return `<header class="report-header">
    <div class="report-header-main">
      <p class="report-eyebrow">Open Scans accessibility report</p>
      <h1>Accessibility findings: ${esc(overview.scanTitle)}</h1>
      ${site}
      <p class="report-metadata">
        Scan date: <time datetime="${esc(overview.isoDate)}">${esc(overview.formattedDate)}</time>
        · ${esc(overview.targetLabel)}
      </p>
      ${overview.enginesText ? `<p class="report-engines"><strong>Engines:</strong> ${esc(overview.enginesText)}</p>` : ""}

      ${overview.canonicalMetrics ? `<dl class="scan-summary canonical-summary">
        <div>
          <dt>Remediation opportunities</dt>
          <dd>${overview.canonicalMetrics.remediationOpportunities == null ? "Unavailable" : Number(overview.canonicalMetrics.remediationOpportunities).toLocaleString("en-US")}</dd>
        </div>
        <div>
          <dt>Reported occurrences</dt>
          <dd>${overview.canonicalMetrics.reportedOccurrences == null ? "Unavailable" : Number(overview.canonicalMetrics.reportedOccurrences).toLocaleString("en-US")}</dd>
        </div>
        <div>
          <dt>Editorial advisories</dt>
          <dd>${overview.canonicalMetrics.advisoryFindings == null ? "Unavailable" : Number(overview.canonicalMetrics.advisoryFindings).toLocaleString("en-US")}</dd>
        </div>
      </dl>` : ""}

      <dl class="scan-summary">
        <div>
          <dt>Pages reliably assessed</dt>
          <dd>${reliable}</dd>
        </div>
        <div>
          <dt>Potential task blockers</dt>
          <dd>${p0}</dd>
        </div>
        <div>
          <dt>Significant barriers</dt>
          <dd>${p1}</dd>
        </div>
        <div>
          <dt>Potential shared fixes</dt>
          <dd>${shared}</dd>
        </div>
      </dl>

      <p class="assessment-limitation" role="note">
        Automated findings alone cannot establish accessibility or WCAG conformance. They are potential
        accessibility issues, not a complete assessment. More reported findings do not necessarily indicate
        better testing. Some findings require human review, and some may be advisories or incorrect results.
        <a href="#assessment-coverage">Understand assessment coverage</a>.
      </p>

      <p class="changes-summary">${overview.changesSummary}</p>
      ${overview.reliabilityNoteHtml}

      <nav class="toc" aria-labelledby="toc-heading">
        <h2 id="toc-heading">Report sections</h2>
        <ul>
          ${overview.navEntries.map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join("\n          ")}
        </ul>
      </nav>
    </div>
    ${overview.themePreferenceHtml}
  </header>

  <details class="scan-details">
    <summary>Scan details and context</summary>
    <div class="meta">
      <span><strong>Issue:</strong> ${issue}</span>
      <span><strong>Scan date:</strong> ${esc(overview.formattedDate)}</span>
      <span><strong>Pages not reliably assessed:</strong> ${esc(notReliable)}</span>
      ${overview.scanContextHtml}
    </div>
    ${overview.modeSummaryHtml}
  </details>`;
}

/**
 * @param {object[]} groups Selected priority groups
 * @param {{totalCount: number, limit: number}} options
 * @param {(value: any) => string} esc
 */
export function renderPriorityFixes(groups, { totalCount = 0, limit = 5 } = {}, esc) {
  if (!groups.length) {
    return `<section id="priority-fixes" class="remediation-workspace" aria-labelledby="priority-fixes-heading">
      <h2 id="priority-fixes-heading" class="section-heading" tabindex="-1">Start here: priority fixes</h2>
      <p class="empty-state"><strong>No reliable automated findings were available for a priority list.</strong>
      This is not evidence that the site is accessible. Review the assessment coverage and manual
      testing guidance below before drawing conclusions.</p>
    </section>`;
  }

  const items = groups.map((group) => {
    const titleId = `priority-title-${group.id}`;
    return `<article class="priority-fix" id="priority-${esc(group.id)}" aria-labelledby="${esc(titleId)}">
      <header class="priority-fix-header">
        <p class="priority-line">${priorityBadge(group, esc)}</p>
        <h3 id="${esc(titleId)}"><a href="#${esc(group.ruleAnchor)}">${esc(group.actionTitle)}</a></h3>
        <p class="priority-lead">${esc(pageCountText(group))} · Reported by ${esc(engineList(group))}</p>
        <p class="priority-actions">
          <a href="#${esc(group.ruleAnchor)}">Open evidence and affected pages</a>
          <span aria-hidden="true">·</span>
          <a href="#${esc(group.id)}">Issue template</a>
        </p>
      </header>
      <details class="priority-more">
        <summary>Details, user impact and verification</summary>
        <p class="technical-title">${esc(group.technicalTitle)}</p>
        <p class="user-impact">${esc(group.userImpact.description)}</p>
${renderRepairGuidance(group, esc)}
        <dl class="finding-summary">
          <div><dt>Affected pages</dt><dd>${esc(pageCountText(group))}</dd></div>
          <div><dt>Primary responsibility</dt><dd>${esc(rolesText(group))}</dd></div>
          <div><dt>Standard</dt><dd>${esc(wcagText(group))}</dd></div>
          <div><dt>Shared fix</dt><dd>${esc(sharedText(group))}</dd></div>
        </dl>
        <p class="priority-reasons"><strong>Why this priority:</strong> ${esc(group.priority.reasons.join("; "))}.</p>
        <details class="fix-guidance">
          <summary>Recommended fix and verification</summary>
          <p>${esc(group.remediation.recommendation)}</p>
          <p class="data-note">Generic rule guidance; adapt it to the implementation and verify it in context.</p>
          ${group.remediation.verificationSteps.length ? `<h4>Verify the fix</h4><ol>${group.remediation.verificationSteps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>` : ""}
        </details>
        ${renderMemberEvidence(group, esc)}
        <p class="finding-actions"><a href="#${esc(group.ruleAnchor)}">Supporting evidence for this finding</a> · <a href="#${esc(group.id)}">Permalink and issue template</a></p>
      </details>
    </article>`;
  }).join("\n");

  return `<section id="priority-fixes" class="remediation-workspace" aria-labelledby="priority-fixes-heading">
    <div class="section-heading">
      <h2 id="priority-fixes-heading" tabindex="-1">Start here: priority fixes</h2>
      <a href="#priority-fixes" class="anchor-link" aria-label="Link to Priority fixes section"><span aria-hidden="true">#</span></a>
    </div>
    <p class="section-intro">
      The first ${groups.length} of ${totalCount} actionable groups. Start with the evidence link
      for each; details are available but not required to begin.
    </p>
    ${items}
    <p class="finding-actions"><a href="#remediation-backlog">See all ${totalCount} actionable remediation groups</a>. Native evidence, including findings from unreliable pages, remains in All findings.</p>
    ${renderPriorityModel(esc)}
  </section>`;
}

export function renderPriorityModel(esc) {
  return `<details class="priority-model" id="priority-model">
    <summary>How these priorities are assigned (model ${esc(PRIORITY_MODEL_VERSION)})</summary>
    <p>Recommended priority is separate from native engine severity. Model ${esc(PRIORITY_MODEL_VERSION)}
    is provisional, rule-based and explainable. It considers:</p>
    <ul>
      <li>whether native rule metadata marks a potential task-blocking pattern;</li>
      <li>the mapped WCAG level (A, AA, AAA or best practice);</li>
      <li>whether the rule directly affects an interactive control or navigation;</li>
      <li>the number of distinct affected pages, used as a tie-breaker rather than the main factor.</li>
    </ul>
    <p><strong>P0</strong> potential task blocker; <strong>P1</strong> significant barrier;
    <strong>P2</strong> planned remediation; <strong>P3</strong> additional improvement.
    AAA and best-practice findings are opportunities, not AA failures. A human assessment can
    override any recommendation, with provenance. No automated finding is a verified defect.</p>
  </details>`;
}

/**
 * @param {object[]} groups Shared-fix candidates
 * @param {{limit: number, hasPatternInventory: boolean}} options
 * @param {(value: any) => string} esc
 */
export function renderSharedFixes(groups, { limit = 5, hasPatternInventory = false } = {}, esc) {
  const inventoryLink = hasPatternInventory
    ? `<p><a href="#section-patterns">Review the detailed pattern and container inventory</a>.</p>`
    : `<p class="data-note">A detailed pattern and container inventory was not included in this report profile.</p>`;

  if (!groups.length) {
    return `<section id="shared-fixes" class="remediation-workspace" aria-labelledby="shared-fixes-heading">
      <h2 id="shared-fixes-heading" class="section-heading" tabindex="-1">Fix once, improve many pages</h2>
      <p class="empty-state">No repeated finding pattern was identified in this scan.
      That does not prove there is no shared component, template or design-token problem.</p>
      ${inventoryLink}
    </section>`;
  }

  const items = groups.map((group) => `<article class="shared-fix">
    <h3>Investigate ${esc(group.actionTitle)} across ${esc(pageCountText(group))}</h3>
    <p>${esc(group.userImpact.description)}</p>
    <p class="group-members">Reported by ${esc(engineList(group))} · ${ (group.members ?? []).length } native rule${(group.members ?? []).length === 1 ? "" : "s"}</p>
    <dl class="finding-summary">
      <div><dt>Detected patterns</dt><dd>${group.sharedFix.candidates.length ? esc(group.sharedFix.candidates.join(", ")) : "No pattern identifier recorded"}</dd></div>
      <div><dt>Likely responsibility</dt><dd>${esc(rolesText(group))}</dd></div>
      <div><dt>Evidence status</dt><dd>Potential shared component problem; not verified.</dd></div>
    </dl>
    <p><a href="#${esc(group.ruleAnchor)}">See representative evidence</a> · <a href="#${esc(group.id)}">Open issue template</a></p>
  </article>`).join("\n");

  return `<details id="shared-fixes" class="remediation-workspace secondary-section">
    <summary class="secondary-summary">
      <h2 id="shared-fixes-heading" class="section-heading" tabindex="-1">Fix once, improve many pages <span class="secondary-count">${groups.length} opportunit${groups.length === 1 ? "y" : "ies"}</span></h2>
    </summary>
    <p class="section-intro">
      Hypotheses from repeated native findings across distinct pages, not verified common
      source-code defects. Investigate these together when the evidence supports it.
    </p>
    ${items}
    ${inventoryLink}
  </details>`;
}

/**
 * @param {object[]} groups AAA/best-practice groups
 * @param {{limit: number}} options
 * @param {(value: any) => string} esc
 */
export function renderBeyondAa(groups, { limit = 5 } = {}, esc) {
  if (!groups.length) {
    return `<section id="improvements" class="remediation-workspace" aria-labelledby="improvements-heading">
      <h2 id="improvements-heading" class="section-heading" tabindex="-1">Beyond WCAG 2.2 AA</h2>
      <p class="empty-state">No AAA or best-practice findings were detected by the automated engines.
      Automated coverage of AAA is limited, so this is not a claim that AAA is met.</p>
    </section>`;
  }

  const items = groups.map((group) => `<article class="improvement">
    <h3><a href="#${esc(group.ruleAnchor)}">${esc(group.actionTitle)}</a></h3>
    <p class="improvement-meta">${esc(wcagText(group))} · ${esc(pageCountText(group))} · ${esc(rolesText(group))}</p>
    <p>${esc(group.userImpact.description)}</p>
  </article>`).join("\n");

  return `<details id="improvements" class="remediation-workspace secondary-section">
    <summary class="secondary-summary">
      <h2 id="improvements-heading" class="section-heading" tabindex="-1">Beyond WCAG 2.2 AA <span class="secondary-count">${groups.length} opportunit${groups.length === 1 ? "y" : "ies"}</span></h2>
    </summary>
    <p class="section-intro">
      High-impact AAA and best-practice opportunities. These are not AA conformance failures;
      automated evidence cannot establish that an AAA criterion is met or failed in general.
    </p>
    ${items}
  </details>`;
}

/**
 * Editorial/semantic advisories grouped by native rule. These are not WCAG
 * failure counts and are not added to remediation opportunities.
 */
export function renderAdvisories({ patterns = [], change = null, hasNativeWarnings = false } = {}, esc = String) {
  if (!patterns.length) return "";
  const rows = patterns.slice(0, 8).map((pattern) => `<tr>
    <th scope="row">${esc(pattern.rule)}</th>
    <td>${esc(pattern.engine ?? "Sa11y")}</td>
    <td>${Number(pattern.count ?? 0).toLocaleString("en-US")}</td>
    <td>${esc(pattern.message ?? "")}</td>
  </tr>`).join("\n");
  const changeText = Number.isFinite(change) && change !== 0
    ? `Advisory instances ${change > 0 ? "increased" : "decreased"} by ${Math.abs(change).toLocaleString("en-US")} since the previous comparable assessment.`
    : "";
  return `<section id="advisories" class="remediation-workspace" aria-labelledby="advisories-heading">
    <div class="section-heading">
      <h2 id="advisories-heading" tabindex="-1">Editorial, semantic and usability advisories</h2>
      <a href="#advisories" class="anchor-link" aria-label="Link to Advisories section"><span aria-hidden="true">#</span></a>
    </div>
    <p class="section-intro">
      Native engine warnings and suggestions that need human judgment. They are not counted as
      WCAG failures or remediation opportunities, and an unchanged pattern is not repeated as a
      new issue. ${esc(changeText)}
      ${hasNativeWarnings ? 'Raw rule-level warning evidence remains in <a href="#engine-warnings">native warning evidence</a> below.' : ""}
    </p>
    <div class="table-wrapper">
      <table class="common-issues-table">
        <caption>Advisory patterns grouped by native rule</caption>
        <thead><tr><th scope="col">Rule</th><th scope="col">Engine</th><th scope="col">Instances</th><th scope="col">Example message</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </section>`;
}

/**
 * @param {Array<{label: string, rules: string[], pages: number|null, recommendation: string, anchor: string}>} priorities
 * @param {(value: any) => string} esc
 */
export function renderManualPriorities(priorities, esc) {
  if (!priorities.length) {
    return `<div class="manual-priorities">
      <h3>What should I test manually next?</h3>
      <p>No category-specific manual-testing priority could be derived from the automated findings.
      Use the guided procedures below; automation alone cannot establish conformance.</p>
    </div>`;
  }

  const rows = priorities.map((item) => `<tr>
    <th scope="row">${esc(item.label)}<br><span class="data-note">${esc(item.rules.slice(0, 3).join(", "))}</span></th>
    <td>${esc(item.recommendation)}</td>
    <td>${item.pages === null ? "Unknown" : esc(`${item.pages} page${item.pages === 1 ? "" : "s"}`)}</td>
    <td><a href="${esc(item.anchor)}">Open procedure</a></td>
  </tr>`).join("\n");

  return `<div class="manual-priorities">
    <h3>What should I test manually next?</h3>
    <p>These priorities are derived from components and rules observed in this scan. They are not a
    substitute for a full manual assessment.</p>
    <div class="table-wrapper" role="region" aria-label="Recommended manual testing priorities" tabindex="0">
      <table>
        <caption>Manual testing priorities derived from the automated findings</caption>
        <thead><tr><th scope="col">Observed pattern</th><th scope="col">Recommended assessment</th><th scope="col">Affected pages</th><th scope="col">Procedure</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
}


function uniqueValues(values) {
  return [...new Set(values.filter(Boolean))];
}

function backlogLevels(group) {
  const levels = uniqueValues((group.standards?.wcag ?? []).map((item) => item.level));
  return levels.length ? levels : ["unmapped"];
}

function renderBacklogFilters(groups, esc) {
  const roles = uniqueValues(groups.flatMap((group) => group.responsibilities?.displayNames ?? [])).sort();
  const priorities = ["P0", "P1", "P2", "P3"].filter((level) => groups.some((group) => group.priority.level === level));
  const pages = uniqueValues(groups.flatMap((group) => group.scope?.pageUrls ?? [])).sort();
  const levelOptions = ["A", "AA", "AAA", "best-practice", "unmapped"];
  return `<form id="remediation-filters" class="filters remediation-filters js-only" role="search" aria-label="Filter the remediation backlog">
    <div class="filter-group">
      <label for="filter-responsibility" class="filter-label">Responsibility</label>
      <select id="filter-responsibility">
        <option value="">All responsibilities</option>
        ${roles.map((role) => `<option value="${esc(role)}">${esc(role)}</option>`).join("")}
      </select>
    </div>
    <div class="filter-group">
      <label for="filter-priority" class="filter-label">Priority</label>
      <select id="filter-priority">
        <option value="">All priorities</option>
        ${priorities.map((level) => `<option value="${esc(level)}">${esc(level)} — ${esc(PRIORITY_LABELS[level])}</option>`).join("")}
      </select>
    </div>
    <div class="filter-group">
      <label for="filter-wcag-level" class="filter-label">WCAG level</label>
      <select id="filter-wcag-level">
        <option value="">All levels</option>
        ${levelOptions.map((level) => `<option value="${esc(level)}">${esc(level === "unmapped" ? "No verified mapping" : level)}</option>`).join("")}
      </select>
    </div>
    <div class="filter-group">
      <label for="filter-shared" class="filter-label">Shared fix</label>
      <select id="filter-shared">
        <option value="">All groups</option>
        <option value="potential">Potential shared fix</option>
        <option value="unknown">No shared-fix signal</option>
      </select>
    </div>
    <div class="filter-group">
      <label for="filter-page" class="filter-label">Affected page</label>
      <select id="filter-page">
        <option value="">All pages</option>
        ${pages.map((url) => `<option value="${esc(url)}">${esc(url.length > 90 ? `${url.slice(0, 87)}…` : url)}</option>`).join("")}
      </select>
    </div>
    <button class="btn btn-clear" type="reset">Clear filters</button>
    <span id="remediation-filter-count" class="filter-count-text" role="status" aria-live="polite" aria-atomic="true">Showing ${groups.length} of ${groups.length} remediation groups.</span>
    <noscript><p class="data-note">Filters require JavaScript. All remediation groups are listed below.</p></noscript>
  </form>`;
}

function renderBacklogGroup(group, { reportMeta = {} } = {}, esc) {
  const markdown = renderIssueMarkdown(group, reportMeta);
  const markdownUri = toDataUri(markdown, "text/markdown");
  const roles = (group.responsibilities?.displayNames ?? []).join("|");
  const pages = (group.scope?.pageUrls ?? []).join("|");
  const levels = backlogLevels(group).join("|");
  const shared = group.sharedFix?.status ?? "unknown";
  const pageText = group.scope?.distinctPageCount === null || group.scope?.distinctPageCount === undefined
    ? "Page count unknown"
    : `${group.scope.distinctPageCount} page${group.scope.distinctPageCount === 1 ? "" : "s"}`;
  return `<article class="backlog-group" id="${esc(group.id)}" data-priority="${esc(group.priority.level)}" data-roles="${esc(roles)}" data-wcag="${esc(levels)}" data-shared="${esc(shared)}" data-pages="${esc(pages)}">
    <header class="backlog-group-header">
      <p class="priority-line">${priorityBadge(group, esc)}</p>
      <h3><a href="#priority-${esc(group.id)}">${esc(group.actionTitle)}</a></h3>
      <p class="backlog-meta">${esc(pageText)} · ${esc(roles.replaceAll("|", ", ") || "Responsibility not established")} · ${esc(shared === "potential" ? "Potential shared fix" : "No shared-fix signal")}</p>
    </header>
    <p>${esc(group.userImpact.description)}</p>
${renderRepairGuidance(group, esc)}
    <p class="finding-actions"><a href="#${esc(group.ruleAnchor)}">Native evidence</a> · <a href="#${esc(group.id)}">Permalink</a></p>
    <details class="issue-export">
      <summary>Markdown issue and export</summary>
      <label class="visually-hidden" for="issue-md-${esc(group.id)}">Markdown issue description for ${esc(group.actionTitle)}</label>
      <textarea id="issue-md-${esc(group.id)}" readonly rows="14">${esc(markdown)}</textarea>
      <div class="export-actions">
        <a download="open-scans-${esc(group.id)}.md" href="${esc(markdownUri)}">Download .md</a>
        <button class="btn js-only" type="button" data-copy-target="issue-md-${esc(group.id)}">Copy Markdown</button>
      </div>
    </details>
  </article>`;
}

export function renderRemediationBacklog(groups, { reportMeta = {}, downloads = {} } = {}, esc) {
  if (!groups.length) {
    return `<section id="remediation-backlog" class="remediation-workspace" aria-labelledby="remediation-backlog-heading">
      <h2 id="remediation-backlog-heading" class="section-heading" tabindex="-1">Remediation backlog</h2>
      <p class="empty-state">No actionable remediation groups are available. This is not evidence that the site is accessible.</p>
    </section>`;
  }

  const cards = groups.map((group) => renderBacklogGroup(group, { reportMeta }, esc)).join("\n");
  const downloadLinks = `<div class="backlog-downloads">
    <a download="open-scans-remediation-backlog.json" href="${esc(downloads.jsonUri || "")}">Download remediation backlog (JSON)</a>
    <button class="btn js-only" type="button" id="download-all-issues">Download all issues (Markdown)</button>
    <noscript><p class="data-note">The all-issues bundle needs JavaScript. Each group's Markdown download works without it.</p></noscript>
  </div>`;

  return `<details id="remediation-backlog" class="remediation-workspace secondary-section">
    <summary class="secondary-summary">
      <h2 id="remediation-backlog-heading" class="section-heading" tabindex="-1">Remediation backlog <span class="secondary-count">${groups.length} groups</span></h2>
    </summary>
    <p class="section-intro">
      Secondary reference: one row per semantic remediation group. Filter, copy a Markdown issue,
      or download the backlog. Native evidence remains the source of truth.
    </p>
    ${downloadLinks}
    ${renderBacklogFilters(groups, esc)}
    <div id="remediation-backlog-list">
      ${cards}
    </div>
  </details>`;
}
