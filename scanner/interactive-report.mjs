import { ROLES, SEVERITY, wcagScUrl, getDisabilitiesFromScs, getFpsData, FPS_SOURCES } from "./rule-metadata.mjs";
import { groupReviewItems } from "./failure-policy.mjs";
import { formatAlfaRule } from "./alfa-rule-metadata.mjs";
import { getActRuleIds } from "./act-mapping.mjs";
import { getEqualAccessRuleName } from "./equalaccess-rule-metadata.mjs";
import { buildScanContext, formatViewportSummary, formatViewportToken } from "../scan-context.js";
import { renderCorrelationHtml } from "./correlation-report.mjs";
import { formatEngineInventory } from "./report-summary.mjs";
import { renderActCoverageHtml } from "./act-coverage.mjs";
import { loadCatalogue } from "./assessment/catalogue.mjs";
import { buildAssessmentCoverage, buildReportIdentity } from "./assessment/coverage.mjs";
import {
  ASSESSMENT_CSS,
  renderAssessmentCoverage,
  renderAssessmentWorkspace,
  renderMissingAssessmentNotice,
  renderAssessmentContextScript,
  renderAssessmentNoScript
} from "./assessment/render.mjs";
import { renderAssessmentRuntimeScript } from "./assessment/bundle.mjs";
import { ASSESSMENT_SCHEMA_VERSION } from "./assessment/records.mjs";
import { slugify } from "./slug.mjs";
import {
  buildRemediationGroups,
  summarizeRemediationGroups,
  selectPriorityGroups,
  selectSharedFixGroups,
  selectBeyondAaGroups,
  getActionTitle
} from "./remediation-priority.mjs";
import {
  renderOverviewHeader,
  renderPriorityFixes,
  renderSharedFixes,
  renderAdvisories,
  renderBeyondAa,
  renderManualPriorities,
  renderRemediationBacklog
} from "./remediation-view.mjs";
import { buildRemediationBacklog, toDataUri } from "./remediation-export.mjs";
import { buildTechnologyContextMap, getTechnologyContextForPages } from "./technology-context.mjs";
import { loadRepairKnowledge, resolveRepairGuidance } from "./repair-guidance.mjs";
import { readFileSync } from "node:fs";
import { renderThemePreferenceHtml } from "./preferences.mjs";
import { describeContrastPreference, renderContrastPreferenceHtml } from "./contrast-preference.mjs";
import { summarizeEvidence } from "./evidence-model.mjs";
import { renderHistoryHtml } from "./history-compare.mjs";
import { renderUserPreferenceEvidenceHtml } from "./user-preference-report.mjs";
import {
  REPORT_EVIDENCE_CSS,
  renderEvidenceSummaryHtml,
  renderFindingVolumeHtml
} from "./report-evidence.mjs";

// Inline the client script so every report stays a self-contained file.
const SITE_PREFERENCES_SCRIPT = readFileSync(
  new URL("../site-preferences.js", import.meta.url),
  "utf8"
);

/**
 * Escape a string for safe inclusion in HTML.
 * @param {string|null|undefined} text
 * @returns {string}
 */
function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function decodeHtmlEntities(text) {
  return String(text ?? "")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    // Last, so "&amp;lt;" becomes "&lt;" and is not decoded twice.
    .replace(/&amp;/g, "&");
}

/**
 * Remove trailing spaces from generated markup so diffs stay clean. Textarea
 * and preformatted content are preserved because trailing spaces can be
 * meaningful in pasted Markdown and code examples.
 */
function stripReportHtmlWhitespace(html) {
  let protectedTag = null;
  return String(html)
    .split("\n")
    .map((line) => {
      if (!protectedTag && /<(textarea|pre)\b/i.test(line)) {
        protectedTag = line.match(/<(textarea|pre)\b/i)[1].toLowerCase();
      }
      const output = protectedTag ? line : line.replace(/[ \t]+$/, "");
      if (protectedTag && line.toLowerCase().includes(`</${protectedTag}>`)) {
        protectedTag = null;
      }
      return output;
    })
    .join("\n");
}

/**
 * Serialise a value for safe inclusion inside an inline <script>.
 *
 * JSON.stringify alone is not enough: a string containing `</script>` still
 * closes the script element in HTML. Escaping `<` as \u003c keeps the JSON
 * value identical while making the sequence inert in the document.
 */
function jsonForScript(value) {
  return JSON.stringify(value ?? null).replace(/</g, "\\u003c");
}

/**
 * Format WCAG criteria for display in HTML reports.
 * @param {{ scs: string[], level: string|null }} wcag
 * @returns {string} HTML string
 */
function formatWcagHtml(wcag) {
  if (!wcag) return "";
  const { scs, level } = wcag;
  if (level === "best-practice") {
    return `<span class="badge badge-wcag badge-best-practice">Best Practice</span>`;
  }
  if (!scs || scs.length === 0) return "";
  const scLinks = scs.map(sc => {
    const url = wcagScUrl(sc);
    return `<a href="${url}" target="_blank" rel="noopener" class="wcag-sc-link">SC ${sc}</a>`;
  }).join(", ");
  const levelBadge = level ? `<span class="badge badge-wcag badge-level-${level.toLowerCase()}">${level}</span>` : "";
  return `${scLinks} ${levelBadge}`;
}

/** Format an ISO date string as YYYY-MM-DD for consistent display. */
function formatFirstSeenDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-CA");
}

/**
 * WCAG Success Criteria introduced in WCAG 2.1 (not in 2.0).
 * @type {Set<string>}
 */
const WCAG_21_SCS = new Set([
  "1.3.4", "1.3.5", "1.3.6",
  "1.4.10", "1.4.11", "1.4.12", "1.4.13",
  "2.1.4",
  "2.5.1", "2.5.2", "2.5.3", "2.5.4", "2.5.5", "2.5.6",
  "4.1.3"
]);

/**
 * WCAG Success Criteria introduced in WCAG 2.2 (not in 2.0 or 2.1).
 * @type {Set<string>}
 */
const WCAG_22_SCS = new Set([
  "2.4.11", "2.4.12", "2.4.13",
  "2.5.7", "2.5.8",
  "3.2.6",
  "3.3.7", "3.3.8", "3.3.9"
]);

/**
 * Given an array of WCAG SC strings, return the minimum WCAG version
 * required to cover all of them ("2.0", "2.1", or "2.2").
 * Returns "" when the array is empty or null.
 * @param {string[]} scs
 * @returns {string}
 */
function getWcagVersionFromScs(scs) {
  if (!scs || scs.length === 0) return "";
  let version = "2.0";
  for (const sc of scs) {
    if (WCAG_22_SCS.has(sc)) return "2.2";
    if (WCAG_21_SCS.has(sc)) version = "2.1";
  }
  return version;
}

/**
 * Extract the WCAG object for a consolidated failure, falling back to metadata fields.
 * @param {{ wcag?: {scs: string[], level: string|null}, metadata?: {wcagCriteria?: string[], conformanceLevel?: string} }} f
 * @returns {{ scs: string[], level: string|null }}
 */
function getRuleWcag(f) {
  return f.wcag || { scs: f.metadata?.wcagCriteria || [], level: f.metadata?.conformanceLevel || null };
}

function normalizePageCounts(pages) {
  if (pages instanceof Map) return pages;
  if (Array.isArray(pages)) return new Map(pages);
  if (pages && typeof pages === "object") return new Map(Object.entries(pages));
  return new Map();
}

function normalizeFindingLocator(locator) {
  return String(locator ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function getRuleDisplayId(failure) {
  if (failure.engine === "alfa") {
    return formatAlfaRule(failure.rule).id;
  }
  if (failure.engine === "equalAccess") {
    return failure.ruleTitle || getEqualAccessRuleName(failure.rule) || failure.rule;
  }
  return failure.rule;
}

function getRuleSlug(failure) {
  return slugify(`${failure.engine}-${getRuleDisplayId(failure)}`);
}

export function getPriorityTableUniqueTotal(result, activeScanners) {
  const hasDetailedFailures = activeScanners.some((eng) => Array.isArray(result?.[eng]?.failures) && result[eng].failures.length > 0);

  if (!hasDetailedFailures) {
    return activeScanners.reduce((total, eng) => (
      total + Number(result?.[eng]?.uniqueFailedCount ?? result?.[eng]?.counts?.failed ?? 0)
    ), 0);
  }

  const uniqueKeys = new Set();

  for (const eng of activeScanners) {
    const scanner = result?.[eng];
    if (!scanner) continue;

    const failures = Array.isArray(scanner.failures) ? scanner.failures : [];

    if (failures.length === 0) {
      const fallbackCount = Number(scanner.uniqueFailedCount ?? scanner.counts?.failed ?? 0);
      for (let index = 0; index < fallbackCount; index += 1) {
        uniqueKeys.add(`fallback:${eng}:${index}`);
      }
      continue;
    }

    for (const failure of failures) {
      if (failure.isDuplicate) continue;

      const locator = normalizeFindingLocator(failure.xpath || failure.selector || failure.html);
      const ruleId = String(failure.rule ?? "").trim().toLowerCase() || "unknown";
      const actRuleIds = getActRuleIds(eng, failure.rule);

      if (actRuleIds.length > 0) {
        for (const actRuleId of actRuleIds) {
          uniqueKeys.add(`act:${actRuleId}|${locator}`);
        }
        continue;
      }

      uniqueKeys.add(`rule:${eng}:${ruleId}|${locator}`);
    }
  }

  return uniqueKeys.size;
}

/**
 * Disability category display metadata: label, description, colors, and inline SVG path.
 * SVG icons use a 20×20 viewBox and fill="currentColor".
 */
const DISABILITY_INFO = {
  visual: {
    label: "Visual",
    description: "Affects users with visual disabilities (blindness, low vision, color blindness)",
    /* Eye icon – two concentric shapes: outer eye outline + pupil dot */
    svgContent: `<path d="M10 4C6.3 4 3.1 6.1 1.3 9.3c-.2.4-.2.9 0 1.4C3.1 13.9 6.3 16 10 16s6.9-2.1 8.7-5.3c.2-.4.2-.9 0-1.4C16.9 6.1 13.7 4 10 4zm0 10c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5zm0-8a3 3 0 100 6 3 3 0 000-6z"/>`,
    color: "#1565c0",
    bgColor: "#e3f2fd",
    borderColor: "#90caf9",
  },
  hearing: {
    label: "Hearing",
    description: "Affects users with hearing disabilities (deafness, hard of hearing)",
    /* Ear icon – outer ear curve + inner canal curve */
    svgContent: `<path d="M10 2a6 6 0 00-6 6c0 1.6.6 3 1.7 4.1l.3.3V17h2v-5.1l-.7-.7A4 4 0 016 8a4 4 0 014-4 4 4 0 014 4 4 4 0 01-.8 2.4l-.5.7V14h-1a2 2 0 01-2-2H8a4 4 0 004 4h2v-5.3l.5-.7A6 6 0 0016 8a6 6 0 00-6-6z"/>`,
    color: "#6a1b9a",
    bgColor: "#f3e5f5",
    borderColor: "#ce93d8",
  },
  motor: {
    label: "Motor",
    description: "Affects users with motor/physical disabilities (limited hand dexterity, paralysis, tremors)",
    /* Hand icon – five fingers and palm */
    svgContent: `<path d="M14.5 7.5a1 1 0 00-1-1 1 1 0 00-1 1V10a1 1 0 01-1 0V4.5a1 1 0 00-2 0V10a1 1 0 01-1 0V5.5a1 1 0 00-2 0V11a1 1 0 01-1 0V7.5a1 1 0 00-2 0V12a5 5 0 005 5 5 5 0 005-5V8.5a1 1 0 00-1-1 1 1 0 00-1 1V10a1 1 0 01-1 0V7.5z"/>`,
    color: "#2e7d32",
    bgColor: "#e8f5e9",
    borderColor: "#a5d6a7",
  },
  cognitive: {
    label: "Cognitive",
    description: "Affects users with cognitive disabilities (learning disabilities, ADHD, memory impairments)",
    /* Head-with-brain icon – head outline + three thought circles */
    svgContent: `<path d="M10 2a7 7 0 00-7 7c0 2.3 1.1 4.3 2.8 5.6L5 18h10l-.8-3.4A7 7 0 0017 9a7 7 0 00-7-7zm0 2a5 5 0 015 5 5 5 0 01-1.9 3.9l-.6.5.6 2.6H6.9l.6-2.6-.6-.5A5 5 0 015 9a5 5 0 015-5zm-1.5 3a1 1 0 100 2 1 1 0 000-2zm3 0a1 1 0 100 2 1 1 0 000-2zm-1.5 2.5a1 1 0 100 2 1 1 0 000-2z"/>`,
    color: "#bf360c",
    bgColor: "#fbe9e7",
    borderColor: "#ffab91",
  },
};

/**
 * Render accessible SVG disability icons for the given disability categories.
 * Returns an HTML string with an inline SVG icon + text label for each category.
 * @param {string[]} disabilities - Array of disability keys (e.g. ["visual", "motor"])
 * @returns {string} HTML string, or empty string if no disabilities
 */
function renderDisabilityIcons(disabilities) {
  if (!disabilities || disabilities.length === 0) return "";
  return disabilities.map(key => {
    const info = DISABILITY_INFO[key];
    if (!info) return "";
    return `<span class="disability-badge disability-${key}" title="${info.description}">
      <svg class="disability-icon" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
        ${info.svgContent}
      </svg>
      <span>${info.label}</span>
    </span>`;
  }).join("");
}

/**
 * Render the visible identifier for an example finding.
 * Shows the cross-page pattern ID when available, while keeping the page-specific
 * instance ID in the title for drill-down and copy flows.
 *
 * @param {string} fingerprint - Raw 12-char hex fingerprint from the scan
 * @param {string} [patternId] - Formatted A11Y-xxxxxxxx pattern ID
 * @returns {string} HTML string, or empty string when no fingerprint is present
 */
function renderBugIdDisplay(fingerprint, patternId) {
  if (!fingerprint) return '';
  const instanceId = `A11Y-${escapeHtml(fingerprint.slice(0, 8))}`;
  const visibleId = patternId ? escapeHtml(patternId) : instanceId;
  const title = patternId
    ? `Pattern ID: cross-page identifier for the same defect type (no page URL). Instance ID: ${instanceId} is page-specific.`
    : `Instance ID: page-specific identifier for this finding (A11Y-prefix + 8-hex).`;
  return `<span class="bug-id-display" title="${escapeHtml(title)}">\u{1F511} Pattern ID: <code class="bug-id-code">${visibleId}</code></span>`;
}

const CORROBORATION_ENGINE_LABELS = { axe: 'axe', alfa: 'ALFA', equalAccess: 'Equal Access', accesslint: 'AccessLint', sa11y: 'Sa11y', qualweb: 'QualWeb', semantica11y: 'Semantica11y' };

/**
 * Render a badge when this finding was flagged by another independent tool on
 * the same element (set by computeLocatorCorroboration in run-scan.mjs). This
 * is not restricted to ACT-mapped engines — the value is "two different
 * tests on the same code", not a shared formal rule ID.
 *
 * @param {string[]} [corroboratedBy] - Other scanner names sharing this finding's locator
 * @returns {string} HTML string, or empty string when there's nothing to corroborate
 */
function renderCorroborationBadge(corroboratedBy) {
  if (!corroboratedBy || corroboratedBy.length === 0) return '';
  const labels = corroboratedBy.map((name) => CORROBORATION_ENGINE_LABELS[name] || name);
  const title = `Flagged on the same element by ${labels.join(', ')} — independent agreement is a stronger signal against false positives.`;
  return `<span class="corroboration-badge" title="${escapeHtml(title)}">\u{26A0}\u{FE0F} Corroborated by ${escapeHtml(labels.join(', '))}</span>`;
}

function renderScanContextSummary(scanContext) {
  const context = buildScanContext(scanContext);
  return `
    <span><strong>Viewport:</strong> ${escapeHtml(formatViewportSummary(context))}</span>
    <span><strong>Color scheme:</strong> ${escapeHtml(context.colorScheme)}</span>
    <span><strong>Browser:</strong> ${escapeHtml(context.browser)}</span>
  `;
}

function renderReplicationBlock(scanContext) {
  const context = buildScanContext(scanContext);
  const viewportToken = formatViewportToken(context);
  return `<section class="replication-section" aria-labelledby="section-replication">
      <div class="section-heading">
        <h2 id="section-replication" tabindex="-1">Replicate this scan</h2>
        <a href="#section-replication" class="anchor-link" aria-label="Link to Replicate this scan section"><span aria-hidden="true">#</span></a>
      </div>
      <p>Reuse this scan context to reproduce the same viewport, color mode, and browser selection.</p>
      <div class="replication-grid">
        <div>
          <h3>Title keywords</h3>
          <div class="example-code">VIEWPORT:${escapeHtml(viewportToken)} COLORSCHEME:${escapeHtml(context.colorScheme)} BROWSER:${escapeHtml(context.browser)}</div>
        </div>
        <div>
          <h3>Issue body section</h3>
          <div class="example-code">### Scan context

Viewport: ${escapeHtml(viewportToken)}
ColorScheme: ${escapeHtml(context.colorScheme)}
Browser: ${escapeHtml(context.browser)}</div>
        </div>
      </div>
      ${context.browser !== "chromium" ? `<p class="scan-context-note">Browser selection currently applies to Playwright-based scans. ALFA and Equal Access keep their existing browser implementations.</p>` : ""}
    </section>`;
}

function renderPatternInventorySection(inventory, esc) {
  if (!inventory || !Array.isArray(inventory.patterns)) return "";
  const categoryRows = Object.entries(inventory.summary.byCategory || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, counts]) => `<tr><th scope="row">${esc(inventory.categoryLabels?.[category] || category)}</th><td class="count-cell">${counts.patterns}</td><td class="count-cell">${counts.occurrences}</td><td class="count-cell">${counts.pages}</td></tr>`)
    .join("");
  const patternRows = inventory.patterns.slice(0, 20).map((pattern) => `<tr><th scope="row">${esc(pattern.container?.label || "Unassigned")}${pattern.container?.element ? ` <code>${esc(pattern.container.element)}</code>` : ""}</th><td>${esc(pattern.rule)}</td><td>${esc(pattern.engineLabel)}</td><td class="count-cell">${pattern.occurrenceCount}</td><td class="count-cell">${pattern.pageCount}</td><td><code>${esc(pattern.displayId)}</code></td></tr>`).join("");
  return `<section class="priority-section" aria-labelledby="section-patterns">
      <h2 id="section-patterns" tabindex="-1">Pattern and container inventory</h2>
      <p><strong>${inventory.summary.uniquePatterns} unique patterns</strong> across ${inventory.summary.pages} page(s) and ${inventory.summary.occurrences} occurrence(s). Container categories are selector-derived candidates, not component ownership.</p>
      <p>Locator coverage: ${inventory.summary.patternsWithSelector} with selectors, ${inventory.summary.patternsWithMixedLocators} mixed, ${inventory.summary.htmlOnlyPatterns} HTML-only, ${inventory.summary.patternsWithoutLocator} with no locator.</p>
      <div class="table-wrapper">
        <table class="priority-table">
          <caption>Unique accessibility patterns by semantic container category</caption>
          <thead><tr><th scope="col">Category</th><th scope="col">Unique patterns</th><th scope="col">Occurrences</th><th scope="col">Pages</th></tr></thead>
          <tbody>${categoryRows || '<tr><td colspan="4">No patterns recorded.</td></tr>'}</tbody>
        </table>
      </div>
      <div class="table-wrapper" style="margin-top:1rem;">
        <table class="priority-table">
          <caption>Patterns by container (first 20)</caption>
          <thead><tr><th scope="col">Container</th><th scope="col">Rule</th><th scope="col">Engine</th><th scope="col">Occurrences</th><th scope="col">Pages</th><th scope="col">Pattern ID</th></tr></thead>
          <tbody>${patternRows || '<tr><td colspan="6">No patterns recorded.</td></tr>'}</tbody>
        </table>
      </div>
      <p><a href="patterns.csv">Download all patterns as CSV</a></p>
    </section>`;
}

/**
 * A page is "reliably assessed" only when the document loaded as HTML and no
 * page-level error was recorded. This is deliberately conservative; it is not
 * a conformance judgement.
 */
export function isReliableResult(result) {
  if (!result || typeof result !== "object") return false;
  if (result.error) return false;
  if (result.ok === false) return false;
  const type = String(result.contentType || "").toLowerCase();
  if (type && !type.includes("html") && !type.includes("xhtml")) return false;
  return true;
}

/**
 * Separate intended-content pages from pages that could not provide reliable
 * evidence. A 429 + "Just a moment..." title is a strong anti-bot indicator;
 * it is never enough on its own to call a site inaccessible. Findings from
 * these pages stay in the native evidence but are excluded from priority
 * counts and remediation backlog recommendations.
 */
function classifyReliability(results) {
  const challenge = new Set();
  const error = new Set();
  const nonHtml = new Set();
  for (const result of results ?? []) {
    if (isReliableResult(result)) continue;
    const urls = [result?.submittedUrl, result?.finalUrl].filter(Boolean);
    const title = String(result?.pageTitle ?? "").toLowerCase();
    const status = Number(result?.statusCode);
    const challengeTitle = /just a moment|attention required|access denied|verify you are human|checking your browser|cloudflare/.test(title);
    const challengeStatus = status === 403 || status === 429 || status === 503;
    if (challengeTitle && challengeStatus) {
      urls.forEach((url) => challenge.add(url));
    } else if (status >= 400 || result?.error || result?.ok === false) {
      urls.forEach((url) => error.add(url));
    } else {
      urls.forEach((url) => nonHtml.add(url));
    }
  }
  const excluded = new Set([...challenge, ...error, ...nonHtml]);
  return { challenge, error, nonHtml, excluded };
}

export function getSiteUrl(results) {
  const rawUrls = (results ?? [])
    .map((result) => result?.submittedUrl || result?.finalUrl)
    .filter(Boolean);
  if (rawUrls.length === 0) return null;

  let parsed;
  try {
    parsed = rawUrls.map((raw) => new URL(raw));
  } catch {
    return rawUrls[0];
  }

  // A crawl scoped to a project path should show that path, not just the
  // origin. Use the common path prefix across the scanned pages; a site-wide
  // scan (root plus other paths) still resolves to the origin.
  const origin = parsed[0].origin;
  const sameOrigin = parsed.filter((url) => url.origin === origin);
  if (sameOrigin.length === 0) return `${origin}/`;
  let prefix = sameOrigin[0].pathname.split("/").filter(Boolean);
  for (const url of sameOrigin.slice(1)) {
    const segments = url.pathname.split("/").filter(Boolean);
    let shared = 0;
    while (shared < prefix.length && shared < segments.length && prefix[shared] === segments[shared]) {
      shared += 1;
    }
    prefix = prefix.slice(0, shared);
    if (prefix.length === 0) break;
  }
  if (prefix.length > 0 && prefix[prefix.length - 1].includes(".")) {
    prefix.pop();
  }
  return prefix.length === 0 ? `${origin}/` : `${origin}/${prefix.join("/")}/`;
}

const MANUAL_PRIORITY_CATEGORIES = Object.freeze([
  {
    id: "forms",
    label: "Form controls",
    pattern: /label|form|input|select|textarea|\bSIA-R8\b/i,
    recommendation: "Accessible names, instructions, error identification and required-field cues.",
    anchor: "#procedure-manual-form-labels-heading"
  },
  {
    id: "aria",
    label: "ARIA semantics",
    pattern: /\baria-|\bSIA-R(?:18|20|42|68)\b/i,
    recommendation: "Name, role, state and relationships; test the same component with a screen reader.",
    anchor: "#procedure-manual-custom-widget-heading"
  },
  {
    id: "widgets",
    label: "Dialogs and custom widgets",
    pattern: /dialog|listbox|combobox|menu|tab|widget|\brole=/i,
    recommendation: "Focus management, Escape, keyboard navigation and state communication.",
    anchor: "#procedure-manual-custom-widget-heading"
  },
  {
    id: "navigation",
    label: "Navigation, landmarks and links",
    pattern: /link|navigation|landmark|region|skip|\bSIA-R(?:11|56|57|62|87)\b/i,
    recommendation: "Keyboard interaction, focus order and link purpose in context.",
    anchor: "#procedure-manual-keyboard-access-heading"
  },
  {
    id: "images",
    label: "Images and non-text content",
    pattern: /image|alt|\bSIA-R2\b/i,
    recommendation: "Whether text alternatives convey the right meaning, not just whether one exists.",
    anchor: "#procedure-manual-alt-text-quality-heading"
  },
  {
    id: "headings",
    label: "Headings and page structure",
    pattern: /heading|\bSIA-R(?:53|61|64|78)\b/i,
    recommendation: "Heading structure, reading order and the page outline.",
    anchor: "#procedure-manual-heading-structure-heading"
  },
  {
    id: "responsive",
    label: "Responsive layouts and targets",
    pattern: /reflow|target|\bSIA-R111\b/i,
    recommendation: "Reflow, zoom, text spacing and pointer target size.",
    anchor: "#procedure-manual-zoom-reflow-heading"
  },
  {
    id: "dynamic",
    label: "Dynamic content",
    pattern: /aria-live|status|alert|meta-refresh/i,
    recommendation: "Status announcements, focus behavior and user control over updates.",
    anchor: "#procedure-manual-status-messages-heading"
  }
]);

function buildManualPriorities(groups, results) {
  const reflowPages = (results ?? []).filter(
    (result) => result?.reflowRisk?.executed && (result.reflowRisk.result === "failed" || result.reflowRisk.result === "potential")
  ).length;

  return MANUAL_PRIORITY_CATEGORIES.map((category) => {
    const matched = groups.filter((group) => {
      const memberText = (group.members ?? []).map((member) => `${member.displayRuleId} ${member.rule}`).join(" ");
      return category.pattern.test(`${group.displayRuleId} ${group.rule} ${group.actionTitle} ${memberText}`);
    });
    const pages = matched.reduce((max, group) => {
      const count = group.scope.distinctPageCount;
      if (count === null) return max;
      return max === null ? count : Math.max(max, count);
    }, null);
    const rules = [...new Set(matched.flatMap((group) => (
      group.members?.length ? group.members.map((member) => member.displayRuleId) : [group.displayRuleId]
    )))].slice(0, 3);
    const pageCount = category.id === "responsive" && reflowPages > 0
      ? (pages === null ? reflowPages : Math.max(pages, reflowPages))
      : pages;
    return {
      ...category,
      rules: category.id === "responsive" && rules.length === 0 && reflowPages > 0 ? ["Reflow risk"] : rules,
      pages: pageCount
    };
  }).filter((category) => category.rules.length > 0);
}

/**
 * Report colors for `prefers-contrast`. The defaults meet WCAG 2.2 AA. `more`
 * brings text to AAA. `less` avoids pure black and white, and text stays at AA.
 */
const CONTRAST_TOKENS = {
  more: {
    light: {
      primary: '#033d8b', link: '#033d8b', 'link-visited': '#4b1f8f', text: '#000000', muted: '#24292f', border: '#57606a',
      critical: '#8e0f1c', serious: '#6f2b00', moderate: '#5c3d00', minor: '#24292f', success: '#044f1e',
      'code-color': '#033d8b', 'xpath-color': '#4b1f8f', 'anchor-icon': '#24292f'
    },
    dark: {
      primary: '#a5d6ff', link: '#a5d6ff', 'link-visited': '#e2c5ff', text: '#ffffff', muted: '#e6edf3', border: '#b1bac4',
      critical: '#ffb3ac', serious: '#ffc48a', moderate: '#f0cd6a', minor: '#e6edf3', success: '#7ee787',
      'code-color': '#a5d6ff', 'xpath-color': '#e2c5ff', 'anchor-icon': '#e6edf3'
    }
  },
  less: {
    light: {
      primary: '#1f5fae', link: '#1f5fae', 'link-visited': '#6b4694', text: '#3b3a38', muted: '#5c5a55', border: '#ddd6c8',
      bg: '#f4efe3', 'container-bg': '#faf6ec', surface: '#f4efe3', 'hover-bg': '#ebe5d6', 'code-bg': '#f4efe3', 'bar-bg': '#e6dfcf',
      critical: '#b0232d', serious: '#97460f', moderate: '#7d5a0c', minor: '#5c5a55', success: '#19692f',
      'code-color': '#1f5fae', 'xpath-color': '#6b4694', 'anchor-icon': '#5c5a55',
      'badge-count-text': '#faf6ec', 'badge-dark-bg': '#3b3a38', 'badge-dark-text': '#faf6ec',
      'filter-banner-bg': '#e6ecf2', 'filter-banner-border': '#c9d6e2'
    },
    dark: {
      primary: '#7ab0e8', link: '#7ab0e8', 'link-visited': '#c0a5e0', text: '#cfd2d5', muted: '#aeb3b9', border: '#434950',
      bg: '#1f2226', 'container-bg': '#272b30', surface: '#2e3338', 'hover-bg': '#363b41', 'code-bg': '#2e3338', 'bar-bg': '#3a4047',
      critical: '#f09a93', serious: '#e0a872', moderate: '#d3b366', minor: '#aeb3b9', success: '#6fc47c',
      'code-color': '#7ab0e8', 'xpath-color': '#c0a5e0', 'anchor-icon': '#aeb3b9',
      'badge-count-text': '#1f2226', 'badge-dark-bg': '#cfd2d5', 'badge-dark-text': '#272b30',
      'filter-banner-bg': '#2a3642', 'filter-banner-border': '#3d5063'
    }
  }
};

// These have fixed tints, so they drop to plain colors when a contrast preference is set.
const TINTED_BADGES = `:is(.badge-engine, .badge-act, .badge-wcag, .badge-level-a, .badge-level-aa, .badge-level-aaa,
        .badge-best-practice, .badge-reflow-failed, .badge-reflow-potential, .disability-badge, .trend-delta, .change-badge)[class]`;

function contrastTokenCss(contrast) {
  const block = (tokens) => `{ ${Object.entries(tokens).map(([name, value]) => `--${name}: ${value};`).join(' ')} }`;
  const { light, dark } = CONTRAST_TOKENS[contrast];
  return `@media (prefers-contrast: ${contrast}) {
      :root, [data-theme="light"] ${block(light)}
      [data-theme="dark"] ${block(dark)}
    }
    @media (prefers-contrast: ${contrast}) and (prefers-color-scheme: dark) {
      :root:not([data-theme]) ${block(dark)}
    }`;
}

export function generateInteractiveHtml(summary, remediationResult = null, trendData = null, correlationReport = null, collectors = null, options = {}) {
  const { enhanced, scanTitle, issueNumber, issueUrl, scannedAt, totalElapsedMs, totalSubmitted, acceptedCount, scannedCount, darkModeUrlCount, reducedMotionUrlCount, highContrastUrlCount, forcedColorsUrlCount, reducedTransparencyUrlCount, results } = summary;
  const scanContext = buildScanContext(summary.scanContext);
  const correlationSection = correlationReport ? renderCorrelationHtml(correlationReport) : "";
  const actCoverageSection = correlationReport?.actCoverage ? renderActCoverageHtml(correlationReport.actCoverage) : "";
  const findingVolumeHtml = renderFindingVolumeHtml({
    detailed: Boolean(correlationReport?.actCoverage || summary.referenceComparison)
  });
  const historyComparisonHtml = renderHistoryHtml(options.historyComparison ?? null);

  // ── Assessment coverage ───────────────────────────────────────────────────
  // Derived only from artifacts the scan already produced: no extra browser
  // launch, navigation or network request. The catalogue is read from the
  // vendored, content-hashed snapshot so report generation works offline.
  const assessmentCatalogue = loadCatalogue();
  const assessmentCoverage = summary.assessmentCoverage?.criteria?.length
    ? summary.assessmentCoverage
    : buildAssessmentCoverage({ summary, catalogue: assessmentCatalogue, generatedAt: scannedAt });
  const assessmentReport = buildReportIdentity(summary);
  const assessmentPages = [...new Set(
    (summary.results ?? [])
      .map((result) => result?.finalUrl || result?.submittedUrl)
      .filter(Boolean)
  )].slice(0, 200);
  const assessmentWorkspaceReport = { ...assessmentReport, pages: assessmentPages };
  const assessmentCoverageSection = renderAssessmentCoverage(assessmentCoverage, { headingLevel: "h3" });
  const assessmentWorkspaceSection = renderAssessmentWorkspace({
    coverage: assessmentCoverage,
    report: assessmentWorkspaceReport,
    pages: assessmentPages,
    collectors,
    headingLevel: "h3"
  });
  const assessmentContextScript = renderAssessmentContextScript({
    report: assessmentWorkspaceReport,
    catalogue: assessmentCatalogue.identity,
    schemaVersion: ASSESSMENT_SCHEMA_VERSION
  });
  const assessmentRuntimeScript = renderAssessmentRuntimeScript();
  const { consolidatedFailures, roleStats, severityStats } = enhanced;

  // ── Remediation-first view model (Phase 1) ────────────────────────────────
  // Groups are derived from the existing consolidated failures. They do not
  // replace the native observations; the rule cards remain the evidence.
  const resultList = Array.isArray(results) ? results : [];
  const reliablePages = resultList.length > 0 ? resultList.filter(isReliableResult).length : null;
  const notReliablePages = reliablePages === null ? null : resultList.length - reliablePages;
  const reliability = classifyReliability(resultList);
  const excludedPageUrls = reliability.excluded;

  // Groups are derived from the existing consolidated failures. They do not
  // replace the native observations; the rule cards remain the evidence.
  // Findings on unreliable pages (challenge/error/non-HTML) are retained in
  // the native evidence but excluded from the actionable remediation groups.
  const technologyContextByPage = options.technologyContext?.pages
    ? options.technologyContext
    : buildTechnologyContextMap({ results: resultList, domSnapshots: options.domSnapshots ?? {} });
  const repairKnowledge = loadRepairKnowledge();
  const remediationGroups = buildRemediationGroups(consolidatedFailures, { excludedPageUrls }).map((group) => {
    const technologyContext = getTechnologyContextForPages(technologyContextByPage.pages, group.scope.pageUrls);
    const repairGuidance = resolveRepairGuidance({
      remediationGroup: group,
      observationReferences: group.members?.flatMap((member) => member.evidenceRefs ?? []) ?? [],
      technologyContext,
      knowledgeCatalogue: repairKnowledge
    });
    return repairGuidance ? { ...group, repairGuidance } : group;
  });
  const actionableGroups = remediationGroups.filter((group) => !group.scope.excludedOnly);
  const evidenceSummary = summary.evidenceSummary ?? (
    summary.observationSummary || summary.correlationSummary || correlationReport?.observations
      ? summarizeEvidence({
          observationsArtifact: correlationReport?.observations ?? null,
          correlation: correlationReport?.correlation ?? null,
          remediationGroupCount: actionableGroups.length,
          scanSummary: summary
        })
      : null
  );
  const evidenceSummaryHtml = evidenceSummary ? renderEvidenceSummaryHtml(evidenceSummary) : "";
  const priorityCounts = summarizeRemediationGroups(actionableGroups);
  const priorityFixLimit = Number.isInteger(options.priorityFixLimit) && options.priorityFixLimit > 0
    ? options.priorityFixLimit
    : 5;
  const sharedFixLimit = Number.isInteger(options.sharedFixLimit) && options.sharedFixLimit > 0
    ? options.sharedFixLimit
    : 5;
  const beyondAaLimit = Number.isInteger(options.beyondAaLimit) && options.beyondAaLimit > 0
    ? options.beyondAaLimit
    : 5;
  const priorityFixGroups = selectPriorityGroups(actionableGroups, priorityFixLimit);
  const sharedFixGroups = selectSharedFixGroups(actionableGroups, sharedFixLimit);
  const beyondAaGroups = selectBeyondAaGroups(actionableGroups, beyondAaLimit);
  const sharedFixCount = actionableGroups.filter(
    (group) => group.scope.distinctPageCount !== null && group.scope.distinctPageCount >= 2
  ).length;
  const acceptedPages = Number.isFinite(acceptedCount)
    ? acceptedCount
    : (Number.isFinite(totalSubmitted) ? totalSubmitted : null);
  const reliablePagesLabel = reliablePages === null
    ? "Unavailable"
    : `${reliablePages}${acceptedPages !== null ? ` of ${acceptedPages}` : ""}`;
  const notReliableLabel = notReliablePages === null ? "Unknown" : String(notReliablePages);
  const skippedTimeout = summary.skippedDueToTimeout ?? 0;
  const skippedPageCap = summary.skippedDueToPageCap ?? 0;
  const skippedAborted = summary.skippedDueToErrAborted ?? 0;
  const siteUrl = getSiteUrl(resultList);
  const target = summary.assessmentCoverage?.conformanceTarget;
  const targetLabel = target?.wcagVersion && target?.level
    ? `WCAG ${target.wcagVersion} ${target.level} target`
    : "WCAG 2.2 AA target";

  const scanDate = new Date(scannedAt);
  const dateValid = !Number.isNaN(scanDate.getTime());
  const isoDate = dateValid ? scanDate.toISOString().slice(0, 10) : "";
  const formattedDate = dateValid
    ? scanDate.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
    : "Unknown date";

  const trackedChanges = summary.changeTracking;
  let changesSummary = "No comparable previous scan was available; change comparison is unavailable.";
  if (trackedChanges) {
    const parts = [];
    if (trackedChanges.newCount > 0) {
      parts.push(`${trackedChanges.newCount} newly detected finding${trackedChanges.newCount === 1 ? "" : "s"}`);
    }
    if (trackedChanges.notObservedCount > 0) {
      parts.push(`${trackedChanges.notObservedCount} previously tracked finding${trackedChanges.notObservedCount === 1 ? "" : "s"} not observed`);
    }
    changesSummary = parts.length > 0
      ? `${parts.join("; ")}. <a href="#changes">Review changes</a>. A newly detected finding is not necessarily a new problem.`
      : `No tracked change was detected in the comparable scan. <a href="#changes">Review changes</a>.`;
  }

  const contrastPreference = describeContrastPreference(summary.contrastPreference);
  const modeItems = [];
  if ((darkModeUrlCount ?? 0) > 0) modeItems.push(`<span title="prefers-color-scheme: dark"><strong>🌙 Dark Mode:</strong> ${darkModeUrlCount} / ${scannedCount} URLs</span>`);
  if ((reducedMotionUrlCount ?? 0) > 0) modeItems.push(`<span title="prefers-reduced-motion: reduce"><strong>⚡ Reduced Motion:</strong> ${reducedMotionUrlCount} / ${scannedCount} URLs</span>`);
  if (contrastPreference) {
    modeItems.push(`<span><strong>🔍 <a href="#more-contrast">More contrast</a>:</strong> ${contrastPreference.needsWork ? "support is missing" : `${summary.contrastPreference.pages.supported} / ${scannedCount} URLs`}</span>`);
  } else if ((highContrastUrlCount ?? 0) > 0) modeItems.push(`<span title="prefers-contrast: more"><strong>🔍 High Contrast:</strong> ${highContrastUrlCount} / ${scannedCount} URLs</span>`);
  if ((forcedColorsUrlCount ?? 0) > 0) modeItems.push(`<span title="forced-colors: active"><strong>🖥️ Forced Colors:</strong> ${forcedColorsUrlCount} / ${scannedCount} URLs</span>`);
  if ((reducedTransparencyUrlCount ?? 0) > 0) modeItems.push(`<span title="prefers-reduced-transparency: reduce"><strong>🪟 Reduced Transparency:</strong> ${reducedTransparencyUrlCount} / ${scannedCount} URLs</span>`);
  const modeSummaryHtml = modeItems.length > 0
    ? `<div class="meta mode-summary">${modeItems.join("")}</div>`
    : "";
  const durationLabel = Number.isFinite(totalElapsedMs) ? `${(totalElapsedMs / 60000).toFixed(1)} minutes` : "Unknown";
  const urlsLabel = `${acceptedCount ?? "?"} accepted / ${totalSubmitted ?? "?"} submitted`;
  const scanDetailsHtml = `
    ${renderScanContextSummary(scanContext)}
    <span><strong>Duration:</strong> ${escapeHtml(durationLabel)}</span>
    <span><strong>URLs:</strong> ${escapeHtml(urlsLabel)}</span>`;

  const themePreferenceHtml = renderThemePreferenceHtml();

  const hasPatternInventory = Boolean(summary.patternInventory && Array.isArray(summary.patternInventory.patterns));
  const hasWarnings = (summary.results ?? []).some((result) =>
    Object.values(result ?? {}).some((scanner) => Array.isArray(scanner?.warnings) && scanner.warnings.length > 0)
  );
  const hasReliableAxeFinding = consolidatedFailures.some((failure) => (
    failure.engine === "axe" &&
    [...normalizePageCounts(failure.pages).keys()].some((url) => !excludedPageUrls.has(url))
  ));
  const hasTopPageData = (results ?? []).some((result) => (
    ['axe', 'alfa', 'equalAccess', 'accesslint', 'sa11y'].some((engine) => (result?.[engine]?.failures?.length ?? 0) > 0)
  ));
  const canonicalSummary = summary?.reportSummary ?? null;
  const enginesText = canonicalSummary
    ? formatEngineInventory((canonicalSummary.engines ?? []).filter((engine) => engine.executed))
    : null;
  const canonicalMetrics = canonicalSummary?.metrics ?? null;
  const advisoryPatterns = canonicalSummary?.advisories?.patterns ?? [];
  const hasAdvisories = advisoryPatterns.length > 0;
  const reportNavEntries = [
    ["#priority-fixes", "Priority fixes"],
    ...(hasReliableAxeFinding ? [["#most-common-issues", "Most common issues"]] : []),
    ...(hasTopPageData ? [["#top-pages", "Pages to check"]] : []),
    ["#shared-fixes", "Fix once, improve many pages"],
    ["#issues", "Native findings"],
    ["#remediation-backlog", "Remediation backlog"],
    ["#improvements", "Beyond AA"],
    ...(contrastPreference ? [["#more-contrast", "Support for more contrast"]] : []),
    ...(hasAdvisories ? [["#advisories", "Advisories"]] : []),
    ["#changes", "Changes and progress"],
    ["#finding-volume", "Finding volume"],
    ["#manual-assessment", "Manual assessment"],
    ["#assessment-coverage", "Assessment coverage"],
    ["#supporting-evidence", "Supporting evidence"],
    ...(correlationSection ? [["#multi-engine-evidence", "Multi-engine evidence"]] : []),
    ...(actCoverageSection ? [["#act-rule-coverage", "ACT rule coverage"]] : []),
    ...(hasWarnings ? [["#engine-warnings", "Native warnings"]] : []),
    ...(hasPatternInventory ? [["#section-patterns", "Pattern inventory"]] : []),
    ["#section-replication", "Reproduce this scan"],
    ["#section-summary", "Assessment summary"]
  ];

  const reliabilityParts = [];
  if (reliability.challenge.size > 0) {
    reliabilityParts.push(`${reliability.challenge.size} possible anti-bot challenge page${reliability.challenge.size === 1 ? "" : "s"} (HTTP 403/429/503 with a challenge title)`);
  }
  if (reliability.error.size > 0) {
    reliabilityParts.push(`${reliability.error.size} error page${reliability.error.size === 1 ? "" : "s"}`);
  }
  if (reliability.nonHtml.size > 0) {
    reliabilityParts.push(`${reliability.nonHtml.size} page${reliability.nonHtml.size === 1 ? "" : "s"} with non-HTML or unknown content`);
  }
  const reliabilityNoteHtml = reliabilityParts.length > 0
    ? `<p class="reliability-note" role="note"><strong>Scan reliability:</strong> ${escapeHtml(reliabilityParts.join("; "))}. These pages are excluded from priority and shared-fix counts; their native observations remain in the supporting evidence.</p>`
    : "";

  const backlogReportMeta = {
    issueNumber,
    issueUrl,
    scanTitle,
    scannedAt,
    targetLabel,
    reportPath: ""
  };
  const backlogGroups = selectPriorityGroups(actionableGroups, actionableGroups.length);
  const backlogJson = buildRemediationBacklog(backlogGroups, backlogReportMeta, { generatedAt: scannedAt });
  const backlogDownloads = {
    jsonUri: toDataUri(JSON.stringify(backlogJson, null, 2), "application/json")
  };
  const remediationBacklogHtml = renderRemediationBacklog(
    backlogGroups,
    { reportMeta: backlogReportMeta, downloads: backlogDownloads },
    escapeHtml
  );

  const priorityMetricsAvailable = reliablePages === null
    ? actionableGroups.length > 0
    : reliablePages > 0 || actionableGroups.length > 0;
  const overviewHeaderHtml = renderOverviewHeader({
    scanTitle: scanTitle || `Issue #${issueNumber}`,
    siteUrl,
    issueUrl,
    issueNumber,
    isoDate,
    formattedDate,
    targetLabel,
    reliablePages,
    acceptedPages,
    notReliablePages,
    priorityP0: priorityMetricsAvailable ? priorityCounts.P0 : null,
    priorityP1: priorityMetricsAvailable ? priorityCounts.P1 : null,
    sharedFixCount: priorityMetricsAvailable ? sharedFixCount : null,
    changesSummary,
    reliabilityNoteHtml,
    navEntries: reportNavEntries,
    scanContextHtml: scanDetailsHtml,
    modeSummaryHtml,
    themePreferenceHtml,
    enginesText,
    canonicalMetrics
  }, escapeHtml);

  const priorityFixesHtml = renderPriorityFixes(
    priorityFixGroups,
    { totalCount: actionableGroups.length, limit: priorityFixLimit },
    escapeHtml
  );
  const earlExportStatus = summary?.earlExport ?? null;
  const earlExportHtml = earlExportStatus?.generated === true
    ? `<p class="finding-actions"><strong>Optional EARL 1.0 JSON-LD export:</strong> <a href="earl.jsonld">Download EARL 1.0 JSON-LD</a> · <a href="earl-coverage.json">Read the export coverage manifest</a> · <a href="earl-evidence.json">Explicit outcome evidence</a>. This is evidence, not a WCAG conformance claim.</p>`
    : earlExportStatus?.status === "failed"
      ? `<p class="reliability-note" role="note"><strong>EARL export failed.</strong> The optional EARL 1.0 JSON-LD file was not generated; the ordinary report and findings are unchanged. This is not a clean result. ${escapeHtml(earlExportStatus.error ?? "See the export coverage manifest for details.")}</p>`
      : "";

  const reviewGroups = groupReviewItems(summary?.results);
  const reviewItemCount = reviewGroups.reduce((total, group) => total + group.count, 0);
  const equalAccessReviewHtml = reviewItemCount === 0 ? "" : `<section id="equal-access-review" aria-labelledby="equal-access-review-heading">
        <h3 id="equal-access-review-heading" tabindex="-1">Equal Access items to review</h3>
        <p>Equal Access could not decide these ${reviewItemCount} item${reviewItemCount === 1 ? "" : "s"}. They need a person to check them and are not counted as failures.</p>
        <details class="review-items">
          <summary>Review items by rule (${reviewGroups.length})</summary>
          <ul>
            ${reviewGroups.map((group) => `<li><strong>${escapeHtml(getEqualAccessRuleName(group.rule) || group.message || group.rule)}</strong> (<code>${escapeHtml(group.rule)}</code>): ${group.count} on ${group.pages.length} page${group.pages.length === 1 ? "" : "s"}${group.pages[0] ? `, for example <a href="${escapeHtml(group.pages[0])}">${escapeHtml(group.pages[0])}</a>` : ""}</li>`).join("\n            ")}
          </ul>
          <p>Each item's element is listed under <code>equalAccess.reviewItems</code> in <code>report.json</code>.</p>
        </details>
      </section>`;

  const technologyEvidenceStatus = summary?.technologyEvidence ?? null;
  const technologyEvidenceHtml = technologyEvidenceStatus?.generated === true
    ? `<p class="finding-actions"><strong>Optional technology and component evidence:</strong> <a href="technology-observations.json">Download technology-observations.json</a>. Page-level technology exposure is context, not ownership or causation; local component candidates are low-confidence hypotheses.</p>`
    : technologyEvidenceStatus?.status === "failed"
      ? `<p class="reliability-note" role="note"><strong>Technology evidence failed.</strong> The optional technology observation artifact was not generated; the ordinary report and findings are unchanged. This is not a clean result. ${escapeHtml(technologyEvidenceStatus.error ?? "See the technology evidence output for details.")}</p>`
      : "";

  const transcriptStatus = summary?.screenReaderTranscript ?? null;
  const screenReaderTranscriptHtml = transcriptStatus?.generated === true
    ? `<p class="finding-actions"><strong>Optional simulated screen reader transcript:</strong> <a href="${escapeHtml(transcriptStatus.artifact)}">Read the transcript of ${Number(transcriptStatus.pagesRead)} page(s)</a>${transcriptStatus.status === "partial" ? " (partial; the file lists what was not read)" : ""}. It shows what a simulator announced, for a person to review. It is not NVDA, JAWS or VoiceOver, a finding or a WCAG result.</p>`
    : transcriptStatus?.status === "failed"
      ? `<p class="reliability-note" role="note"><strong>Screen reader transcript failed.</strong> The optional transcript was not generated; the report and findings are unchanged. This is not a clean result. ${escapeHtml(transcriptStatus.error ?? "")}</p>`
      : "";
  const userPreferenceEvidenceHtml = renderUserPreferenceEvidenceHtml(summary?.userPreferenceEvidence ?? null);

  const mostCommonAxeHtml = (() => {
    const failures = [...consolidatedFailures]
      .filter((failure) => failure.engine === "axe")
      .filter((failure) => [...normalizePageCounts(failure.pages).keys()].some((url) => !excludedPageUrls.has(url)))
      .sort((a, b) => {
        const pageDiff = normalizePageCounts(b.pages).size - normalizePageCounts(a.pages).size;
        return pageDiff !== 0 ? pageDiff : b.totalOccurrences - a.totalOccurrences;
      })
      .slice(0, 6);
    if (failures.length === 0) return "";
    return `<section id="most-common-issues" class="action-summary" aria-labelledby="most-common-issues-heading">
      <div class="section-heading">
        <h2 id="most-common-issues-heading" tabindex="-1">Most common issues (axe)</h2>
        <a href="#most-common-issues" class="anchor-link" aria-label="Link to Most common issues section"><span aria-hidden="true">#</span></a>
      </div>
      <p class="section-intro">Start with the axe rules that affect the most pages. Each link opens the evidence, page list and copyable details.</p>
      <div class="table-wrapper" role="region" aria-label="Most common axe issues" tabindex="0">
        <table class="common-issues-table">
          <caption>Most frequently observed axe rules</caption>
          <thead><tr><th scope="col">Issue</th><th scope="col">Pages</th><th scope="col">Findings</th><th scope="col">Severity</th><th scope="col">Evidence</th></tr></thead>
          <tbody>
            ${failures.map((failure) => {
              const slug = slugify(`${failure.engine}-${failure.rule}`);
              const pageCount = normalizePageCounts(failure.pages).size;
              return `<tr>
                <th scope="row"><a href="#rule-${slug}">${escapeHtml(getActionTitle(failure))}</a><br><span class="data-note">${escapeHtml(failure.rule)}</span></th>
                <td class="count-cell">${pageCount}</td>
                <td class="count-cell">${failure.totalOccurrences}</td>
                <td>${escapeHtml(failure.metadata?.severity || "unknown")}</td>
                <td><a href="#rule-${slug}">Open evidence</a></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
      <p class="finding-actions"><a href="#issues">See all native findings and filters</a></p>
    </section>`;
  })();

  const sharedFixesHtml = renderSharedFixes(
    sharedFixGroups,
    { limit: sharedFixLimit, hasPatternInventory },
    escapeHtml
  );
  const beyondAaHtml = renderBeyondAa(beyondAaGroups, { limit: beyondAaLimit }, escapeHtml);
  const advisoriesHtml = hasAdvisories
    ? renderAdvisories({
      patterns: advisoryPatterns,
      change: canonicalSummary?.advisories?.change,
      hasNativeWarnings: hasWarnings
    }, escapeHtml)
    : "";
  const manualPrioritiesHtml = renderManualPriorities(
    buildManualPriorities(actionableGroups, resultList),
    escapeHtml
  );

  const rolesList = Object.values(ROLES);
  const severitiesList = Object.values(SEVERITY);

  // Calculate total issues once
  const totalIssues = consolidatedFailures.reduce((acc, f) => acc + f.totalOccurrences, 0);
  const ENGINE_DISPLAY_NAMES = {
    axe: "AXE",
    alfa: "ALFA",
    equalaccess: "Equal Access",
    accesslint: "AccessLint",
    sa11y: "Sa11y"
  };
  const requestedEngines = Array.isArray(summary.engines) ? summary.engines : [];
  const enginesDisplay = requestedEngines.length > 0
    ? (requestedEngines.includes("all")
      ? "All engines (AXE, ALFA, Equal Access, AccessLint, Sa11y)"
      : requestedEngines.map((engine) => ENGINE_DISPLAY_NAMES[engine.toLowerCase()] || engine.toUpperCase()).join(", "))
    : "Unknown";
  let knownErrorCount = 0;
  let bestPracticeCount = 0;
  for (const failure of consolidatedFailures) {
    const count = failure.totalOccurrences;
    const wcag = getRuleWcag(failure);
    if (wcag.level === "best-practice") {
      bestPracticeCount += count;
    } else {
      knownErrorCount += count;
    }
  }
  const manualTestingCount = summary.axeTotals?.cantTell ?? 0;

  // Calculate detailed issue breakdown statistics for the header summary
  const engineCount = new Set(consolidatedFailures.map(f => f.engine)).size;
  let levelA = 0, levelAA = 0, levelAAA = 0;
  let version20 = 0, version21 = 0, version22 = 0;
  for (const f of consolidatedFailures) {
    const wcag = getRuleWcag(f);
    const wcagLevel = wcag.level || "";
    const count = f.totalOccurrences;
    // By WCAG conformance level
    if (wcagLevel === "A") levelA += count;
    else if (wcagLevel === "AA") levelAA += count;
    else if (wcagLevel === "AAA") levelAAA += count;
    // By WCAG version (A & AA only -- AAA is advisory and version tracking is less relevant)
    if (wcagLevel === "A" || wcagLevel === "AA") {
      const ver = getWcagVersionFromScs(wcag.scs || []);
      if (ver === "2.0") version20 += count;
      else if (ver === "2.1") version21 += count;
      else if (ver === "2.2") version22 += count;
    }
  }

  // Build filtered issue breakdown display strings (hide zero-value entries)
  const byLevelParts = [
    `A (${levelA})`,
    `AA (${levelAA})`,
    ...(levelAAA > 0 ? [`AAA (${levelAAA})`] : []),
  ];
  const byVersionParts = [
    `WCAG 2.0 (${version20})`,
    ...(version21 > 0 ? [`WCAG 2.1 (${version21})`] : []),
    ...(version22 > 0 ? [`WCAG 2.2 (${version22})`] : []),
  ];

  // Build priority table data (top 10 pages by total unique errors)
  const ALL_SCANNERS = ['axe', 'alfa', 'equalAccess', 'accesslint', 'sa11y'];
  const SCANNER_LABELS = { axe: 'axe', alfa: 'ALFA', equalAccess: 'Equal Access', accesslint: 'AccessLint', sa11y: 'Sa11y' };
  // Mapping from lowercase engine key (as stored in summary.engines) to SCANNERS key
  const ENGINE_KEY_MAP = { axe: 'axe', alfa: 'alfa', equalaccess: 'equalAccess', accesslint: 'accesslint', sa11y: 'sa11y' };

  // Determine which scanners to show columns for based on which engines were run
  const enginesSpec = summary.engines || ["all"];
  const isAllEngines = enginesSpec.includes("all");
  const activeScannerKeys = isAllEngines
    ? ALL_SCANNERS
    : [...new Set([
        ...enginesSpec.map(e => ENGINE_KEY_MAP[e.toLowerCase()]).filter(Boolean),
        'axe' // axe always included
      ])];
  // Preserve original SCANNERS order
  const SCANNERS = ALL_SCANNERS.filter(s => activeScannerKeys.includes(s));

  function getUnique(result, engine) {
    if (engine === 'axe') return result.axe?.uniqueFailedCount ?? result.axe?.counts?.failed ?? 0;
    if (engine === 'alfa') return result.alfa?.uniqueFailedCount ?? result.alfa?.counts?.failed ?? 0;
    if (engine === 'equalAccess') return result.equalAccess?.uniqueFailedCount ?? result.equalAccess?.counts?.failed ?? 0;
    if (engine === 'accesslint') return result.accesslint?.uniqueFailedCount ?? result.accesslint?.counts?.failed ?? 0;
    if (engine === 'sa11y') return result.sa11y?.uniqueFailedCount ?? result.sa11y?.counts?.failed ?? 0;
    return 0;
  }

  function getOverlap(result, engine) {
    if (engine === 'axe') return 0; // axe is the baseline, no overlap shown
    if (engine === 'alfa') return result.alfa?.crossEngineOverlapCount ?? 0;
    if (engine === 'equalAccess') return result.equalAccess?.crossEngineOverlapCount ?? 0;
    if (engine === 'accesslint') return result.accesslint?.crossEngineOverlapCount ?? 0;
    if (engine === 'sa11y') return result.sa11y?.crossEngineOverlapCount ?? 0;
    return 0;
  }

  const PRIORITY_TABLE_DEFAULT_ROWS = 10;

  const pagesByErrorCount = [...(results || [])]
    .filter(isReliableResult)
    .map(r => {
      const counts = {};
      for (const eng of SCANNERS) {
        counts[eng] = getUnique(r, eng);
      }
      const total = getPriorityTableUniqueTotal(r, SCANNERS);
      return { result: r, counts, total };
    })
    .filter(p => p.total > 0)
    .sort((a, b) => (b.counts.axe || 0) - (a.counts.axe || 0) || b.total - a.total);

  const totalPageCount = pagesByErrorCount.length;
  const extraPageCount = Math.max(0, totalPageCount - PRIORITY_TABLE_DEFAULT_ROWS);

  const topPagesHtml = (() => {
    const topPages = pagesByErrorCount.slice(0, 5);
    if (topPages.length === 0) return "";
    return `<section id="top-pages" class="action-summary" aria-labelledby="top-pages-heading">
      <div class="section-heading">
        <h2 id="top-pages-heading" tabindex="-1">Pages to check first</h2>
        <a href="#top-pages" class="anchor-link" aria-label="Link to Pages to check section"><span aria-hidden="true">#</span></a>
      </div>
      <p class="section-intro">Pages carrying the most axe findings. Open the page and validate the evidence with your own tool or assistive technology.</p>
      <div class="table-wrapper" role="region" aria-label="Pages with the most axe findings" tabindex="0">
        <table class="common-issues-table">
          <caption>Top pages by axe finding count</caption>
          <thead><tr><th scope="col">Page</th><th scope="col">axe</th><th scope="col">Total</th><th scope="col">Validate</th></tr></thead>
          <tbody>
            ${topPages.map(({ result, counts, total }) => {
              const url = result.finalUrl || result.submittedUrl;
              const title = decodeHtmlEntities(result.pageTitle || url).replace(/\s+/g, " ").trim();
              return `<tr>
                <th scope="row"><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(title)}</a><br><span class="data-note">${escapeHtml(url)}</span></th>
                <td class="count-cell">${counts.axe || 0}</td>
                <td class="count-cell">${total}</td>
                <td><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Open page</a></td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
      <p class="finding-actions"><a href="#priority-heading">See all pages by error count</a></p>
    </section>`;
  })();

  const priorityTableHtml = pagesByErrorCount.length > 0 ? `
    <section class="priority-section" aria-labelledby="priority-heading">
      <h2 id="priority-heading">🎯 Pages with Most Errors</h2>
      <p>Focus your efforts on these pages to make the biggest impact. Click any error count to filter the rule list below.
         Total counts unique findings across the active scanners, and numbers in parentheses (+N) still show findings that cover WCAG criteria already reported by axe.</p>
      <div class="table-wrapper" role="region" aria-label="Pages with most errors" tabindex="0">
        <table class="priority-table" aria-label="Pages sorted by total unique accessibility errors">
          <thead>
            <tr>
              <th scope="col" aria-sort="none"><button class="priority-sort-btn" data-sort-col="page" aria-label="Sort by page">Page <span class="sort-icon" aria-hidden="true">↕</span></button></th>
              ${SCANNERS.map(eng => `<th scope="col"${eng === 'axe' ? ' class="axe-col-header"' : ''} aria-sort="${eng === 'axe' ? 'descending' : 'none'}"><button class="priority-sort-btn" data-sort-col="${eng.toLowerCase()}" aria-label="Sort by ${SCANNER_LABELS[eng]} unique count">${SCANNER_LABELS[eng]} <span class="sort-icon" aria-hidden="true">${eng === 'axe' ? '↓' : '↕'}</span></button></th>`).join('')}
              <th scope="col" aria-sort="none"><button class="priority-sort-btn" data-sort-col="total" aria-label="Sort by total unique count">Total <span class="sort-icon" aria-hidden="true">↕</span></button></th>
            </tr>
          </thead>
          <tbody>
            ${pagesByErrorCount.map(({ result: r, counts, total }, index) => {
    const displayUrl = r.finalUrl || r.submittedUrl;
    const filterUrl = r.submittedUrl;  // Must match the URL stored in consolidatedFailures.pages
    const pageTitle = decodeHtmlEntities(r.pageTitle || displayUrl).replace(/\s+/g, " ").trim();
    const isExtra = index >= PRIORITY_TABLE_DEFAULT_ROWS;
    const sortAttrs = `data-sort-page="${escapeHtml(pageTitle)}" data-sort-total="${total}" ${SCANNERS.map(eng => `data-sort-${eng.toLowerCase()}="${escapeHtml(counts[eng])}"`).join(' ')}`;
    return `
              <tr${isExtra ? ' class="priority-row-extra" hidden' : ''} ${sortAttrs}>
                <td>
                  <a href="${escapeHtml(displayUrl)}" target="_blank" rel="noopener" title="${escapeHtml(displayUrl)}" class="page-link">
                    ${escapeHtml(pageTitle)}
                  </a>
                </td>
                ${SCANNERS.map(eng => {
      const count = counts[eng];
      const overlap = getOverlap(r, eng);
      if (count === 0) return `<td class="count-cell count-zero${eng === 'axe' ? ' axe-col-cell' : ''}">0</td>`;
      const overlapHtml = overlap > 0
        ? ` <span class="overlap-badge" title="${overlap} finding(s) cover WCAG criteria also reported by axe">(+${overlap})</span>`
        : '';
      return `<td class="count-cell${eng === 'axe' ? ' axe-col-cell' : ''}">
                    <button class="count-btn" 
                            data-page-url="${escapeHtml(filterUrl)}"
                            data-engine="${eng}"
                            data-engine-label="${escapeHtml(SCANNER_LABELS[eng])}"
                            aria-label="Filter: ${count} ${SCANNER_LABELS[eng]} errors on ${escapeHtml(pageTitle)}"
                            title="Click to filter rules for this page and scanner">
                      ${count}
                    </button>${overlapHtml}
                  </td>`;
    }).join('')}
                <td class="count-total"><strong>${total}</strong></td>
              </tr>`;
  }).join('')}
          </tbody>
        </table>
      </div>
      ${extraPageCount > 0 ? `
      <div class="show-all-pages-wrapper">
        <button class="btn btn-show-all-pages" id="show-all-pages-btn"
                aria-expanded="false">
          Show all ${totalPageCount} pages
        </button>
      </div>` : ''}
    </section>
  ` : '';

  // Reflow risk (WCAG 1.4.10): a page-level indicator, not a rule-based
  // engine, so it gets its own section rather than a priority-table column.
  const reflowFlagged = (results || []).filter(
    (r) => r.reflowRisk?.executed && (r.reflowRisk.result === 'failed' || r.reflowRisk.result === 'potential')
  );
  const reflowSectionHtml = `
    <section class="reflow-section" aria-labelledby="reflow-heading">
      <h2 id="reflow-heading">🧭 Reflow Risk (WCAG 1.4.10)</h2>
      <p>Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict —
        see <a href="https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md" target="_blank" rel="noopener">Behavioral Accessibility Automation</a>
        for what it can and cannot detect.</p>
${reflowFlagged.length > 0 ? `
      <div class="table-wrapper" role="region" aria-label="Pages with reflow risk" tabindex="0">
        <table class="reflow-table">
          <thead>
            <tr>
              <th scope="col">Page</th>
              <th scope="col">Result</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
${reflowFlagged.map((r) => {
    const displayUrl = r.finalUrl || r.submittedUrl;
    const pageTitle = r.pageTitle || displayUrl;
    const rr = r.reflowRisk;
    const badgeClass = rr.result === 'failed' ? 'badge-reflow-failed' : 'badge-reflow-potential';
    return `
            <tr>
              <td><a href="${escapeHtml(displayUrl)}" target="_blank" rel="noopener" title="${escapeHtml(displayUrl)}">${escapeHtml(pageTitle)}</a></td>
              <td><span class="badge ${badgeClass}">${escapeHtml(rr.result)}</span></td>
              <td>${escapeHtml(rr.description || '')}</td>
            </tr>`;
  }).join('')}
          </tbody>
        </table>
      </div>
      ` : `<p>✅ No horizontal overflow detected at 320px width on any scanned page!</p>`}
    </section>
  `;

  // Engine order and labels for accordion sections
  const ENGINE_ORDER = ['alfa', 'axe', 'equalAccess', 'accesslint', 'sa11y'];
  const ENGINE_ACCORDION_LABELS = {
    alfa: 'ALFA', axe: 'axe', equalAccess: 'Equal Access',
    accesslint: 'AccessLint', sa11y: 'Sa11y'
  };

  const actAlignmentIndex = new Map();
  for (const failure of consolidatedFailures) {
    const actRuleIds = getActRuleIds(failure.engine, failure.rule);
    failure.actRuleIds = actRuleIds;
    for (const actRuleId of actRuleIds) {
      if (!actAlignmentIndex.has(actRuleId)) {
        actAlignmentIndex.set(actRuleId, []);
      }
      actAlignmentIndex.get(actRuleId).push(failure);
    }
  }

  function renderActAlignment(failure, ruleSlug) {
    const actRuleIds = failure.actRuleIds || [];
    if (actRuleIds.length === 0) return "";

    const sortedAlignedFailures = (actRuleId) => {
      const aligned = (actAlignmentIndex.get(actRuleId) || [])
        .filter(other => other.engine !== failure.engine || other.rule !== failure.rule)
        .sort((a, b) => {
          const engineDiff = ENGINE_ORDER.indexOf(a.engine) - ENGINE_ORDER.indexOf(b.engine);
          if (engineDiff !== 0) return engineDiff;
          return getRuleDisplayId(a).localeCompare(getRuleDisplayId(b));
        });

      if (aligned.length === 0) {
        return `<p class="act-alignment-empty">No other scanned engines matched this ACT rule in the current report.</p>`;
      }

      return `<div class="act-alignment-links">
        ${aligned.map(other => `
          <a class="act-alignment-chip" href="#rule-${getRuleSlug(other)}">
            ${escapeHtml(ENGINE_ACCORDION_LABELS[other.engine] || other.engine)}: ${escapeHtml(getRuleDisplayId(other))}
          </a>
        `).join('')}
      </div>`;
    };

    return `
      <section class="act-alignment-section" aria-labelledby="act-alignment-${ruleSlug}">
        <h4 id="act-alignment-${ruleSlug}">ACT alignment</h4>
        <ul class="act-alignment-list">
          ${actRuleIds.map(actRuleId => `
            <li class="act-alignment-item">
              <div class="act-alignment-header">
                <span class="badge badge-act">ACT ${escapeHtml(actRuleId)}</span>
                <a class="act-rule-link" href="https://www.w3.org/WAI/standards-guidelines/act/rules/${actRuleId}/" target="_blank" rel="noopener">Open ACT rule</a>
              </div>
              ${sortedAlignedFailures(actRuleId)}
            </li>
          `).join('')}
        </ul>
      </section>`;
  }

  function makeRuleCard(f) {
    let ruleInfo;
    if (f.engine === 'alfa') {
      ruleInfo = formatAlfaRule(f.rule);
    } else if (f.engine === 'equalAccess') {
      const equalAccessName = getEqualAccessRuleName(f.rule);
      ruleInfo = { id: f.rule, description: equalAccessName || f.ruleTitle || f.metadata.description };
    } else {
      ruleInfo = { id: f.rule, description: f.ruleTitle || f.metadata.description };
    }
    const displayId = ruleInfo.id;
    const displayDesc = ruleInfo.description || "";
    const rolesData = JSON.stringify(f.metadata.roles);
    const pageCounts = normalizePageCounts(f.pages);
    const pageUrlsData = JSON.stringify([...pageCounts.keys()]);
    const ruleSlug = slugify(f.engine + "-" + displayId);
    // Use stored wcag info (set during buildEnhancedSummary), falling back to metadata
    const wcag = getRuleWcag(f);
    const wcagHtml = formatWcagHtml(wcag);
    const wcagLevel = wcag.level || "";
    const wcagVersion = wcagLevel === "best-practice"
      ? "best-practice"
      : getWcagVersionFromScs(wcag.scs);

    // Compute which disability categories this rule affects
    const disabilities = getDisabilitiesFromScs(wcag.scs || []);
    const disabilityIconsHtml = renderDisabilityIcons(disabilities);
    const disabilityData = JSON.stringify(disabilities);

    // Compute Functional Performance Criteria affected
    const fpsData = getFpsData(disabilities, wcag.scs || []);
    const fpsHtml = fpsData.length > 0
      ? `<section class="fps-section" aria-labelledby="fps-heading-${ruleSlug}">
          <h4 id="fps-heading-${ruleSlug}">Who is affected</h4>
          <p class="fps-note">Section 508 functional performance categories, not medical diagnoses. Prevalence is national context, not a count of the people who benefit from this specific fix.
            <a href="${escapeHtml(FPS_SOURCES.fpc.url)}" target="_blank" rel="noopener noreferrer">FPC 302</a> &middot;
            <a href="${escapeHtml(FPS_SOURCES.vision.url)}" target="_blank" rel="noopener noreferrer">CDC vision estimates</a> &middot;
            <a href="${escapeHtml(FPS_SOURCES.acs.url)}" target="_blank" rel="noopener noreferrer">ACS disability estimates</a> &middot;
            <a href="${escapeHtml(FPS_SOURCES.color.url)}" target="_blank" rel="noopener noreferrer">color-vision estimate</a>
          </p>
          <ul class="fps-list" aria-label="Functional performance criteria potentially affected by this issue">
            ${fpsData.map(fp => `
              <li class="fps-item">
                <span class="fps-item-label">${escapeHtml(fp.label)}</span>
                <span class="fps-item-pop">${escapeHtml(fp.population_pct)} &mdash; ${escapeHtml(fp.population_count)}</span>
                <span class="fps-item-desc">${escapeHtml(fp.description)}</span>
              </li>`).join('')}
          </ul>
        </section>`
      : '';
    const actAlignmentHtml = renderActAlignment(f, ruleSlug);

    return `
      <details class="rule-card"
               id="rule-${ruleSlug}"
               data-roles='${rolesData}'
               data-severity="${f.metadata.severity}"
               data-engine="${f.engine}"
               data-page-urls='${pageUrlsData}'
               data-wcag-level="${escapeHtml(wcagLevel)}"
               data-wcag-version="${escapeHtml(wcagVersion)}"
               data-disabilities='${disabilityData}'
               data-search="${escapeHtml((displayId + " " + displayDesc).toLowerCase())}">
        <summary>
          <div class="rule-summary-info">
            <span class="badge badge-count">${f.totalOccurrences}</span>
            <span class="badge badge-severity severity-${f.metadata.severity}">${f.metadata.severity}</span>
            <span class="badge badge-engine">${f.engine}</span>
            ${wcagHtml ? `<span class="wcag-inline">${wcagHtml}</span>` : ''}
            ${disabilityIconsHtml ? `<span class="disability-icons" aria-label="Affects: ${disabilities.map(d => DISABILITY_INFO[d].label).join(', ')}">${disabilityIconsHtml}</span>` : ''}
            <span>
              <strong>${escapeHtml(displayId)}</strong>${displayDesc ? `: ${escapeHtml(displayDesc)}` : ''}
              <a href="#rule-${ruleSlug}" class="anchor-link anchor-link-inline" aria-label="Link to ${escapeHtml(displayId)} rule">
                <span aria-hidden="true">#</span>
              </a>
            </span>
          </div>
          <div class="pages-affected">
            ${pageCounts.size} pages affected
          </div>
        </summary>
        <div class="rule-content">
          <div class="rule-details">
            <div>
              <h4>Rule Information</h4>
              <p><strong>Engine:</strong> ${f.engine}</p>
              <p><strong>Roles:</strong> ${f.metadata.roles.join(', ')}</p>
              <p><strong>Blocking:</strong> ${f.metadata.blocking ? '⚠️ Yes (Task-Blocking)' : 'No'}</p>
              ${wcagHtml ? `<p><strong>WCAG:</strong> ${wcagHtml}</p>` : ''}
              ${disabilities.length > 0 ? `<p><strong>Disabilities affected:</strong><br><span class="disability-icons-detail">${renderDisabilityIcons(disabilities)}</span></p>` : ''}
            </div>
            <div>
              <h4>Affected Pages</h4>
              <ul style="max-height: 150px; overflow-y: auto; font-size: 0.85rem;">
                ${Array.from(pageCounts.entries()).map(([url, count]) => `
                  <li><a href="${url}" target="_blank">${url}</a> (${count} occurrences)</li>
                `).join('')}
              </ul>
            </div>
          </div>
          ${fpsHtml}
          ${actAlignmentHtml}
          <h4>Examples</h4>
          <div class="example-list">
            ${f.examples.map((ex, i) => `
              <div class="example-item"
                   data-copy-rule-id="${escapeHtml(displayId)}"
                   data-copy-rule-url="${escapeHtml(f.ruleUrl || '')}"
                   data-copy-desc="${escapeHtml(displayDesc)}"
                   data-copy-engine="${escapeHtml(f.engine)}"
                   data-copy-wcag-scs="${escapeHtml(JSON.stringify(wcag.scs || []))}"
                   data-copy-wcag-level="${escapeHtml(wcagLevel)}"
                    data-copy-page-url="${escapeHtml(ex.url || '')}"
                    data-copy-html="${escapeHtml(ex.html || '')}"
                    data-copy-xpath="${escapeHtml(ex.xpath || '')}"
                    data-copy-message="${escapeHtml(ex.message || '')}"
                    data-copy-color-scheme="${escapeHtml(ex.colorScheme || 'light')}"
                    data-copy-viewport="${escapeHtml(ex.viewport || formatViewportToken(scanContext))}"
                    data-copy-browser="${escapeHtml(ex.browser || scanContext.browser)}"
                    data-copy-severity="${escapeHtml(f.metadata.severity || '')}"
                   data-copy-fingerprint="${escapeHtml(ex.fingerprint || '')}"
                   data-copy-pattern-id="${escapeHtml(ex.patternId || '')}"
                   data-copy-pages-count="${pageCounts.size}"
                   data-copy-occurrences="${f.totalOccurrences}"
                   data-copy-disabilities="${escapeHtml(disabilities.join(', '))}">
                <div class="example-meta">
                  <span>Example ${i + 1}</span>
                  <a href="${ex.url}" target="_blank" style="font-size: 0.75rem;">View on Page</a>
                  <button class="btn btn-copy btn-copy-failure" type="button" aria-label="Copy failure details for example ${i + 1} to clipboard">
                    📋 Copy failure details
                  </button>
                </div>
                ${ex.message ? `<div style="margin-bottom: 0.5rem; font-weight: 600;">${escapeHtml(ex.message)}</div>` : ''}
                <div class="example-mode">
                  <strong>Mode:</strong> <span class="badge ${ex.colorScheme === 'dark' ? 'badge-dark' : 'badge-light'}">${ex.colorScheme || 'light'}</span>
                  ${ex.firstSeenAt ? `<span class="first-seen">🕑 First identified: ${escapeHtml(formatFirstSeenDate(ex.firstSeenAt))}</span>` : ''}
                   ${renderBugIdDisplay(ex.fingerprint, ex.patternId)}
                   ${renderCorroborationBadge(ex.corroboratedBy)}
                </div>
                ${ex.html ? `<div class="example-code">${escapeHtml(ex.html)}</div>` : ''}
                ${ex.xpath ? `<div class="example-xpath">XPath: ${escapeHtml(ex.xpath)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </details>
    `;
  }

  // Per-engine accordion sections (collapsed by default)
  const engineAccordionHtml = ENGINE_ORDER
    .filter(eng => consolidatedFailures.some(f => f.engine === eng))
    .map(eng => {
      const label = ENGINE_ACCORDION_LABELS[eng];
      const engFailures = consolidatedFailures.filter(f => f.engine === eng);
      const engCardsHtml = engFailures.map(makeRuleCard).join('');
      return `
      <details class="accordion-section" id="accordion-${eng}">
        <summary class="accordion-header">
          <h2>All ${label} findings</h2>
          <span class="accordion-count">${engFailures.length} rule${engFailures.length !== 1 ? 's' : ''}</span>
        </summary>
        <div class="accordion-content rule-list">
          ${engCardsHtml}
        </div>
      </details>
      `;
    })
    .join('');

  // Native warnings are real engine evidence, but they are not WCAG failures
  // and do not take part in correlation. Show them as their own table.
  const warningRows = (() => {
    const counts = new Map();
    for (const result of summary.results ?? []) {
      for (const engine of Object.keys(result ?? {})) {
        const scanner = result[engine];
        if (!scanner || !Array.isArray(scanner.warnings)) continue;
        for (const warning of scanner.warnings) {
          if (!warning?.rule) continue;
          const key = `${engine}|${warning.rule}`;
          counts.set(key, (counts.get(key) ?? 0) + 1);
        }
      }
    }
    return [...counts.entries()]
      .map(([key, count]) => {
        const [engine, rule] = key.split("|");
        return { engine, label: ENGINE_ACCORDION_LABELS[engine] ?? engine, rule, count };
      })
      .sort((a, b) => b.count - a.count || a.engine.localeCompare(b.engine) || a.rule.localeCompare(b.rule));
  })();

  const engineWarningsHtml = warningRows.length === 0 ? "" : `
    <section class="priority-section" aria-labelledby="engine-warnings">
      <h2 id="engine-warnings" tabindex="-1">Native warnings (not counted as failures)</h2>
      <p>These are the engines' own warning classifications. They are retained as native evidence, are not treated as WCAG failures, and do not take part in cross-engine correlation.</p>
      <div class="table-wrapper">
        <table class="priority-table">
          <caption>Native warning findings by engine and rule</caption>
          <thead><tr><th scope="col">Engine</th><th scope="col">Native rule</th><th scope="col">Occurrences</th></tr></thead>
          <tbody>
            ${warningRows.map((row) => `<tr><th scope="row">${escapeHtml(row.label)}</th><td><code>${escapeHtml(row.rule)}</code></td><td class="count-cell">${row.count}</td></tr>`).join("\n            ")}
          </tbody>
        </table>
      </div>
    </section>
  `;

  // Engine filter options for the filter bar
  const engineFilterOptions = [
    '<option value="all">All Engines</option>',
    ...SCANNERS.map(s => `<option value="${s}">${escapeHtml(SCANNER_LABELS[s])}</option>`)
  ].join('');

  const filterControlsHtml = `
    <div class="filters" id="rule-filters" role="search" aria-label="Filter accessibility rules">
      <div class="filter-group">
        <label for="filter-type" class="filter-label">Type:</label>
        <select id="filter-type" aria-label="Filter by requirement type">
          <option value="all">All</option>
          <option value="wcag">WCAG Requirements</option>
          <option value="best-practice">Best Practices</option>
        </select>
      </div>
      <div class="filter-group">
        <label for="filter-level" class="filter-label">WCAG Level:</label>
        <select id="filter-level" aria-label="Filter by WCAG conformance level">
          <option value="all">All Levels</option>
          <option value="A">Level A only</option>
          <option value="A+AA">A &amp; AA</option>
          <option value="A+AA+AAA">A, AA &amp; AAA</option>
        </select>
      </div>
      <div class="filter-group">
        <label for="filter-version" class="filter-label">WCAG Version:</label>
        <select id="filter-version" aria-label="Filter by WCAG version">
          <option value="all">All Versions</option>
          <option value="2.0">WCAG 2.0</option>
          <option value="2.1">WCAG 2.1</option>
          <option value="2.2">WCAG 2.2</option>
        </select>
      </div>
      <div class="filter-group">
        <label for="filter-engine" class="filter-label">Engine:</label>
        <select id="filter-engine" aria-label="Filter by accessibility engine">
          ${engineFilterOptions}
        </select>
      </div>
      <div class="filter-group">
        <label for="filter-disability" class="filter-label">Disability:</label>
        <select id="filter-disability" aria-label="Filter by disability category affected">
          <option value="all">All Disabilities</option>
          <option value="visual">Visual</option>
          <option value="hearing">Hearing</option>
          <option value="motor">Motor</option>
          <option value="cognitive">Cognitive</option>
        </select>
      </div>
      <button class="btn btn-clear" id="clear-rule-filters" type="button" hidden>Clear Filters</button>
      <span id="filter-rule-count" class="filter-count-text" aria-live="polite" aria-atomic="true"></span>
    </div>`;

  // ── AI Remediation section ────────────────────────────────────────────────
  const remediationHtml = remediationResult ? renderRemediationSection(remediationResult, escapeHtml) : "";

  // ── Trend section ─────────────────────────────────────────────────────────
  const trendSectionHtml = trendData ? renderTrendSection(trendData, escapeHtml) : "";

  // ── Pattern and container inventory ───────────────────────────────────────
  const patternInventoryHtml = renderPatternInventorySection(summary.patternInventory, escapeHtml);

  // ── Change tracking section ────────────────────────────────────────────────
  const changeTracking = summary.changeTracking;
  const changeTrackingHtml = (changeTracking && (changeTracking.newCount > 0 || changeTracking.notObservedCount > 0))
    ? renderChangeTrackingSection(changeTracking, escapeHtml)
    : "";

  const reportHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Accessibility Report: ${escapeHtml(scanTitle || `Issue #${issueNumber}`)}</title>
  <script>document.documentElement.classList.add('js');</script>
  <script>${SITE_PREFERENCES_SCRIPT}</script>
  <noscript><style>.theme-preference { display: none !important; }</style></noscript>
  <style>
    /* ── Color tokens ── */
    :root {
      color-scheme: light dark;
      --primary: #0969da;
      --link: #0550ae;
      --link-visited: #6f42c1;
      --bg: #f6f8fa;
      --container-bg: #ffffff;
      --text: #24292f;
      --border: #d0d7de;
      --critical: #cf222e;
      --serious: #bc4c00;
      --moderate: #9a6700;
      --minor: #57606a;
      --success: #1a7f37;
      --muted: #57606a;
      --surface: #fafafa;
      --hover-bg: #f0f0f0;
      --code-bg: #f8f9fa;
      --bar-bg: #eeeeee;
      --code-color: #0550ae;
      --xpath-color: #663399;
      --anchor-icon: #57606a;
      --badge-count-text: #ffffff;
      --badge-dark-bg: #24292f;
      --badge-dark-text: #e6edf3;
      --filter-banner-bg: #dbeafe;
      --filter-banner-border: #b6d9fb;
    }

    /* ── Dark mode (system preference) ── */
    @media (prefers-color-scheme: dark) {
      :root {
        --primary: #58a6ff;
        --link: #79c0ff;
        --link-visited: #d2a8ff;
        --bg: #0d1117;
        --container-bg: #161b22;
        --text: #e6edf3;
        --border: #30363d;
        --critical: #ff7b72;
        --serious: #ffa657;
        --moderate: #e3b341;
        --minor: #8b949e;
        --success: #3fb950;
        --muted: #8b949e;
        --surface: #21262d;
        --hover-bg: #30363d;
        --code-bg: #1c2128;
        --bar-bg: #30363d;
        --code-color: #79c0ff;
        --xpath-color: #d2a8ff;
        --anchor-icon: #8b949e;
        --badge-count-text: #0d1117;
        --badge-dark-bg: #e6edf3;
        --badge-dark-text: #24292f;
        --filter-banner-bg: #0d2340;
        --filter-banner-border: #1e3a5f;
      }
    }

    /* ── Manual theme overrides via data-theme attribute ── */
    [data-theme="light"] {
      color-scheme: light;
      --primary: #0969da;
      --link: #0550ae;
      --link-visited: #6f42c1;
      --bg: #f6f8fa;
      --container-bg: #ffffff;
      --text: #24292f;
      --border: #d0d7de;
      --critical: #cf222e;
      --serious: #bc4c00;
      --moderate: #9a6700;
      --minor: #57606a;
      --success: #1a7f37;
      --muted: #57606a;
      --surface: #fafafa;
      --hover-bg: #f0f0f0;
      --code-bg: #f8f9fa;
      --bar-bg: #eeeeee;
      --code-color: #0550ae;
      --xpath-color: #663399;
      --anchor-icon: #57606a;
      --badge-count-text: #ffffff;
      --badge-dark-bg: #24292f;
      --badge-dark-text: #e6edf3;
      --filter-banner-bg: #dbeafe;
      --filter-banner-border: #b6d9fb;
    }

    [data-theme="dark"] {
      color-scheme: dark;
      --primary: #58a6ff;
      --link: #79c0ff;
      --link-visited: #d2a8ff;
      --bg: #0d1117;
      --container-bg: #161b22;
      --text: #e6edf3;
      --border: #30363d;
      --critical: #ff7b72;
      --serious: #ffa657;
      --moderate: #e3b341;
      --minor: #8b949e;
      --success: #3fb950;
      --muted: #8b949e;
      --surface: #21262d;
      --hover-bg: #30363d;
      --code-bg: #1c2128;
      --bar-bg: #30363d;
      --code-color: #79c0ff;
      --xpath-color: #d2a8ff;
      --anchor-icon: #8b949e;
      --badge-count-text: #0d1117;
      --badge-dark-bg: #e6edf3;
      --badge-dark-text: #24292f;
      --filter-banner-bg: #0d2340;
      --filter-banner-border: #1e3a5f;
    }

    /* ── Contrast preferences ── */
    ${contrastTokenCss('more')}
    ${contrastTokenCss('less')}
    @media (prefers-contrast: less) {
      .container { box-shadow: none; }
    }
    @media (prefers-contrast: custom) {
      :root,
      [data-theme="light"],
      [data-theme="dark"] {
        --bg: Canvas;
        --container-bg: Canvas;
        --text: CanvasText;
        --muted: CanvasText;
        --primary: LinkText;
        --border: CanvasText;
        --surface: Canvas;
        --hover-bg: Canvas;
      }
    }

    /* ── Forced-colors / high contrast ── */
    @media (forced-colors: active) {
      .card { border: 1px solid CanvasText; }
      .anchor-link:focus { outline: 2px solid Highlight; }
      .theme-preference select { color: ButtonText; background-color: ButtonFace; border: 1px solid ButtonText; }
      .skip-link { background: Canvas; color: CanvasText; border: 1px solid CanvasText; }
    }

    /* ── Smooth scroll (only when motion is acceptable) ── */
    @media (prefers-reduced-motion: no-preference) {
      html { scroll-behavior: smooth; }
    }

    /* ── Scroll offset for anchor targets ── */
    :target { scroll-margin-top: 1rem; }
    h1[tabindex="-1"]:focus,
    h2[tabindex="-1"]:focus,
    h3[tabindex="-1"]:focus { outline: none; }

    /* ── Skip link ── */
    .skip-link {
      position: absolute;
      top: -100%;
      left: 1rem;
      padding: 0.5rem 1rem;
      background: var(--container-bg);
      color: var(--primary);
      font-weight: bold;
      text-decoration: none;
      border: 2px solid var(--primary);
      border-radius: 4px;
      z-index: 9999;
    }
    .skip-link:focus { top: 1rem; }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      line-height: 1.6;
      color: var(--text);
      background-color: var(--bg);
      padding: 2rem;
    }
    a {
      color: var(--link);
      text-decoration: underline;
      text-decoration-thickness: 0.08em;
      text-underline-offset: 0.15em;
    }
    a:visited {
      color: var(--link-visited);
    }
    a:hover {
      text-decoration-thickness: 0.12em;
    }
    a:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
      border-radius: 3px;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: var(--container-bg);
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
    }

    header {
      border-bottom: 1px solid var(--border);
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
    }
    .header-content { flex: 1; min-width: 0; }
    h1 { color: var(--primary); font-size: 2rem; margin-bottom: 0.5rem; }
    .meta { color: var(--muted); font-size: 0.9rem; display: flex; gap: 1.5rem; flex-wrap: wrap; }
    .scan-context-summary {
      width: 100%;
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      padding-top: 0.25rem;
    }

    /* ── Theme preference ── */
    .theme-preference {
      flex-shrink: 0;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.4rem 0.5rem;
      min-width: 0;
      max-width: 100%;
    }
    .theme-preference label { color: var(--muted); font-size: 0.9rem; }
    .theme-preference select {
      width: auto;
      min-height: 2.25rem;
      padding: 0.35rem 0.5rem;
      border: 1px solid var(--border);
      border-radius: 4px;
      background-color: var(--container-bg);
      color: var(--text);
      font: inherit;
      font-size: 0.9rem;
      line-height: 1.2;
    }
    .theme-preference select:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
    .theme-status { flex-basis: 100%; font-size: 0.8rem; color: var(--muted); }
    .theme-status:empty { display: none; }

    /* ── Section headings with anchor links ── */
    .section-heading {
      font-size: 1.25rem;
      color: var(--text);
      margin-bottom: 1rem;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    /* The anchor link sits beside the heading, so it is not part of its name. */
    div.section-heading > h2, div.section-heading > h3 { font-size: inherit; margin: 0; }
    .section-heading-minor { font-size: 1.17em; margin-bottom: 0; }

    /* ── Anchor link icons ── */
    .anchor-link {
      opacity: 0;
      text-decoration: none;
      color: var(--anchor-icon);
      font-weight: normal;
      padding: 0 0.2rem;
      border-radius: 3px;
    }
    .anchor-link-inline {
      font-size: 0.8em;
      margin-right: 0.3rem;
    }
    .section-heading:hover .anchor-link,
    .section-heading:focus-within .anchor-link,
    .anchor-link:focus { opacity: 1; }
    .anchor-link:focus { outline: 2px solid var(--primary); outline-offset: 2px; }
    /* Show inline rule anchors when parent summary is hovered/focused */
    summary:hover .anchor-link,
    summary:focus-within .anchor-link { opacity: 1; }

    .nav { margin-bottom: 2rem; display: flex; gap: 1rem; border-bottom: 1px solid var(--border); }
    .nav-item { 
      padding: 0.5rem 1rem; 
      cursor: pointer; 
      border-bottom: 2px solid transparent;
      font-weight: 500;
      color: var(--text);
      background: transparent;
      border-top: none;
      border-left: none;
      border-right: none;
      font-size: 1rem;
      font-family: inherit;
    }
    .nav-item:hover { background: var(--hover-bg); }
    .nav-item:focus { outline: 2px solid var(--primary); outline-offset: -2px; }
    .nav-item.active { border-bottom-color: var(--primary); color: var(--primary); }

    .dashboard { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
    .card { border: 1px solid var(--border); padding: 1.5rem; border-radius: 6px; background: var(--container-bg); }
    .card h3 { font-size: 1rem; margin-bottom: 1rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
    .stat { font-size: 2.5rem; font-weight: 700; line-height: 1; margin-bottom: 0.5rem; }
    .card-issues-overview { grid-column: span 2; }
    @media (max-width: 700px) {
      .dashboard { grid-template-columns: 1fr; }
      .card-issues-overview { grid-column: auto; }
    }
    .issues-breakdown { list-style: disc; padding-left: 1.4rem; margin: 0; font-size: 0.9rem; line-height: 2; }
    .issues-breakdown li { color: var(--text); }
    .stat-inline { font-size: 1.4rem; font-weight: 700; }

    .bar-chart { display: flex; flex-direction: column; gap: 0.5rem; margin-top: 1rem; }
    .bar-item { display: flex; align-items: center; gap: 0.5rem; }
    .bar-label { width: 140px; font-size: 0.85rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .bar-container { flex-grow: 1; background: var(--bar-bg); height: 12px; border-radius: 6px; overflow: hidden; }
    .bar-fill { height: 100%; background: var(--primary); }

    .severity-Critical { color: var(--critical); }
    .severity-Serious { color: var(--serious); }
    .severity-Moderate { color: var(--moderate); }
    .severity-Minor { color: var(--minor); }

    .filters { margin-bottom: 1.5rem; display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; padding: 1rem; background: var(--surface); border: 1px solid var(--border); border-radius: 6px; }
    .filter-group { display: flex; align-items: center; gap: 0.4rem; }
    .filter-label { font-size: 0.9rem; font-weight: 600; white-space: nowrap; color: var(--text); }
    .filter-count-text { font-size: 0.85rem; color: var(--muted); margin-left: auto; }
    select, input {
      padding: 0.5rem;
      border: 1px solid var(--border);
      border-radius: 4px;
      background: var(--container-bg);
      color: var(--text);
    }
    select:focus, input:focus { outline: 2px solid var(--primary); outline-offset: 2px; border-color: var(--primary); }

    .rule-list { display: flex; flex-direction: column; gap: 1rem; }
    details { border: 1px solid var(--border); border-radius: 6px; overflow: hidden; }
    summary { 
      padding: 1rem; 
      background: var(--surface); 
      cursor: pointer; 
      font-weight: 600; 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
    }
    summary:hover { background: var(--hover-bg); }
    summary:focus { outline: 2px solid var(--primary); outline-offset: 2px; }
    summary::-webkit-details-marker { display: none; }
    .rule-summary-info { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
    .pages-affected { color: var(--muted); font-size: 0.8rem; }
    .badge { padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.75rem; font-weight: 600; }
    .badge-severity { background: var(--bar-bg); color: var(--text); }
    .badge-count { background: var(--primary); color: var(--badge-count-text); }
    .badge-engine { background: #e8f4fd; color: #0969da; border: 1px solid #b6d9fb; }
    .badge-act { background: #ecfeff; color: #155e75; border: 1px solid #67e8f9; }
    .badge-light { background: var(--container-bg); border: 1px solid var(--border); color: var(--text); }
    .badge-dark { background: var(--badge-dark-bg); color: var(--badge-dark-text); }
    .badge-wcag { font-size: 0.7rem; }
    .badge-level-a { background: #d1fae5; color: #065f46; border: 1px solid #6ee7b7; }
    .badge-level-aa { background: #dbeafe; color: #1e40af; border: 1px solid #93c5fd; }
    .badge-level-aaa { background: #ede9fe; color: #5b21b6; border: 1px solid #c4b5fd; }
    .badge-best-practice { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
    .badge-reflow-failed { background: #fee2e2; color: #991b1b; border: 1px solid #fca5a5; }
    .badge-reflow-potential { background: #fef3c7; color: #92400e; border: 1px solid #fcd34d; }
    .wcag-inline { display: inline-flex; align-items: center; gap: 0.25rem; }
    .wcag-sc-link { color: var(--link); font-size: 0.8rem; text-decoration: none; }
    .wcag-sc-link:hover { text-decoration: underline; }

    /* ── Disability category badges ── */
    .disability-icons { display: inline-flex; align-items: center; gap: 0.3rem; flex-wrap: wrap; }
    .disability-icons-detail { display: inline-flex; align-items: center; gap: 0.4rem; flex-wrap: wrap; margin-top: 0.3rem; }
    .disability-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.15rem 0.45rem;
      border-radius: 10px;
      font-size: 0.7rem;
      font-weight: 600;
      border: 1px solid;
      white-space: nowrap;
    }
    .disability-icon { flex-shrink: 0; }
    .disability-visual  { background: #e3f2fd; color: #1565c0; border-color: #90caf9; }
    .disability-hearing { background: #f3e5f5; color: #6a1b9a; border-color: #ce93d8; }
    .disability-motor   { background: #e8f5e9; color: #2e7d32; border-color: #a5d6a7; }
    .disability-cognitive { background: #fbe9e7; color: #bf360c; border-color: #ffab91; }

    /* Dark mode overrides for disability badges */
    @media (prefers-color-scheme: dark) {
      .disability-visual  { background: #0d2340; color: #90caf9; border-color: #1e3a5f; }
      .disability-hearing { background: #1c0a2e; color: #ce93d8; border-color: #4a1a6e; }
      .disability-motor   { background: #0a2818; color: #a5d6a7; border-color: #1c5e38; }
      .disability-cognitive { background: #2d0e00; color: #ffab91; border-color: #6b2100; }
    }
    [data-theme="dark"] .disability-visual  { background: #0d2340; color: #90caf9; border-color: #1e3a5f; }
    [data-theme="dark"] .disability-hearing { background: #1c0a2e; color: #ce93d8; border-color: #4a1a6e; }
    [data-theme="dark"] .disability-motor   { background: #0a2818; color: #a5d6a7; border-color: #1c5e38; }
    [data-theme="dark"] .disability-cognitive { background: #2d0e00; color: #ffab91; border-color: #6b2100; }

    .rule-content { padding: 1.5rem; border-top: 1px solid var(--border); }
    .rule-details { margin-bottom: 1.5rem; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
    .rule-details > div { min-width: 0; }
    .rule-details li { overflow-wrap: anywhere; }
    @media (max-width: 700px) {
      .rule-details { grid-template-columns: 1fr; gap: 1rem; }
    }
    .act-alignment-section { margin: 1.25rem 0 1.5rem; }
    .act-alignment-section h4 { margin-bottom: 0.75rem; }
    .act-alignment-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.75rem; }
    .act-alignment-item { padding: 0.85rem 0.95rem; border: 1px solid var(--border); border-radius: 6px; background: var(--surface); }
    .act-alignment-header { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.65rem; }
    .act-rule-link { color: var(--link); text-decoration: none; font-size: 0.85rem; }
    .act-rule-link:hover { text-decoration: underline; }
    .act-alignment-links { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .act-alignment-chip { display: inline-flex; align-items: center; padding: 0.2rem 0.55rem; border-radius: 999px; border: 1px solid var(--border); background: var(--container-bg); color: var(--text); text-decoration: none; font-size: 0.78rem; }
    .act-alignment-chip:hover { text-decoration: underline; }
    .act-alignment-empty { margin: 0; color: var(--muted); font-size: 0.85rem; }

    /* Functional Performance Criteria section */
    .fps-section { margin-bottom: 1.5rem; }
    .fps-section h4 { margin-bottom: 0.75rem; }
    .fps-note { color: var(--muted); font-size: 0.8rem; margin: 0 0 0.75rem; }
    .fps-note a { color: var(--link); }
    .fps-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.4rem; }
    .fps-item { display: flex; align-items: baseline; flex-wrap: wrap; gap: 0.35rem 0.75rem; font-size: 0.85rem; padding: 0.4rem 0.6rem; border-radius: 4px; background: var(--surface); border: 1px solid var(--border); }
    .fps-item-label { font-weight: 600; flex: 1; min-width: 0; }
    .fps-item-pop { color: var(--muted); white-space: nowrap; font-size: 0.8rem; }
    .fps-item-desc { color: var(--muted); font-size: 0.8rem; flex-basis: 100%; }
    .example-list { margin-top: 1rem; }
    .example-item { 
      border-left: 4px solid var(--primary); 
      background: var(--code-bg); 
      padding: 1rem; 
      margin-bottom: 1rem; 
      font-size: 0.85rem;
      color: var(--text);
    }
    .example-detail { display: grid; grid-template-columns: max-content 1fr; gap: 0.4rem 1rem; margin: 0; font-family: monospace; }
    .example-detail dt { font-family: sans-serif; font-weight: 600; color: var(--muted); white-space: nowrap; }
    .example-detail dd { margin: 0; word-break: break-all; white-space: pre-wrap; }
    .example-detail .example-url { font-family: sans-serif; }
    .example-detail .example-fix { font-family: sans-serif; white-space: pre-wrap; }
    .example-detail ul { margin: 0; padding-left: 1.5rem; }
    .example-code { color: var(--code-color); }
    .example-mode { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.5rem; }
    .first-seen { font-size: 0.8em; color: var(--muted); font-style: italic; }
    .replication-grid {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
      margin-top: 1rem;
    }
    .scan-context-note {
      margin-top: 0.75rem;
      color: var(--muted);
      font-size: 0.9rem;
    }
    .bug-id-display { font-size: 0.8em; color: var(--muted); }
    .bug-id-code { font-family: monospace; background: var(--code-bg); color: var(--code-color); padding: 0.1em 0.3em; border-radius: 3px; letter-spacing: 0.05em; user-select: all; }
    .corroboration-badge { font-size: 0.8em; font-weight: 600; padding: 0.1em 0.5em; border: 1px solid var(--border); border-radius: 3px; }

    /* Priority table */
    .priority-section { margin-bottom: 2rem; padding: 1.5rem; border: 1px solid var(--border); border-radius: 6px; background: var(--surface); }
    .priority-section h2 { font-size: 1.25rem; margin-bottom: 0.5rem; }
    .priority-section > p { color: var(--muted); font-size: 0.9rem; margin-bottom: 1rem; }
    .table-wrapper { overflow-x: auto; }
    .table-wrapper:focus-visible { outline: 3px solid var(--primary); outline-offset: 3px; }
    .priority-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }

    /* ── Table of contents ── */
    .toc { margin: 1.5rem 0; padding: 0.75rem 1rem; border: 1px solid var(--border); border-radius: 4px; background: var(--surface); }
    .toc h2 { font-size: 1.05rem; margin: 0 0 0.5rem; }
    .toc ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.35rem 1rem; }
    .toc a { display: inline-block; padding: 0.15rem 0; }

    /* ── Multi-engine evidence ── */
    .corr-section { margin: 2rem 0; }
    .corr-counts { display: grid; grid-template-columns: max-content 1fr; gap: 0.25rem 1rem; margin: 0.5rem 0 1.5rem; }
    @media (max-width: 700px) {
      .corr-counts { grid-template-columns: 1fr; }
      .corr-counts dt, .corr-counts dd { min-width: 0; overflow-wrap: anywhere; }
    }
    .corr-counts dt { font-weight: 600; }
    .corr-counts dd { margin: 0; }
    .table-scroll { overflow-x: auto; }
    .corr-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; margin: 0.5rem 0 1.5rem; }
    .corr-table caption { text-align: left; padding-bottom: 0.25rem; font-weight: 600; }
    .corr-table th, .corr-table td { border: 1px solid var(--border); padding: 0.35rem 0.5rem; text-align: left; vertical-align: top; }
    .corr-table thead th { background: var(--surface); }
    .corr-issues { list-style: none; padding-left: 0; }
    .corr-issues > li { border: 1px solid var(--border); border-radius: 4px; margin-bottom: 0.75rem; padding: 0.5rem 0.75rem; }
    .corr-issues code { overflow-wrap: anywhere; }
    .corr-issues summary { cursor: pointer; font-weight: 600; }
    .corr-issues summary:focus-visible { outline: 3px solid var(--primary); outline-offset: 2px; }
    .corr-tag { font-weight: 400; font-size: 0.8rem; border: 1px solid var(--border); border-radius: 3px; padding: 0 0.3rem; margin-left: 0.35rem; }
    .corr-filter { border: 1px solid var(--border); padding: 0.5rem 0.75rem; margin-bottom: 0.75rem; }
    .corr-filter-options { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .corr-filter-hint { margin: 0.25rem 0 0.5rem; }
    .act-tag { font-size: 0.8rem; border: 1px solid var(--border); border-radius: 3px; padding: 0 0.3rem; white-space: nowrap; }
    .act-engine-list { margin: 0; padding-left: 1.1rem; }
    .act-review { font-size: 0.8rem; border: 1px solid var(--border); border-radius: 3px; padding: 0 0.3rem; }
    @media (forced-colors: active) {
      .corr-table th, .corr-table td, .corr-issues > li, .corr-filter, .act-tag, .act-review { border-color: CanvasText; }
    }
    .priority-table th { background: var(--bar-bg); padding: 0.6rem 0.8rem; text-align: left; font-weight: 600; border-bottom: 2px solid var(--border); white-space: nowrap; }
    .show-all-pages-wrapper { margin-top: 0.75rem; text-align: center; }
    .btn-show-all-pages { background: var(--container-bg); color: var(--primary); border: 1px solid var(--primary); border-radius: 6px; padding: 0.4rem 1rem; font-size: 0.85rem; font-weight: 600; cursor: pointer; }
    .btn-show-all-pages:hover { background: var(--hover-bg); }
    .btn-show-all-pages:focus { outline: 2px solid var(--primary); outline-offset: 2px; }
    .priority-table td { padding: 0.5rem 0.8rem; border-bottom: 1px solid var(--border); vertical-align: middle; }
    .priority-table tr:last-child td { border-bottom: none; }
    .priority-table tr:hover td { background: var(--hover-bg); }
    .count-cell { text-align: right; }
    .count-zero { color: var(--muted); }
    .count-total { text-align: right; }
    .priority-table thead th.axe-col-header { background: var(--primary); color: var(--badge-count-text); border-bottom-color: var(--primary); }
    .priority-table thead th.axe-col-header .priority-sort-btn { color: var(--badge-count-text); font-weight: 700; font-size: 1em; }
    .priority-table thead th.axe-col-header .priority-sort-btn:hover { color: var(--badge-count-text); opacity: 0.85; }
    .axe-col-cell { background: color-mix(in srgb, var(--primary) 8%, transparent); font-weight: 700; }
    .overlap-badge {
      font-size: 0.8em;
      color: var(--muted);
      font-weight: 500;
      white-space: nowrap;
      cursor: help;
    }
    .count-btn {
      background: none;
      border: 1px solid transparent;
      border-radius: 4px;
      padding: 0.2rem 0.6rem;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--link);
      min-width: 2.5rem;
      text-align: right;
      transition: background 0.15s, border-color 0.15s;
    }
    .count-btn:hover { background: var(--hover-bg); border-color: var(--primary); }
    .count-btn:focus { outline: 2px solid var(--primary); outline-offset: 2px; }
    .count-btn.active-filter { background: var(--primary); color: var(--badge-count-text); border-color: var(--primary); }
    .page-link { font-weight: 500; max-width: 320px; display: inline-block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; vertical-align: middle; }
    .priority-sort-btn { background: none; border: none; cursor: pointer; font-size: inherit; font-weight: 600; color: inherit; padding: 0; display: inline-flex; align-items: center; gap: 0.3em; }
    .priority-sort-btn:hover { color: var(--primary); }
    .priority-sort-btn:focus { outline: 2px solid var(--primary); outline-offset: 2px; }
    .priority-sort-btn .sort-icon { font-size: 0.75em; opacity: 0.6; }
    .priority-table th[aria-sort] .sort-icon { opacity: 1; color: var(--primary); }

    /* Accordion sections for per-engine issue groups */
    .accordion-section {
      margin: 1.5rem 0;
      border: 1px solid var(--border);
      border-radius: 6px;
      overflow: hidden;
    }
    .accordion-header {
      padding: 1rem 1.25rem;
      background: var(--surface);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      list-style: none;
      font-weight: 600;
    }
    .accordion-header::-webkit-details-marker { display: none; }
    .accordion-header::marker { content: none; }
    .accordion-header::before {
      content: '▶';
      font-size: 0.7rem;
      color: var(--muted);
      flex-shrink: 0;
      transition: transform 0.15s ease;
      order: -1;
    }
    .accordion-section[open] > .accordion-header::before { transform: rotate(90deg); }
    .accordion-section[open] > .accordion-header {
      border-bottom: 1px solid var(--border);
      border-radius: 6px 6px 0 0;
    }
    .accordion-header:hover { background: var(--hover-bg); }
    .accordion-header:focus { outline: 2px solid var(--primary); outline-offset: -2px; }
    .accordion-header h2 {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--text);
      flex: 1;
    }
    .accordion-count {
      font-size: 0.8rem;
      color: var(--muted);
      font-weight: normal;
      white-space: nowrap;
    }
    .accordion-content {
      padding: 1rem 1.25rem;
    }

    /* Active filter banner */
    .filter-banner {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
      background: var(--filter-banner-bg);
      border: 1px solid var(--filter-banner-border);
      border-radius: 6px;
      padding: 0.6rem 1rem;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }
    .filter-banner.hidden { display: none !important; }
    .filter-banner-text { flex: 1; }
    .filter-banner-actions { display: flex; gap: 0.5rem; }
    .btn { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.35rem 0.75rem; border-radius: 6px; font-size: 0.85rem; font-weight: 600; cursor: pointer; border: 1px solid; }
    .btn:focus { outline: 2px solid var(--primary); outline-offset: 2px; }
    .btn-clear { background: var(--container-bg); color: var(--text); border-color: var(--border); }
    .btn-clear:hover { background: var(--hover-bg); }
    .btn-copy { background: var(--success); color: var(--badge-count-text); border-color: var(--success); }
    .btn-copy:hover { background: #156b31; }
    .btn-copy.copied { background: var(--muted); border-color: var(--muted); }

    .hidden { display: none !important; }
    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    footer {
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--border);
      text-align: center;
      color: var(--muted);
      font-size: 0.875rem;
    }

    footer a {
      color: var(--primary);
      text-decoration: none;
      font-weight: 600;
    }

    footer a:hover {
      text-decoration: underline;
    }

    /* ── AI Remediation section ── */
    .remediation-section {
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 2px solid var(--border);
    }

    .remediation-section h2 {
      margin-bottom: 1rem;
    }

    .remediation-disclaimer {
      background: var(--badge-bg, #f6f8fa);
      border-left: 4px solid var(--primary);
      padding: 0.75rem 1rem;
      margin-bottom: 1.5rem;
      border-radius: 0 4px 4px 0;
      font-size: 0.875rem;
      color: var(--muted);
    }

    .remediation-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .remediation-item {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem;
      margin-bottom: 1.25rem;
    }

    .remediation-item h3 {
      margin-bottom: 0.5rem;
      font-size: 1rem;
    }

    .engine-tag {
      font-size: 0.8rem;
      font-weight: normal;
      color: var(--muted);
    }

    .badge-wcag {
      display: inline-block;
      padding: 0.1rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
      background: var(--badge-bg, #ddf4ff);
      color: #0969da;
      border: 1px solid #b6e3ff;
      margin-bottom: 0.5rem;
    }

    .occurrence-count {
      font-size: 0.875rem;
      color: var(--muted);
      margin-bottom: 0.75rem;
    }

    .code-block {
      margin-bottom: 0.75rem;
    }

    .code-label {
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--muted);
      margin-bottom: 0.25rem;
    }

    .code-block pre {
      background: var(--code-bg, #f6f8fa);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 0.75rem;
      overflow-x: auto;
      font-size: 0.85rem;
    }

    .code-block--fixed pre {
      border-left: 3px solid #2da44e;
    }

    .remediation-explanation,
    .wcag-reference {
      font-size: 0.9rem;
      margin-bottom: 0.5rem;
    }

    .suggestion-unavailable {
      color: var(--muted);
      font-size: 0.875rem;
    }

    /* ── Dark mode overrides for badge and button components with light-only colors ── */
    @media (prefers-color-scheme: dark) {
      .badge-engine { background: #0d2340; color: #79c0ff; border-color: #1e3a5f; }
      .badge-act { background: #0f172a; color: #67e8f9; border-color: #155e75; }
      .badge-level-a { background: #0a2818; color: #3fb950; border-color: #1c5e38; }
      .badge-level-aa { background: #0d2340; color: #58a6ff; border-color: #1e3a5f; }
      .badge-level-aaa { background: #1c1040; color: #d2a8ff; border-color: #403070; }
      .badge-best-practice { background: #2d1e00; color: #e3b341; border-color: #5a3d00; }
      .btn-copy:hover { background: #319b40; }
    }
    [data-theme="dark"] .badge-engine { background: #0d2340; color: #79c0ff; border-color: #1e3a5f; }
    [data-theme="dark"] .badge-act { background: #0f172a; color: #67e8f9; border-color: #155e75; }
    [data-theme="dark"] .badge-level-a { background: #0a2818; color: #3fb950; border-color: #1c5e38; }
    [data-theme="dark"] .badge-level-aa { background: #0d2340; color: #58a6ff; border-color: #1e3a5f; }
    [data-theme="dark"] .badge-level-aaa { background: #1c1040; color: #d2a8ff; border-color: #403070; }
    [data-theme="dark"] .badge-best-practice { background: #2d1e00; color: #e3b341; border-color: #5a3d00; }
    [data-theme="dark"] .btn-copy:hover { background: #319b40; }

    /* ── Trend / scan-history section ── */
    .trend-section {
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 1.25rem 1.5rem;
      margin-bottom: 2rem;
      background: var(--surface);
    }
    .trend-section h2 { font-size: 1.15rem; margin-bottom: 0.75rem; color: var(--text); }
    .trend-overview { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; }
    .trend-delta {
      display: inline-flex; align-items: center; gap: 0.3rem;
      padding: 0.3rem 0.75rem; border-radius: 20px;
      font-weight: 700; font-size: 0.95rem;
    }
    .trend-delta--improving { background: #dafbe1; color: #1a7f37; }
    .trend-delta--worsening { background: #ffebe9; color: #cf222e; }
    .trend-delta--stable    { background: #fff8c5; color: #9a6700; }
    @media (prefers-color-scheme: dark) {
      .trend-delta--improving { background: rgba(63, 185, 80, 0.15); color: #3fb950; }
      .trend-delta--worsening { background: rgba(255, 123, 114, 0.15); color: #ff7b72; }
      .trend-delta--stable    { background: rgba(227, 179, 65, 0.15); color: #e3b341; }
    }
    [data-theme="dark"] .trend-delta--improving { background: rgba(63, 185, 80, 0.15); color: #3fb950; }
    [data-theme="dark"] .trend-delta--worsening { background: rgba(255, 123, 114, 0.15); color: #ff7b72; }
    [data-theme="dark"] .trend-delta--stable    { background: rgba(227, 179, 65, 0.15); color: #e3b341; }
    .trend-meta { font-size: 0.85rem; color: var(--muted); }
    .trend-chart-wrap {
      margin-bottom: 1rem;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
    .trend-chart-wrap svg { display: block; max-width: 100%; }
    .trend-bar-label { font-size: 10px; fill: var(--muted); }
    .trend-bar-value { font-size: 10px; fill: var(--text); font-weight: 600; }
    .trend-bar-rect--improving { fill: #2da44e; }
    .trend-bar-rect--worsening { fill: #cf222e; }
    .trend-bar-rect--stable    { fill: #9a6700; }
    .trend-bar-rect--baseline  { fill: var(--primary); }
    details.trend-history-details { margin-bottom: 0.75rem; }
    details.trend-history-details > summary {
      cursor: pointer; font-size: 0.9rem; font-weight: 600; color: var(--primary);
      padding: 0.25rem 0; list-style: none;
    }
    details.trend-history-details > summary::before { content: "▶ "; font-size: 0.7rem; }
    details.trend-history-details[open] > summary::before { content: "▼ "; }
    .trend-history-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; margin-top: 0.5rem; }
    .trend-history-table th, .trend-history-table td {
      padding: 0.4rem 0.6rem; text-align: right; border-bottom: 1px solid var(--border);
    }
    .trend-history-table th:first-child, .trend-history-table td:first-child { text-align: left; }
    .trend-history-table thead th { background: var(--surface); font-weight: 600; }
    .trend-change--positive { color: var(--critical); }
    .trend-change--negative { color: var(--success); }
    .systemic-patterns { margin-top: 0.75rem; }
    .systemic-patterns h3 { font-size: 0.95rem; margin-bottom: 0.5rem; color: var(--text); }
    .systemic-patterns ul { list-style: none; padding: 0; margin: 0; font-size: 0.85rem; }
    .systemic-patterns li { padding: 0.25rem 0; border-bottom: 1px solid var(--border); display: flex; gap: 0.5rem; align-items: baseline; }
    .systemic-patterns li:last-child { border-bottom: none; }
    .systemic-rule-id { font-family: ui-monospace, monospace; color: var(--code-color); }
    .systemic-count { font-weight: 600; white-space: nowrap; }
    /* ── Change tracking section ── */
    .change-tracking-section {
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 1.25rem 1.5rem;
      margin-bottom: 2rem;
      background: var(--surface);
    }
    .change-tracking-section h2 { font-size: 1.15rem; margin-bottom: 0.75rem; color: var(--text); }
    .change-tracking-summary { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; }
    .change-badge {
      display: inline-flex; align-items: center; gap: 0.5rem;
      padding: 0.4rem 0.9rem; border-radius: 20px; font-weight: 600;
    }
    .change-badge-new { background: #ffebe9; color: #cf222e; }
    .change-badge-resolved { background: #dafbe1; color: #1a7f37; }
    @media (prefers-color-scheme: dark) {
      .change-badge-new { background: rgba(255, 123, 114, 0.15); color: #ff7b72; }
      .change-badge-resolved { background: rgba(63, 185, 80, 0.15); color: #3fb950; }
    }
    [data-theme="dark"] .change-badge-new { background: rgba(255, 123, 114, 0.15); color: #ff7b72; }
    [data-theme="dark"] .change-badge-resolved { background: rgba(63, 185, 80, 0.15); color: #3fb950; }
    .change-count { font-size: 1.3rem; line-height: 1; }
    .change-details { margin-top: 0.75rem; }
    .change-details > summary {
      cursor: pointer; font-size: 0.9rem; font-weight: 600; color: var(--primary);
      padding: 0.25rem 0; list-style: none;
    }
    .change-details > summary::before { content: "▶ "; font-size: 0.7rem; }
    .change-details[open] > summary::before { content: "▼ "; }
    .change-details-note { font-size: 0.85rem; color: var(--muted); margin: 0.5rem 0; }
    .change-list { list-style: disc; padding-left: 1.5rem; font-size: 0.85rem; margin: 0.5rem 0; }
    .change-list li { padding: 0.2rem 0; }
    @media print {
      .nav, .filters, .nav-item, .priority-section, .filter-banner, .theme-preference, .skip-link, .anchor-link { display: none; }
      details { border: none; }
      summary { background: none; padding: 0.5rem 0; border-bottom: 1px solid var(--border); }
      .container { box-shadow: none; max-width: none; width: 100%; padding: 0; }
    }
    /* ── Remediation-first report shell ── */
    .report-header-main { min-width: 0; }
    .report-header-main h1, .report-header-main .report-site-url { overflow-wrap: anywhere; }
    .report-header {
      align-items: flex-start;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }
    .report-header-main { flex: 1; min-width: 0; }
    .report-eyebrow {
      margin: 0 0 0.35rem;
      color: var(--muted);
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .report-header h1 {
      color: var(--text);
      font-size: clamp(1.7rem, 3vw, 2.35rem);
      line-height: 1.2;
      margin: 0 0 0.35rem;
    }
    .report-site-url {
      margin: 0 0 0.35rem;
      font-size: 1rem;
      overflow-wrap: anywhere;
    }
    .report-metadata {
      color: var(--muted);
      margin: 0 0 1rem;
    }
    .scan-summary {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
      gap: 0.75rem;
      margin: 0 0 1rem;
    }
    .scan-summary > div {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0.75rem 0.9rem;
      background: var(--surface);
    }
    .scan-summary dt {
      color: var(--muted);
      font-size: 0.82rem;
      font-weight: 600;
      margin-bottom: 0.15rem;
    }
    .scan-summary dd {
      margin: 0;
      color: var(--text);
      font-size: 1.55rem;
      font-weight: 700;
      line-height: 1.1;
    }
    .assessment-limitation {
      border-inline-start: 4px solid var(--primary);
      padding: 0.65rem 0.9rem;
      margin: 0 0 0.85rem;
      background: var(--surface);
      border-radius: 0 6px 6px 0;
    }
    .changes-summary { margin: 0 0 1rem; }
    .review-items { overflow-wrap: anywhere; }
    .review-items ul { margin: 0.75rem 1rem; padding-left: 1rem; }
    .review-items li { margin-bottom: 0.5rem; }
    .review-items > p { margin: 0.75rem 1rem; }
    .reliability-note {
      border-inline-start: 4px solid var(--moderate);
      padding: 0.65rem 0.9rem;
      margin: 0 0 1rem;
      background: var(--surface);
      border-radius: 0 6px 6px 0;
    }
    .scan-details {
      margin: 0 0 1.5rem;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0.65rem 0.9rem;
      background: var(--container-bg);
    }
    .scan-details > summary { cursor: pointer; font-weight: 600; }
    .scan-details .meta { margin-top: 0.75rem; }
    .mode-summary { margin-top: 0.35rem; }

    .remediation-workspace { margin: 2rem 0; }
    .action-summary { margin: 1.75rem 0; }
    #more-contrast p, #more-contrast ul, #more-contrast pre, #more-contrast .table-wrapper { margin: 0.75rem 0; }
    #more-contrast h3 { margin: 1.5rem 0 0.5rem; }
    #more-contrast ul { padding-left: 1.5rem; }
    #more-contrast pre { overflow-x: auto; padding: 0.75rem; background: var(--code-bg); border: 1px solid var(--border); }
    #more-contrast code { overflow-wrap: anywhere; }
    #more-contrast pre code { overflow-wrap: normal; }
    .common-issues-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    .common-issues-table caption { text-align: left; padding-bottom: 0.35rem; font-weight: 600; }
    .common-issues-table th, .common-issues-table td { border-bottom: 1px solid var(--border); padding: 0.45rem 0.5rem; text-align: left; vertical-align: top; }
    .common-issues-table thead th { background: var(--surface); }
    .secondary-section { border: 1px solid var(--border); border-radius: 10px; padding: 0 1rem; background: var(--surface); }
    .secondary-section > summary { cursor: pointer; padding: 0.9rem 0; }
    .secondary-summary h2 { margin: 0; border-bottom: 0; display: inline; }
    .secondary-count { color: var(--muted); font-weight: 500; font-size: 0.9rem; margin-inline-start: 0.5rem; }
    .priority-lead { color: var(--muted); margin: 0 0 0.4rem; }
    .priority-actions { margin: 0.25rem 0 0.5rem; }
    .priority-actions a { font-weight: 600; }
    .priority-more { margin-top: 0.35rem; border-top: 1px solid var(--border); padding-top: 0.55rem; }
    .priority-more > summary { cursor: pointer; font-weight: 600; }
    .remediation-filters { align-items: flex-end; }
    .remediation-filters .filter-group { flex: 1 1 12rem; min-width: 0; max-width: 100%; flex-direction: column; align-items: stretch; }
    .remediation-filters .filter-label { display: block; margin-bottom: 0.2rem; }
    .remediation-filters select { width: 100%; max-width: 100%; min-width: 0; }
    .remediation-filters .filter-count-text { margin-inline-start: auto; }
    .backlog-downloads { margin: 0 0 1rem; }
    .backlog-group {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem 1.1rem;
      margin: 0 0 1rem;
      background: var(--container-bg);
    }
    .backlog-group-header h3 { margin: 0.25rem 0 0.2rem; font-size: 1.15rem; }
    .backlog-meta { color: var(--muted); font-size: 0.9rem; margin: 0 0 0.45rem; }
    .repair-guidance { margin: 0.75rem 0; border: 1px solid var(--border); border-radius: 8px; padding: 0.75rem 0.9rem; background: var(--surface); }
    .repair-guidance > summary { cursor: pointer; font-weight: 600; }
    .repair-guidance h4 { margin: 0.75rem 0 0.35rem; font-size: 1rem; }
    .repair-guidance p { margin: 0.4rem 0; }
    .repair-source { font-size: 0.92rem; }
    .repair-options { margin: 0.35rem 0 0.5rem; padding-left: 1.4rem; }
    .repair-options > li { margin: 0.5rem 0; }
    .repair-options ul { margin: 0.25rem 0; padding-left: 1.2rem; }
    .repair-applicability { border: 1px solid currentColor; border-radius: 999px; padding: 0 0.4rem; font-size: 0.8rem; font-weight: 600; }
    .repair-verification { margin-top: 0.5rem; }
    .repair-verification > summary { cursor: pointer; font-weight: 600; }
    .issue-export { margin-top: 0.75rem; border-top: 1px solid var(--border); padding-top: 0.55rem; }
    .issue-export > summary { cursor: pointer; font-weight: 600; }
    .issue-export textarea {
      width: 100%;
      max-width: 100%;
      margin: 0.5rem 0;
      padding: 0.6rem;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--surface);
      color: var(--text);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.8rem;
      line-height: 1.5;
    }
    .export-actions { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
    .export-actions .btn { font-size: 0.9rem; }
    .section-intro { max-width: 75ch; color: var(--muted); margin: 0 0 1rem; }
    .empty-state {
      border: 1px dashed var(--border);
      border-radius: 8px;
      padding: 1rem;
      background: var(--surface);
    }
    .priority-fix, .shared-fix, .improvement {
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 1rem 1.1rem;
      margin: 0 0 1rem;
      background: var(--container-bg);
    }
    .priority-fix-header, .backlog-group-header {
      display: block;
      border-bottom: 0;
      margin-bottom: 0;
      padding-bottom: 0;
    }
    .priority-fix-header h3, .shared-fix h3, .improvement h3 {
      margin: 0.25rem 0 0.2rem;
      font-size: 1.2rem;
      line-height: 1.3;
    }
    .technical-title { color: var(--muted); margin: 0 0 0.6rem; font-size: 0.92rem; }
    .priority-line { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; margin: 0; }
    .priority-badge {
      display: inline-block;
      min-width: 2.4rem;
      text-align: center;
      padding: 0.1rem 0.45rem;
      border: 1px solid currentColor;
      border-radius: 4px;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .priority-p0 { color: var(--critical); }
    .priority-p1 { color: var(--serious); }
    .priority-p2 { color: var(--moderate); }
    .priority-p3 { color: var(--minor); }
    .priority-label { font-weight: 700; }
    .provisional-status {
      color: var(--muted);
      font-size: 0.82rem;
      border: 1px solid var(--border);
      border-radius: 999px;
      padding: 0 0.45rem;
    }
    .user-impact { margin: 0.35rem 0 0.75rem; }
    .finding-summary {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
      gap: 0.5rem 1rem;
      margin: 0 0 0.75rem;
    }
    .finding-summary div { min-width: 0; }
    .finding-summary dt { color: var(--muted); font-size: 0.8rem; font-weight: 600; }
    .finding-summary dd { margin: 0.1rem 0 0; }
    .priority-reasons { color: var(--muted); font-size: 0.9rem; margin: 0 0 0.5rem; }
    .group-members { color: var(--muted); font-size: 0.9rem; margin: 0 0 0.5rem; }
    .member-evidence { margin: 0.5rem 0; border-top: 1px solid var(--border); padding-top: 0.5rem; }
    .member-evidence > summary { cursor: pointer; font-weight: 600; }
    .member-evidence ul { margin: 0.4rem 0; padding-left: 1.4rem; }
    .member-evidence li { margin: 0.2rem 0; }
    .fix-guidance { margin: 0.6rem 0 0.75rem; border-top: 1px solid var(--border); padding-top: 0.55rem; }
    .fix-guidance > summary { cursor: pointer; font-weight: 600; }
    .fix-guidance h4 { margin: 0.6rem 0 0.25rem; font-size: 1rem; }
    .finding-actions { margin: 0.5rem 0 0; }
    .priority-model { margin-top: 1rem; border-top: 1px solid var(--border); padding-top: 0.75rem; }
    .priority-model > summary { cursor: pointer; font-weight: 600; }
    .data-note { color: var(--muted); font-size: 0.85rem; }
    .improvement-meta { color: var(--muted); font-size: 0.9rem; margin: 0 0 0.35rem; }
    .scope-summary {
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 0.75rem 0.9rem;
      background: var(--surface);
      margin: 0 0 1rem;
    }
    .scope-summary p { margin: 0.2rem 0; }
    .manual-priorities { margin: 1rem 0 1.5rem; }
    .manual-priorities h3 { margin-bottom: 0.35rem; }
    .manual-priorities table { width: 100%; border-collapse: collapse; }
    .manual-priorities th, .manual-priorities td {
      text-align: start;
      vertical-align: top;
      padding: 0.45rem 0.55rem;
      border-bottom: 1px solid var(--border);
    }
    .manual-priorities thead th { background: var(--surface); }
    .supporting-evidence { margin-top: 2rem; }
    @media (max-width: 40rem) {
      .report-header { flex-direction: column-reverse; }
      .scan-summary dd { font-size: 1.3rem; }
    }
    @media print {
      .toc, .scan-details, .priority-model, .filters, .theme-preference { display: none; }
      .priority-fix, .shared-fix, .improvement { break-inside: avoid; }
      .secondary-section > summary { display: none !important; }
      .secondary-section > *:not(summary) { display: block !important; }
    }
${REPORT_EVIDENCE_CSS}
${ASSESSMENT_CSS}

    /* ── Contrast preferences: components with their own colors ── */
    @media (prefers-contrast: more), (prefers-contrast: less) {
      ${TINTED_BADGES} { background: var(--container-bg); color: var(--text); border: 1px solid var(--border); }
      .btn:not(.btn-copy) { background: var(--container-bg); color: var(--text); border-color: var(--border); }
      .btn:not(.btn-copy):hover { background: var(--hover-bg); }
      .btn-copy:hover { background: var(--success); text-decoration: underline; }
    }
    @media (prefers-contrast: more) {
      a { text-decoration: underline; }
      .priority-sort-btn .sort-icon { opacity: 1; }
    }
  </style>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <main class="container" id="main-content" tabindex="-1">
    ${overviewHeaderHtml}
    ${evidenceSummaryHtml}

    ${renderAssessmentNoScript()}

    ${priorityFixesHtml}
    ${mostCommonAxeHtml}
    ${topPagesHtml}
    ${sharedFixesHtml}

    <section id="issues" aria-labelledby="section-issues">
      <div class="section-heading">
        <h2 id="section-issues" tabindex="-1">All findings</h2>
        <a href="#section-issues" class="anchor-link" aria-label="Link to All findings section"><span aria-hidden="true">#</span></a>
      </div>
      <p class="section-intro">
        Native findings remain grouped by the engine that reported them in this phase. Use the
        priority fixes above to decide what to investigate first; the engine view is for locating
        representative evidence. Cross-engine remediation grouping is the next phase.
      </p>
${reflowSectionHtml}
${filterControlsHtml}
${engineAccordionHtml}
    </section>

    ${remediationBacklogHtml}
    ${beyondAaHtml}
    ${renderContrastPreferenceHtml(summary.contrastPreference, escapeHtml)}
    ${advisoriesHtml}

    <section id="changes" aria-labelledby="changes-heading">
      <div class="section-heading">
        <h2 id="changes-heading" tabindex="-1">Changes and progress</h2>
        <a href="#changes" class="anchor-link" aria-label="Link to Changes and progress section"><span aria-hidden="true">#</span></a>
      </div>
      <p class="section-intro">
        A newly detected finding is not necessarily a new problem, and a finding that was not
        observed is not necessarily fixed. Comparisons are only meaningful when the scan evidence,
        engine versions and fingerprints are comparable.
      </p>
      <div class="scope-summary">
        <p><strong>Pages reliably assessed:</strong> ${escapeHtml(reliablePagesLabel)}</p>
        <p><strong>Pages not reliably assessed:</strong> ${escapeHtml(notReliableLabel)}</p>
        <p><strong>Processed URLs:</strong> ${escapeHtml(String(scannedCount ?? "Unknown"))} of ${escapeHtml(String(acceptedCount ?? "Unknown"))} accepted</p>
        <p><strong>Skipped:</strong> ${escapeHtml(String(skippedTimeout))} due to timeout, ${escapeHtml(String(skippedPageCap))} due to the URL cap, ${escapeHtml(String(skippedAborted))} due to aborted requests</p>
      </div>
      ${changeTrackingHtml}
      ${historyComparisonHtml}
      ${trendSectionHtml}
    </section>

    ${findingVolumeHtml}

    <section id="human-assessment" aria-label="Human assessment">
      <div class="section-heading">
        <h2 id="human-assessment-heading" tabindex="-1">Human assessment</h2>
        <a href="#human-assessment" class="anchor-link" aria-label="Link to Human assessment section"><span aria-hidden="true">#</span></a>
      </div>
      <p class="section-intro">
        Automated coverage is not conformance coverage. Use the observed patterns below to choose
        where to test first, then record what you verified. An available procedure is not evidence
        that it was completed.
      </p>
      ${renderMissingAssessmentNotice()}
      ${manualPrioritiesHtml}
      ${assessmentCoverageSection}
      ${assessmentWorkspaceSection}
    </section>

    <section id="supporting-evidence" aria-labelledby="supporting-evidence-heading">
      <div class="section-heading">
        <h2 id="supporting-evidence-heading" tabindex="-1">Supporting technical evidence</h2>
        <a href="#supporting-evidence" class="anchor-link" aria-label="Link to Supporting technical evidence section"><span aria-hidden="true">#</span></a>
      </div>
      <p class="section-intro">
        Native engine results, correlation, ACT mappings, pattern inventory, assessment methodology
        and reproduction details are retained here. They are evidence, not conclusions.
      </p>
      ${earlExportHtml}
      ${technologyEvidenceHtml}
      ${screenReaderTranscriptHtml}
      ${userPreferenceEvidenceHtml}
      ${equalAccessReviewHtml}
    <section aria-labelledby="section-summary">
      <div class="section-heading">
        <h2 id="section-summary" tabindex="-1">Assessment summary</h2>
        <a href="#section-summary" class="anchor-link" aria-label="Link to Assessment summary section"><span aria-hidden="true">#</span></a>
      </div>
      <div class="dashboard">
        <div class="card card-issues-overview">
          <h3>Issues</h3>
          <ul class="issues-breakdown" aria-label="Issues breakdown by WCAG level, version, and category">
            <li>
              <strong>By Level:</strong>
              ${byLevelParts.join(', ')}
            </li>
            <li>
              <strong>By Version (A &amp; AA):</strong>
              ${byVersionParts.join(', ')}
            </li>
            <li>
              <strong>Engines used:</strong>
              ${escapeHtml(enginesDisplay)}
            </li>
            <li>
              <strong>By Finding Type:</strong>
              Known errors (${knownErrorCount}) &amp; Best practices (${bestPracticeCount})
            </li>
            <li>
              <strong>Manual testing needed:</strong>
              ${manualTestingCount} axe incomplete finding${manualTestingCount === 1 ? '' : 's'}${reviewItemCount > 0 ? `, <a href="#equal-access-review">${reviewItemCount} Equal Access item${reviewItemCount === 1 ? '' : 's'} to review</a>` : ''}
            </li>
            <li>
              <strong>Total: <span class="stat-inline">${totalIssues}</span></strong>
              across ${consolidatedFailures.length} unique rules &amp; ${engineCount} accessibility engine${engineCount !== 1 ? 's' : ''}
            </li>
          </ul>
        </div>
        <div class="card">
          <h3>By Severity</h3>
          <div class="bar-chart" role="list" aria-label="Issues by severity">
            ${severitiesList.map(s => {
    const count = severityStats[s] || 0;
    const max = Math.max(...Object.values(severityStats), 1);
    const percent = (count / max) * 100;
    return `
                <div class="bar-item" role="listitem">
                  <span class="bar-label severity-${s}">${s}</span>
                  <div class="bar-container" role="img" aria-label="${s}: ${count} issues, ${percent.toFixed(0)}% of maximum"><div class="bar-fill" style="width: ${percent}%; background-color: var(--${s.toLowerCase()})"></div></div>
                  <span aria-hidden="true">${count}</span>
                </div>
              `;
  }).join('')}
          </div>
        </div>
        <div class="card">
          <h3>By Role</h3>
          <div class="bar-chart" role="list" aria-label="Issues by role">
            ${rolesList.map(r => {
    const count = roleStats[r] || 0;
    const max = Math.max(...Object.values(roleStats), 1);
    const percent = (count / max) * 100;
    return `
                <div class="bar-item" role="listitem">
                  <span class="bar-label">${r}</span>
                  <div class="bar-container" role="img" aria-label="${r}: ${count} issues, ${percent.toFixed(0)}% of maximum"><div class="bar-fill" style="width: ${percent}%"></div></div>
                  <span aria-hidden="true">${count}</span>
                </div>
              `;
  }).join('')}
          </div>
        </div>
      </div>
    </section>
      ${correlationSection}
      ${actCoverageSection}
      ${patternInventoryHtml}
      ${priorityTableHtml}
      ${engineWarningsHtml}
      ${renderReplicationBlock(scanContext)}
      ${remediationHtml}
    </section>

    ${assessmentContextScript}

    <footer>
      <p>Generated by <a href="https://github.com/mgifford/open-scans" target="_blank" rel="noopener noreferrer">open-scans</a> — an open-source accessibility scanning tool.</p>
    </footer>
  </main>

  <script>
    // Open collapsed rule/accordion details when a deep link targets them.
    function openDetailsForHash(hash) {
      const id = String(hash || "").replace(/^#/, "");
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      let details = target.closest("details");
      while (details) {
        details.open = true;
        details = details.parentElement ? details.parentElement.closest("details") : null;
      }
      target.scrollIntoView({ block: "start" });
    }
    window.addEventListener("hashchange", () => openDetailsForHash(window.location.hash));
    if (window.location.hash) openDetailsForHash(window.location.hash);

    // ── Filters / tabs ──

    // Priority table click handler: open and scroll to the relevant engine accordion
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.count-btn');
      if (!btn) return;
      const engine = btn.dataset.engine;
      if (!engine) return;

      // Toggle active state on the button
      const wasActive = btn.classList.contains('active-filter');
      document.querySelectorAll('.count-btn.active-filter').forEach(b => b.classList.remove('active-filter'));

      if (!wasActive) {
        btn.classList.add('active-filter');
        const accordion = document.getElementById('accordion-' + engine);
        if (accordion) {
          accordion.setAttribute('open', '');
          accordion.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    // ── Show all / Show fewer pages toggle ──
    const showAllBtn = document.getElementById('show-all-pages-btn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        const expanded = showAllBtn.getAttribute('aria-expanded') === 'true';
        const extraRows = document.querySelectorAll('.priority-row-extra');
        if (expanded) {
          extraRows.forEach(row => { row.hidden = true; });
          showAllBtn.setAttribute('aria-expanded', 'false');
          showAllBtn.textContent = 'Show all ' + (extraRows.length + ${PRIORITY_TABLE_DEFAULT_ROWS}) + ' pages';
        } else {
          extraRows.forEach(row => { row.hidden = false; });
          showAllBtn.setAttribute('aria-expanded', 'true');
          showAllBtn.textContent = 'Show fewer pages';
        }
      });
    }

    // ── Priority table column sorting ──
    const priorityTable = document.querySelector('.priority-table');
    if (priorityTable) {
      const ptTbody = priorityTable.querySelector('tbody');
      const PT_DEFAULT_ROWS = ${PRIORITY_TABLE_DEFAULT_ROWS};
      let ptSortCol = 'axe';
      let ptSortDir = 'desc';

      function getPtSortValue(row, col) {
        if (col === 'page') return (row.dataset.sortPage || '').toLowerCase();
        const dsKey = 'sort' + col.charAt(0).toUpperCase() + col.slice(1);
        return parseInt(row.dataset[dsKey], 10) || 0;
      }

      function updatePtSortIcons() {
        priorityTable.querySelectorAll('.priority-sort-btn').forEach(function(btn) {
          const icon = btn.querySelector('.sort-icon');
          const col = btn.dataset.sortCol;
          if (col === ptSortCol) {
            icon.textContent = ptSortDir === 'asc' ? '↑' : '↓';
            btn.closest('th').setAttribute('aria-sort', ptSortDir === 'asc' ? 'ascending' : 'descending');
          } else {
            icon.textContent = '↕';
            btn.closest('th').setAttribute('aria-sort', 'none');
          }
        });
      }

      function sortPriorityTable() {
        const showAllBtn = document.getElementById('show-all-pages-btn');
        const isExpanded = showAllBtn && showAllBtn.getAttribute('aria-expanded') === 'true';
        const rows = Array.from(ptTbody.querySelectorAll('tr'));
        rows.sort(function(a, b) {
          const valA = getPtSortValue(a, ptSortCol);
          const valB = getPtSortValue(b, ptSortCol);
          const cmp = valA < valB ? -1 : valA > valB ? 1 : 0;
          return ptSortDir === 'asc' ? cmp : -cmp;
        });
        rows.forEach(function(row, i) {
          ptTbody.appendChild(row);
          if (i < PT_DEFAULT_ROWS) {
            row.classList.remove('priority-row-extra');
            row.hidden = false;
          } else {
            row.classList.add('priority-row-extra');
            row.hidden = !isExpanded;
          }
        });
      }

      priorityTable.querySelectorAll('.priority-sort-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
          const col = btn.dataset.sortCol;
          if (col === ptSortCol) {
            ptSortDir = ptSortDir === 'asc' ? 'desc' : 'asc';
          } else {
            ptSortCol = col;
            ptSortDir = col === 'page' ? 'asc' : 'desc';
          }
          updatePtSortIcons();
          sortPriorityTable();
        });
      });
    }

    // ── Rule card filtering ──
    const filterTypeEl = document.getElementById('filter-type');
    const filterLevelEl = document.getElementById('filter-level');
    const filterVersionEl = document.getElementById('filter-version');
    const filterEngineEl = document.getElementById('filter-engine');
    const filterDisabilityEl = document.getElementById('filter-disability');
    const clearRuleFiltersBtn = document.getElementById('clear-rule-filters');
    const filterRuleCountEl = document.getElementById('filter-rule-count');

    function applyRuleFilters() {
      const type = filterTypeEl.value;
      const level = filterLevelEl.value;
      const version = filterVersionEl.value;
      const engine = filterEngineEl.value;
      const disability = filterDisabilityEl.value;

      const allCards = document.querySelectorAll('.rule-card');
      let visibleCount = 0;

      allCards.forEach(card => {
        const cardEngine = card.dataset.engine || '';
        const cardLevel = card.dataset.wcagLevel || '';
        const cardVersion = card.dataset.wcagVersion || '';
        const isBestPractice = cardLevel === 'best-practice';
        let cardDisabilities = [];
        try { cardDisabilities = JSON.parse(card.dataset.disabilities || '[]'); } catch (e) {}

        let visible = true;

        // Engine filter
        if (engine !== 'all' && cardEngine !== engine) visible = false;

        // Type filter
        if (visible && type === 'wcag' && isBestPractice) visible = false;
        if (visible && type === 'best-practice' && !isBestPractice) visible = false;

        // Level filter (only meaningful for WCAG requirements, not best practices)
        if (visible && level !== 'all' && !isBestPractice) {
          if (level === 'A' && cardLevel !== 'A') visible = false;
          if (level === 'A+AA' && cardLevel !== 'A' && cardLevel !== 'AA') visible = false;
          // 'A+AA+AAA' includes A, AA, and AAA — any known WCAG level passes
        }

        // Version filter (only for WCAG requirements with a known version)
        if (visible && version !== 'all' && !isBestPractice && cardVersion !== '') {
          if (version === '2.0' && cardVersion !== '2.0') visible = false;
          else if (version === '2.1' && cardVersion !== '2.0' && cardVersion !== '2.1') visible = false;
          // '2.2' shows all
        }

        // Disability filter
        if (visible && disability !== 'all' && !cardDisabilities.includes(disability)) visible = false;

        card.style.display = visible ? '' : 'none';
        if (visible) visibleCount++;
      });

      // Hide accordion sections that have no visible rule cards
      document.querySelectorAll('.accordion-section').forEach(section => {
        const sectionCards = section.querySelectorAll('.rule-card');
        const hasVisible = Array.from(sectionCards).some(c => c.style.display !== 'none');
        section.style.display = hasVisible ? '' : 'none';
      });

      // Update live count text
      const total = allCards.length;
      const hasActiveFilters = type !== 'all' || level !== 'all' || version !== 'all' || engine !== 'all' || disability !== 'all';
      filterRuleCountEl.textContent = hasActiveFilters
        ? \`Showing \${visibleCount} of \${total} rules\`
        : '';
      clearRuleFiltersBtn.hidden = !hasActiveFilters;
    }

    [filterTypeEl, filterLevelEl, filterVersionEl, filterEngineEl, filterDisabilityEl].forEach(el => {
      el.addEventListener('change', applyRuleFilters);
    });

    clearRuleFiltersBtn.addEventListener('click', () => {
      filterTypeEl.value = 'all';
      filterLevelEl.value = 'all';
      filterVersionEl.value = 'all';
      filterEngineEl.value = 'all';
      filterDisabilityEl.value = 'all';
      applyRuleFilters();
    });

    // ── Copy failure details ──
    const SCAN_TITLE = ${jsonForScript(scanTitle || `Issue #${issueNumber}`)};
    const ENGINE_DISPLAY_LABELS = { axe: 'axe-core', alfa: 'ALFA', equalAccess: 'Equal Access', accesslint: 'AccessLint', sa11y: 'Sa11y' };

    function getEnvironment() {
      const ua = navigator.userAgent;
      const edgeMatch = ua.match(/Edg\\/([\\d.]+)/);
      const chromeMatch = ua.match(/Chrome\\/([\\d.]+)/);
      const firefoxMatch = ua.match(/Firefox\\/([\\d.]+)/);
      const safariMatch = ua.match(/Version\\/([\\d.]+).*Safari/);
      if (edgeMatch) return \`Microsoft Edge version \${edgeMatch[1]}\`;
      if (chromeMatch) return \`Chrome version \${chromeMatch[1]}\`;
      if (firefoxMatch) return \`Firefox version \${firefoxMatch[1]}\`;
      if (safariMatch) return \`Safari version \${safariMatch[1]}\`;
      return ua;
    }

    function buildFailureDetails(el) {
      const ruleId = el.dataset.copyRuleId || '';
      const ruleUrl = el.dataset.copyRuleUrl || '';
      const desc = el.dataset.copyDesc || '';
      const engine = el.dataset.copyEngine || '';
      let wcagScs = [];
      try { wcagScs = JSON.parse(el.dataset.copyWcagScs || '[]'); } catch (e) {}
      const wcagLevel = el.dataset.copyWcagLevel || '';
      const pageUrl = el.dataset.copyPageUrl || '';
      const html = el.dataset.copyHtml || '';
      const xpath = el.dataset.copyXpath || '';
      const message = el.dataset.copyMessage || '';
      const colorScheme = el.dataset.copyColorScheme || 'light';
      const viewport = el.dataset.copyViewport || 'desktop';
      const browser = el.dataset.copyBrowser || 'chromium';
      const severity = el.dataset.copySeverity || '';
      const fingerprint = el.dataset.copyFingerprint || '';
      const patternId = el.dataset.copyPatternId || '';
      const pagesCount = el.dataset.copyPagesCount || '';
      const occurrences = el.dataset.copyOccurrences || '';
      const disabilities = el.dataset.copyDisabilities || '';

      const engineLabel = ENGINE_DISPLAY_LABELS[engine] || engine;

      // Build WCAG citation string
      const wcagCitation = wcagScs.length > 0
        ? wcagScs.map(sc => \`SC \${sc}\`).join(', ') + (wcagLevel ? \` (Level \${wcagLevel})\` : '')
        : '';

      // Severity display (capitalise first letter)
      const severityDisplay = severity ? severity.charAt(0).toUpperCase() + severity.slice(1) : 'Unknown';

      // Frequency line
      const frequencyDisplay = (() => {
        const parts = [];
        if (occurrences) parts.push(\`\${occurrences} total occurrence(s) across scan\`);
        if (pagesCount) parts.push(\`\${pagesCount} page(s) affected\`);
        return parts.length > 0 ? parts.join('; ') : 'See scan report';
      })();

      // Issue title: component/rule — description — WCAG SC
      const wcagPrefix = wcagScs.length > 0 ? \` (\${wcagScs[0]})\` : '';
      const title = \`\${desc || ruleId}\${wcagPrefix}\`;

      // Impact line from disability categories
      const impactLine = disabilities
        ? \`\${disabilities} users may be affected.\`
        : 'See scan report for affected disability groups.';

      const metaParts = [
        \`## Accessibility Issue: \${title}\`,
        '',
      ];
      if (fingerprint) {
        const instanceId = \`A11Y-\${fingerprint.slice(0, 8)}\`;
        const patternValue = patternId || instanceId;
        const tick = String.fromCharCode(96);
        const bugIdValue = patternId
          ? tick + patternValue + tick + ' (pattern, instance ' + tick + instanceId + tick + ')'
          : tick + patternValue + tick;
        metaParts.push('**Pattern ID:** ' + bugIdValue);
      }
      metaParts.push(\`**URL:** \${pageUrl}\`);
      if (xpath) metaParts.push(\`**XPath:** \\\`\${xpath}\\\`\`);
      if (wcagCitation) metaParts.push(\`**WCAG SC:** \${wcagCitation}\`);
      metaParts.push(\`**Rule:** \${engineLabel} — \${ruleId}\${ruleUrl ? \` (\${ruleUrl})\` : ''}\`);
      metaParts.push(\`**Severity:** \${severityDisplay}\`);
      metaParts.push(\`**Frequency:** \${frequencyDisplay}\`);
      metaParts.push(\`**Screen type:** \${viewport} | **Colour mode:** \${colorScheme}\`);

      const metaBlock = metaParts.join('\\n') + '\\n';

      const htmlBlock = html ? [
        '',
        '### HTML Snippet',
        '',
        '\`\`\`html',
        html,
        '\`\`\`',
        '',
      ].join('\\n') : '';

      const descBlock = [
        '### Description',
        '',
        desc || ruleId,
        '',
      ].join('\\n');

      const actualBlock = [
        '### Actual Behaviour',
        '',
        message || \`\${desc} — see rule \${ruleId} for details.\`,
        '',
      ].join('\\n');

      const impactBlock = [
        '### Impact',
        '',
        impactLine,
        '',
      ].join('\\n');

      const envBlock = [
        '### Testing Environment',
        '',
        '| Item | Value |',
        '|------|-------|',
        \`| Browser | \${browser} |\`,
        \`| Browser environment | \${getEnvironment()} |\`,
        \`| Testing tool | \${engineLabel} |\`,
        '',
      ].join('\\n');

      const footerBlock = [
        '---',
        \`*Found by [open-scans](https://github.com/mgifford/open-scans) using \${engineLabel}.*\`,
        \`*Scan: \${SCAN_TITLE}*\`,
      ].join('\\n');

      return [
        metaBlock,
        htmlBlock,
        descBlock,
        actualBlock,
        impactBlock,
        envBlock,
        footerBlock,
      ].join('\\n');
    }

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-copy-failure');
      if (!btn) return;
      const exampleItem = btn.closest('.example-item');
      if (!exampleItem) return;

      const text = buildFailureDetails(exampleItem);
      const originalLabel = btn.getAttribute('aria-label');

      function showCopied() {
        btn.textContent = '✅ Copied!';
        btn.classList.add('copied');
        btn.setAttribute('aria-label', 'Copied to clipboard');
        setTimeout(() => {
          btn.innerHTML = '📋 Copy failure details';
          btn.classList.remove('copied');
          btn.setAttribute('aria-label', originalLabel);
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(() => {
          fallbackCopy(text);
          showCopied();
        });
      } else {
        fallbackCopy(text);
        showCopied();
      }
    });

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }

    // ── Remediation backlog filters ──
    const remediationFilters = document.getElementById('remediation-filters');
    if (remediationFilters) {
      const backlogCards = Array.from(document.querySelectorAll('.backlog-group'));
      const filterCount = document.getElementById('remediation-filter-count');
      const filterMap = [
        ['role', 'filter-responsibility'],
        ['priority', 'filter-priority'],
        ['level', 'filter-wcag-level'],
        ['shared', 'filter-shared'],
        ['page', 'filter-page']
      ];

      function applyBacklogFilters(persist) {
        const selected = filterMap.map(([key, id]) => [key, document.getElementById(id)?.value || '']);
        let visible = 0;
        for (const card of backlogCards) {
          const matchRole = !selected[0][1] || (card.dataset.roles || '').split('|').includes(selected[0][1]);
          const matchPriority = !selected[1][1] || card.dataset.priority === selected[1][1];
          const matchLevel = !selected[2][1] || (card.dataset.wcag || '').split('|').includes(selected[2][1]);
          const matchShared = !selected[3][1] || card.dataset.shared === selected[3][1];
          const matchPage = !selected[4][1] || (card.dataset.pages || '').split('|').includes(selected[4][1]);
          const match = matchRole && matchPriority && matchLevel && matchShared && matchPage;
          card.hidden = !match;
          if (match) visible += 1;
        }
        if (filterCount) filterCount.textContent = \`Showing \${visible} of \${backlogCards.length} remediation groups.\`;
        if (persist) {
          const params = new URLSearchParams();
          for (const [key, value] of selected) if (value) params.set(key, value);
          const query = params.toString();
          const next = \`\${window.location.pathname}\${query ? \`?\${query}\` : ""}\${window.location.hash}\`;
          try { window.history.replaceState(null, "", next); } catch { /* local file or restricted context */ }
        }
      }

      const initial = new URLSearchParams(window.location.search);
      for (const [key, id] of filterMap) {
        const value = initial.get(key);
        const control = document.getElementById(id);
        if (value && control) control.value = value;
      }
      remediationFilters.addEventListener('change', () => applyBacklogFilters(true));
      remediationFilters.addEventListener('reset', () => window.setTimeout(() => applyBacklogFilters(true), 0));
      applyBacklogFilters(false);
    }

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-target]');
      if (!btn) return;
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const text = target.value ?? target.textContent ?? "";
      const original = btn.textContent;
      const showCopied = () => {
        btn.textContent = '✅ Copied!';
        btn.setAttribute('aria-label', 'Copied to clipboard');
        window.setTimeout(() => {
          btn.textContent = original;
          btn.removeAttribute('aria-label');
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(() => { fallbackCopy(text); showCopied(); });
      } else {
        fallbackCopy(text);
        showCopied();
      }
    });

    const downloadAllIssues = document.getElementById('download-all-issues');
    if (downloadAllIssues) {
      downloadAllIssues.addEventListener('click', () => {
        const text = Array.from(document.querySelectorAll('.issue-export textarea'))
          .map((area) => area.value)
          .join('\\n\\n---\\n\\n');
        const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'open-scans-remediation-issues.md';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }

    // ── Open details elements when navigating to an anchor ──
    function openDetailsByHash(hash) {
      if (!hash) return;
      const id = hash.replace(/^#/, '');
      const target = document.getElementById(id);
      if (!target) return;
      // Open the target itself if it is a <details> element
      if (target.tagName === 'DETAILS') {
        target.setAttribute('open', '');
      }
      // Open every ancestor <details> element (e.g. accordion sections)
      let el = target.parentElement;
      while (el) {
        if (el.tagName === 'DETAILS') {
          el.setAttribute('open', '');
        }
        el = el.parentElement;
      }
      // Scroll into view after a brief layout tick
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }

    // Handle the hash present when the page first loads
    openDetailsByHash(window.location.hash);

    // Handle hash changes after page load (e.g. clicking an anchor link)
    window.addEventListener('hashchange', () => {
      openDetailsByHash(window.location.hash);
    });

    // Handle page restoration from back/forward cache (bfcache):
    // when the browser restores a cached page, the inline script does not
    // re-run, so we re-apply hash navigation here.
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) {
        openDetailsByHash(window.location.hash);
      }
    });
  </script>
  ${assessmentRuntimeScript}
</body>
</html>`;

  return stripReportHtmlWhitespace(reportHtml);

  function renderChangeTrackingSection(changeTracking, esc) {
    const { newCount, notObservedCount, newIssues = [], notObservedIssues = [] } = changeTracking;
    const parts = [];
    parts.push(`
    <section class="change-tracking-section" aria-labelledby="change-tracking-heading">
      <h2 id="change-tracking-heading">🔄 Changes Since Last Scan</h2>
      <div class="change-tracking-summary">`);

    if (newCount > 0) {
      parts.push(`
        <div class="change-badge change-badge-new" role="status" aria-label="${newCount} new unique issues detected">
          <span class="change-count">${newCount}</span>
          <span class="change-label">New unique issue${newCount !== 1 ? 's' : ''}</span>
        </div>`);
    }
    if (notObservedCount > 0) {
      parts.push(`
        <div class="change-badge change-badge-resolved" role="status" aria-label="${notObservedCount} previously-tracked issues not detected">
          <span class="change-count">${notObservedCount}</span>
          <span class="change-label">Not observed issue${notObservedCount !== 1 ? 's' : ''}</span>
        </div>`);
    }
    parts.push(`
      </div>`);

    if (newIssues.length > 0) {
      parts.push(`
      <details class="change-details">
        <summary>🆕 New Issues (${newIssues.length})</summary>
        <ul class="change-list" aria-label="New issues detected in this scan">`);
      for (const issue of newIssues) {
        const id = `A11Y-${issue.fingerprint.slice(0, 8)}`;
        const rule = issue.ruleKey ? ` <code>${esc(issue.ruleKey)}</code>` : '';
        const eng = issue.engine ? ` (${esc(issue.engine)})` : '';
        const url = issue.url ? `<a href="${esc(issue.url)}" target="_blank" rel="noopener">${esc(issue.url)}</a>` : 'unknown URL';
        parts.push(`
          <li><strong><code>${esc(id)}</code></strong>${rule}${eng} — ${url}</li>`);
      }
      parts.push(`
        </ul>
      </details>`);
    }

    if (notObservedIssues.length > 0) {
      parts.push(`
      <details class="change-details">
        <summary>✅ Not Observed in This Scan (${notObservedIssues.length})</summary>
        <p class="change-details-note">These issues were previously tracked but were not detected in this scan. Absence is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue.</p>
        <ul class="change-list" aria-label="Previously tracked issues not detected in this scan">`);
      for (const issue of notObservedIssues) {
        const id = `A11Y-${issue.fingerprint.slice(0, 8)}`;
        const rule = issue.ruleKey ? ` <code>${esc(issue.ruleKey)}</code>` : '';
        const eng = issue.engine ? ` (${esc(issue.engine)})` : '';
        const url = issue.url ? `<a href="${esc(issue.url)}" target="_blank" rel="noopener">${esc(issue.url)}</a>` : 'unknown URL';
        const seen = issue.lastSeenAt ? ` — last seen ${esc(issue.lastSeenAt.slice(0, 10))}` : '';
        parts.push(`
          <li><strong><code>${esc(id)}</code></strong>${rule}${eng} — ${url}${seen}</li>`);
      }
      parts.push(`
        </ul>
      </details>`);
    }

    parts.push(`
    </section>`);
    return parts.join("");
  }

  function renderTrendSection(trend, esc) {
    if (trend.error === "No scan history available") return "";

    // Build chronological data points from baseline + diffs
    const points = [];
    if (trend.baselineTotals) {
      points.push({ scannedAt: trend.baselineTotals.scannedAt, combined: trend.baselineTotals.combined, isBaseline: true });
    }
    for (const d of trend.diffs || []) {
      points.push({ scannedAt: d.to.scannedAt, combined: d.to.totals.combined, trend: d.trend });
    }

    // SVG bar chart
    const W = 480, H = 100, padL = 30, padR = 10, padT = 14, padB = 28;
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const maxVal = Math.max(...points.map(p => p.combined), 1);
    const barW = Math.max(8, Math.floor((chartW / points.length) * 0.6));
    const barSpacing = chartW / points.length;
    const bars = points.map((p, i) => {
      const barH = Math.max(1, Math.round((p.combined / maxVal) * chartH));
      const x = padL + i * barSpacing + (barSpacing - barW) / 2;
      const y = padT + chartH - barH;
      const cls = p.isBaseline ? "baseline" : (p.trend || "stable");
      const dateStr = p.scannedAt ? new Date(p.scannedAt).toLocaleDateString("en-CA") : "";
      return `<g role="listitem" aria-label="${dateStr}: ${p.combined} violation${p.combined !== 1 ? "s" : ""}">
        <rect class="trend-bar-rect--${esc(cls)}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${barH}" rx="2"/>
        <text class="trend-bar-value" x="${(x + barW / 2).toFixed(1)}" y="${(y - 2).toFixed(1)}" text-anchor="middle">${p.combined}</text>
        <text class="trend-bar-label" x="${(x + barW / 2).toFixed(1)}" y="${(padT + chartH + 14).toFixed(1)}" text-anchor="middle">${dateStr.slice(5)}</text>
      </g>`;
    }).join("");
    const svgChart = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="list" aria-label="Violations per scan"
         style="overflow: visible;" focusable="false">
      ${bars}
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + chartH}" stroke="var(--border)" stroke-width="1"/>
      <line x1="${padL}" y1="${padT + chartH}" x2="${W - padR}" y2="${padT + chartH}" stroke="var(--border)" stroke-width="1"/>
    </svg>`;

    // Delta badge from latest diff
    let deltaBadgeHtml = "";
    if (trend.latestDiff) {
      const ch = trend.latestDiff.change;
      const cls = ch < 0 ? "improving" : ch > 0 ? "worsening" : "stable";
      const icon = ch < 0 ? "▼" : ch > 0 ? "▲" : "=";
      const label = ch === 0 ? "No change" : `${icon} ${Math.abs(ch)} violation${Math.abs(ch) !== 1 ? "s" : ""} ${ch < 0 ? "fewer" : "more"} than last scan`;
      deltaBadgeHtml = `<span class="trend-delta trend-delta--${esc(cls)}" role="status" aria-live="polite">${esc(label)}</span>`;
    }

    // Scan history table
    const historyRows = points.map((p, i) => {
      const date = p.scannedAt ? new Date(p.scannedAt).toLocaleDateString("en-CA") : "Unknown";
      if (i === 0) {
        return `<tr><td>${esc(date)} <em>(baseline)</em></td><td>${p.combined}</td><td>—</td></tr>`;
      }
      const d = (trend.diffs || [])[i - 1];
      const change = d ? d.change : 0;
      const chStr = change === 0 ? "±0" : change > 0 ? `+${change}` : `${change}`;
      const chCls = change < 0 ? "trend-change--negative" : change > 0 ? "trend-change--positive" : "";
      return `<tr><td>${esc(date)}</td><td>${p.combined}</td><td class="${chCls}">${esc(chStr)}</td></tr>`;
    }).join("");

    // Systemic patterns
    let systematicHtml = "";
    if (trend.latestSystemicPatterns && trend.latestSystemicPatterns.length > 0) {
      const items = trend.latestSystemicPatterns.slice(0, 8).map(pat => {
        const display = pat.ruleId.replace(/^axe:/, "[axe] ").replace(/.*\/rules\//, "");
        return `<li><span class="systemic-rule-id">${esc(display)}</span><span class="systemic-count">${pat.pageCount} page${pat.pageCount !== 1 ? "s" : ""}</span></li>`;
      }).join("");
      systematicHtml = `
      <div class="systemic-patterns">
        <h3>🔵 Systemic Patterns</h3>
        <ul aria-label="Rules failing across many pages">${items}</ul>
      </div>`;
    }

    const scansLabel = `${trend.scansAnalysed ?? points.length} scan${(trend.scansAnalysed ?? points.length) !== 1 ? "s" : ""} analysed`;
    const trendLabel = trend.overallTrend === "improving"
      ? `${trend.improvingCount} improved, ${trend.worseningCount} worsened`
      : trend.overallTrend === "worsening"
        ? `${trend.worseningCount} worsened, ${trend.improvingCount} improved`
        : "stable overall";

    return `
    <section class="trend-section" aria-labelledby="trend-heading">
      <h2 id="trend-heading">📊 Scan Trend History</h2>
      <div class="trend-overview">
        ${deltaBadgeHtml}
        <span class="trend-meta">${esc(scansLabel)} · ${esc(trendLabel)}</span>
      </div>
      <div class="trend-chart-wrap" role="img" aria-label="Bar chart of combined violations across scans">
        ${svgChart}
      </div>
      <details class="trend-history-details">
        <summary>Scan history (${points.length} scans)</summary>
        <table class="trend-history-table">
          <thead><tr><th scope="col">Date</th><th scope="col">Combined violations</th><th scope="col">Change</th></tr></thead>
          <tbody>${historyRows}</tbody>
        </table>
      </details>
      ${systematicHtml}
    </section>`;
  }

  function renderRemediationSection(remediation, esc) {
    const { suggestions, disclaimer, model } = remediation;
    const parts = [];
    parts.push(`
    <section class="remediation-section" aria-labelledby="remediation-heading">
      <h2 id="remediation-heading">🤖 AI-Powered Remediation Suggestions</h2>
      <div class="remediation-disclaimer" role="note" aria-label="AI disclaimer">
        <p>${esc(disclaimer)}</p>
      </div>`);

    if (suggestions.length === 0) {
      parts.push(`
      <p>No suggestions could be generated. The GitHub Models API may be unavailable or no violations were detected.</p>
    </section>`);
      return parts.join("");
    }

    parts.push(`
      <p>Generated by <strong>${esc(model)}</strong> for the top ${suggestions.length} most common violation type${suggestions.length !== 1 ? "s" : ""}.</p>
      <ol class="remediation-list">`);

    for (const item of suggestions) {
      const title = esc(item.ruleTitle || item.rule);
      const engine = esc(item.engine.toUpperCase());
      const rule = item.ruleUrl
        ? `<a href="${esc(item.ruleUrl)}" target="_blank" rel="noopener noreferrer">${esc(item.rule)}</a>`
        : esc(item.rule);
      const wcagText = item.wcag?.scs?.length > 0
        ? `<span class="badge badge-wcag">WCAG ${esc(item.wcag.scs.join(", "))}${item.wcag.level ? ` Level ${esc(item.wcag.level)}` : ""}</span>`
        : "";
      const occurrences = `${item.totalOccurrences} occurrence${item.totalOccurrences !== 1 ? "s" : ""} across ${item.pageCount} page${item.pageCount !== 1 ? "s" : ""}`;

      parts.push(`
        <li class="remediation-item">
          <h3>${title} <span class="engine-tag">${engine}: ${rule}</span></h3>
          ${wcagText}
          <p class="occurrence-count">${esc(occurrences)}</p>`);

      if (!item.suggestion) {
        parts.push(`
          <p class="suggestion-unavailable"><em>Suggestion unavailable — API call failed for this rule.</em></p>
        </li>`);
        continue;
      }

      const { beforeCode, afterCode, explanation, wcagReference } = item.suggestion;

      if (beforeCode) {
        parts.push(`
          <div class="code-block">
            <p class="code-label">Before (failing):</p>
            <pre><code>${esc(beforeCode)}</code></pre>
          </div>`);
      }
      if (afterCode) {
        parts.push(`
          <div class="code-block code-block--fixed">
            <p class="code-label">After (fixed):</p>
            <pre><code>${esc(afterCode)}</code></pre>
          </div>`);
      }
      if (explanation) {
        parts.push(`
          <p class="remediation-explanation">💡 <strong>Why this matters:</strong> ${esc(explanation)}</p>`);
      }
      if (wcagReference) {
        parts.push(`
          <p class="wcag-reference">📖 <strong>WCAG Reference:</strong> ${esc(wcagReference)}</p>`);
      }
      parts.push(`
        </li>`);
    }

    parts.push(`
      </ol>
    </section>`);
    return parts.join("");
  }
}
