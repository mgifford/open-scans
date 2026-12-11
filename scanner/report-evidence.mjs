/**
 * Shared, accessible evidence components for generated reports and the public
 * methodology page. Everything is static HTML with no charting dependency.
 *
 * The visual examples always use hypothetical data, never actual engine
 * observations. Status is conveyed with text and pattern, not colour alone.
 *
 * @module report-evidence
 */
import {
  HYPOTHETICAL_FINDING_VOLUME,
  HYPOTHETICAL_LONGITUDINAL,
  ILLUSTRATIVE_COST_DEFAULTS,
  estimateInvestigationCost,
  formatEvidenceCount,
  withDerivedTotals
} from "./evidence-model.mjs";

export const OPEN_SCANS_METHODOLOGY_URL = "https://mgifford.github.io/open-scans/methodology.html";

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function number(value) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 1000) / 1000);
}

function countValue(value, { notAssessed = false } = {}) {
  return esc(formatEvidenceCount(value, { notAssessed }));
}

export const REPORT_EVIDENCE_CSS = `
.evidence-summary { margin: 1.25rem 0; padding: 1rem; border: 1px solid var(--border); border-radius: 6px; background: var(--surface); }
.evidence-summary h2 { font-size: 1.05rem; margin: 0 0 0.5rem; }
.evidence-summary p { margin: 0.5rem 0; }
.evidence-summary .evidence-counts { grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); }
.evidence-summary .evidence-counts dt { font-size: 0.78rem; }
.evidence-summary .evidence-counts dd { font-size: 1.15rem; }
.evidence-note { border-left: 4px solid var(--primary); padding-left: 0.75rem; }
.finding-volume { margin: 2rem 0; }
.finding-volume .volume-factors { columns: 2; column-gap: 2rem; }
.finding-volume .volume-factors li { break-inside: avoid; margin-bottom: 0.45rem; }
.volume-chart { max-width: 100%; height: auto; }
.volume-chart text { fill: currentColor; }
.volume-chart .chart-axis { stroke: currentColor; stroke-width: 1; }
.volume-chart .chart-grid { stroke: currentColor; stroke-width: 0.5; stroke-dasharray: 3 4; opacity: 0.55; }
.volume-chart .bar-correct { fill: var(--primary); }
.volume-chart .bar-false-positive { fill: url(#fpDiagonal); }
.volume-chart .bar-label { font-size: 12px; font-weight: 600; }
.volume-chart .bar-value { font-size: 11px; }
.volume-chart .axis-label { font-size: 11px; }
.volume-figure { margin: 1.5rem 0; }
.volume-figure figcaption { margin-top: 0.5rem; color: var(--muted); }
.volume-legend { display: flex; flex-wrap: wrap; gap: 1rem; margin: 0.5rem 0 1rem; padding: 0; list-style: none; }
.volume-legend li { display: inline-flex; align-items: center; gap: 0.4rem; }
.volume-swatch { width: 1.5rem; height: 1rem; border: 1px solid currentColor; display: inline-block; }
.volume-swatch-correct { background: var(--primary); }
.volume-swatch-fp { background: repeating-linear-gradient(45deg, currentColor 0 2px, transparent 2px 6px); }
.illustrative-tag { display: inline-block; border: 1px solid var(--border); border-radius: 999px; padding: 0.05rem 0.55rem; font-size: 0.8rem; font-weight: 600; }
.cost-calculator { margin: 2rem 0; padding: 1rem; border: 1px solid var(--border); border-radius: 6px; }
.cost-calculator fieldset { border: 0; padding: 0; margin: 0; }
.cost-calculator legend { font-weight: 700; font-size: 1.1rem; }
.cost-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); gap: 1rem; margin: 1rem 0; }
.cost-field label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
.cost-field input { width: 100%; min-height: 44px; padding: 0.4rem; border: 1px solid var(--border); border-radius: 4px; background: var(--container-bg); color: var(--text); }
.cost-field .hint { display: block; color: var(--muted); font-size: 0.85rem; }
.cost-result { margin-top: 1rem; padding: 0.75rem; border: 1px solid var(--border); border-radius: 4px; }
.cost-result dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 0.75rem; }
.cost-result dt { font-size: 0.8rem; color: var(--muted); }
.cost-result dd { margin: 0; font-weight: 700; font-size: 1.15rem; }
@media (max-width: 40rem) { .finding-volume .volume-factors { columns: 1; } }
@media (prefers-reduced-motion: reduce) { .cost-calculator *, .volume-figure * { scroll-behavior: auto !important; transition: none !important; animation: none !important; } }
@media (forced-colors: active) {
  .evidence-summary, .cost-calculator, .volume-swatch { border-color: CanvasText; }
  .volume-chart .bar-correct { fill: CanvasText; }
  .volume-chart .bar-false-positive { fill: url(#fpDiagonalForced); }
  .volume-chart .chart-axis, .volume-chart .chart-grid { stroke: CanvasText; }
}
`;

export function renderEvidenceSummaryHtml(evidence, { methodologyUrl = OPEN_SCANS_METHODOLOGY_URL } = {}) {
  if (!evidence) return "";
  const counts = evidence.counts ?? {};
  const notAssessed = evidence.notIndependentlyAssessed === true;

  const rows = [
    ["Engine observations", counts.engineObservations],
    ["Unique reported occurrences", counts.uniqueReportedOccurrences],
    ["Unique remediation opportunities", counts.uniqueRemediationOpportunities],
    ["Reported potential failures", counts.reportedViolations],
    ["Advisories", counts.advisories],
    ["Findings needing review", counts.needsReview],
    ["Unresolved observations", counts.unresolvedObservations]
  ];

  return `<section class="evidence-summary" id="evidence-summary" aria-labelledby="evidence-summary-heading">
    <h2 id="evidence-summary-heading">What these findings are</h2>
    <p>Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.
    More reported findings do not necessarily indicate better testing. Some findings require human review,
    and some may be advisories or incorrect results.
    <a href="${esc(methodologyUrl)}">Read the methodology and its limitations</a>.</p>
    <dl class="scan-summary evidence-counts">
      ${rows.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${countValue(value)}</dd></div>`).join("\n      ")}
      <div><dt>Independently confirmed failures</dt><dd>${countValue(counts.confirmedFailures, { notAssessed })}</dd></div>
      <div><dt>Confirmed false positives</dt><dd>${countValue(counts.confirmedFalsePositives, { notAssessed })}</dd></div>
    </dl>
    ${notAssessed ? `<p class="evidence-note" role="note"><strong>Not independently assessed.</strong>
      The number of confirmed false positives and false negatives is therefore unknown. A zero would not mean every finding was validated.</p>` : ""}
    <p class="data-note">Unique reported occurrences are engine-level observations after proven within-engine repeats; cross-engine remediation opportunities are grouped separately. ${esc(evidence.reviewProvenance || "")}</p>
  </section>`;
}

const VOLUME_FACTORS = Object.freeze([
  "Different rule coverage.",
  "Different intended audiences.",
  "Different engine configurations.",
  "Different reporting thresholds.",
  "Conservative reporting policies.",
  "Best-practice rules.",
  "Different interpretations of applicability.",
  "Duplicate findings.",
  "Genuine detection improvements.",
  "Incorrect findings.",
  "Execution differences.",
  "Browser and environment differences."
]);

export function renderFindingVolumeHtml({ detailed = false, methodologyUrl = OPEN_SCANS_METHODOLOGY_URL } = {}) {
  return `<section id="finding-volume" class="finding-volume" aria-labelledby="finding-volume-heading">
    <h2 id="finding-volume-heading">Reporting more errors does not mean an accessibility engine is better.</h2>
    <p>Finding volume is not a quality score. Engines differ in scope, rule implementation,
    configuration and reporting policy. A difference in the number of findings is not, by itself,
    evidence that one engine provides better accessibility evidence.</p>
    ${detailed ? `<p>Differences in finding volume can result from:</p>
    <ul class="volume-factors">${VOLUME_FACTORS.map((factor) => `<li>${esc(factor)}</li>`).join("")}</ul>
    <p>Do not infer the cause of a difference from finding counts alone. Open Scans investigates
    differences with reproducible targets, reviewed reference expectations, ACT mapping provenance
    and execution evidence, not with a ranking.</p>` : `<p><a href="${esc(methodologyUrl)}">Read why finding volume is not a quality ranking</a>.</p>`}
  </section>`;
}

export function renderFindingVolumeMarkdown({ detailed = false, methodologyUrl = OPEN_SCANS_METHODOLOGY_URL } = {}) {
  const lines = [
    "## Reporting more errors does not mean an accessibility engine is better.",
    "",
    "Finding volume is not a quality score. Engines differ in scope, rule implementation, configuration",
    "and reporting policy. A difference in the number of findings is not, by itself, evidence that one",
    "engine provides better accessibility evidence.",
    ""
  ];
  if (detailed) {
    lines.push("Differences in finding volume can result from:");
    lines.push("");
    for (const factor of VOLUME_FACTORS) lines.push(`- ${factor}`);
    lines.push("");
    lines.push("Do not infer the cause of a difference from finding counts alone.");
    lines.push("");
  }
  lines.push(`[Read the methodology](${methodologyUrl}).`);
  lines.push("");
  return lines.join("\n");
}

export function renderEvidenceSummaryMarkdown(evidence, { methodologyUrl = OPEN_SCANS_METHODOLOGY_URL } = {}) {
  if (!evidence) return "";
  const counts = evidence.counts ?? {};
  const notAssessed = evidence.notIndependentlyAssessed === true;
  const lines = [
    "## What these findings are",
    "",
    "Automated findings are potential accessibility issues, not a complete assessment of WCAG conformance.",
    "More reported findings do not necessarily indicate better testing. Some findings require human review,",
    "and some may be advisories or incorrect results.",
    ""
  ];
  lines.push(`- Engine observations: ${formatEvidenceCount(counts.engineObservations)}`);
  lines.push(`- Unique reported occurrences: ${formatEvidenceCount(counts.uniqueReportedOccurrences)}`);
  lines.push(`- Unique remediation opportunities: ${formatEvidenceCount(counts.uniqueRemediationOpportunities)}`);
  lines.push(`- Reported potential failures: ${formatEvidenceCount(counts.reportedViolations)}`);
  lines.push(`- Advisories: ${formatEvidenceCount(counts.advisories)}`);
  lines.push(`- Findings needing review: ${formatEvidenceCount(counts.needsReview)}`);
  lines.push(`- Unresolved observations: ${formatEvidenceCount(counts.unresolvedObservations)}`);
  lines.push(`- Independently confirmed failures: ${formatEvidenceCount(counts.confirmedFailures, { notAssessed })}`);
  lines.push(`- Confirmed false positives: ${formatEvidenceCount(counts.confirmedFalsePositives, { notAssessed })}`);
  lines.push("");
  lines.push("Unique reported occurrences are engine-level observations after proven within-engine repeats; cross-engine remediation opportunities are grouped separately.");
  if (notAssessed) {
    lines.push("");
    lines.push("**Not independently assessed.** The number of confirmed false positives and false negatives is therefore unknown. A zero would not mean every finding was validated.");
  }
  lines.push("");
  lines.push(`[Read the methodology](${methodologyUrl}).`);
  lines.push("");
  return lines.join("\n");
}

function svgPatterns(prefix) {
  return `<defs>
    <pattern id="${prefix}Diagonal" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="8" height="8" fill="transparent"></rect>
      <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="3"></line>
    </pattern>
    <pattern id="${prefix}DiagonalForced" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="CanvasText" stroke-width="3"></line>
    </pattern>
  </defs>`;
}

export function renderFindingVolumeChart(rows = HYPOTHETICAL_FINDING_VOLUME, { idPrefix = "volume" } = {}) {
  const data = rows.map((row) => ({
    ...row,
    totalFindings: row.totalFindings ?? (row.correctFindings + row.falsePositives)
  }));
  const width = 720;
  const rowHeight = 58;
  const top = 34;
  const left = 150;
  const chartWidth = 500;
  const max = Math.max(...data.map((row) => row.totalFindings), 1);
  const scale = chartWidth / max;

  const rowsSvg = data.map((row, index) => {
    const y = top + index * rowHeight;
    const correctWidth = row.correctFindings * scale;
    const falseWidth = row.falsePositives * scale;
    const totalWidth = correctWidth + falseWidth;
    return `<g class="volume-row">
      <text class="bar-label" x="0" y="${y + 20}">${esc(row.engine)}</text>
      <rect class="bar-correct" x="${left}" y="${y}" width="${correctWidth}" height="30" rx="2"></rect>
      <rect class="bar-false-positive" x="${left + correctWidth}" y="${y}" width="${falseWidth}" height="30" rx="2"></rect>
      <text class="bar-value" x="${left + totalWidth + 8}" y="${y + 20}">${row.totalFindings} total</text>
      <text class="bar-value" x="${left + 4}" y="${y + 20}">${row.correctFindings} correct</text>
      ${row.falsePositives > 0 ? `<text class="bar-value" x="${left + correctWidth + 4}" y="${y + 20}">${row.falsePositives} false</text>` : ""}
    </g>`;
  }).join("\n");

  return `<figure class="volume-figure" aria-labelledby="finding-volume-chart-title" aria-describedby="finding-volume-chart-desc">
    <span class="illustrative-tag">Illustrative hypothetical data</span>
    <h3 id="finding-volume-chart-title">Finding volume can rise while correct detection stays the same</h3>
    <p id="finding-volume-chart-desc">Stacked bars show correct findings and false positives. The data is hypothetical and
    is not an engine comparison. Engine A and Engine B identify the same number of correct findings, but Engine A
    reports more false positives. Engine C reports no false positives in this example but identifies fewer correct findings.
    This is not enough to rank the engines.</p>
    <ul class="volume-legend" aria-label="Chart legend">
      <li><span class="volume-swatch volume-swatch-correct" aria-hidden="true"></span> Correct findings</li>
      <li><span class="volume-swatch volume-swatch-fp" aria-hidden="true"></span> False positives</li>
    </ul>
    <svg class="volume-chart" viewBox="0 0 ${width} ${top + data.length * rowHeight + 20}" width="${width}" height="${top + data.length * rowHeight + 20}" role="img" aria-labelledby="finding-volume-chart-title finding-volume-chart-desc" focusable="false">
      ${svgPatterns(idPrefix)}
      <line class="chart-axis" x1="${left}" y1="${top - 10}" x2="${left}" y2="${top + data.length * rowHeight}"></line>
      ${rowsSvg}
    </svg>
    <div class="table-scroll"><table aria-labelledby="finding-volume-chart-title">
      <caption>Equivalent data table for the hypothetical finding-volume chart.</caption>
      <thead><tr><th scope="col">Engine</th><th scope="col">Correct findings</th><th scope="col">False positives</th><th scope="col">Total findings</th></tr></thead>
      <tbody>${data.map((row) => `<tr><th scope="row">${esc(row.engine)}</th><td>${row.correctFindings}</td><td>${row.falsePositives}</td><td>${row.totalFindings}</td></tr>`).join("")}</tbody>
    </table></div>
    <figcaption>Hypothetical example only. It does not contain observations from any supported engine.</figcaption>
  </figure>`;
}

export function renderLongitudinalChart(rows = HYPOTHETICAL_LONGITUDINAL, { idPrefix = "longitudinal" } = {}) {
  const data = withDerivedTotals(rows);
  const width = 760;
  const height = 330;
  const left = 52;
  const bottom = 54;
  const top = 34;
  const chartWidth = width - left - 28;
  const chartHeight = height - top - bottom;
  const max = Math.max(...data.flatMap((row) => [row.correctFindings, row.falsePositives, row.totalFindings]), 1);
  const groupWidth = chartWidth / data.length;
  const barWidth = Math.min(22, groupWidth / 3.4);
  const scale = chartHeight / max;

  const bars = data.map((row, index) => {
    const centre = left + groupWidth * index + groupWidth / 2;
    const correctHeight = row.correctFindings * scale;
    const falseHeight = row.falsePositives * scale;
    const totalY = top + chartHeight - row.totalFindings * scale;
    return `<g>
      <rect class="bar-correct" x="${centre - barWidth - 2}" y="${top + chartHeight - correctHeight}" width="${barWidth}" height="${correctHeight}" rx="2"></rect>
      <rect class="bar-false-positive" x="${centre + 2}" y="${top + chartHeight - falseHeight}" width="${barWidth}" height="${falseHeight}" rx="2"></rect>
      <text class="bar-value" x="${centre - barWidth - 2}" y="${top + chartHeight - correctHeight - 4}">${row.correctFindings}</text>
      <text class="bar-value" x="${centre + 2}" y="${top + chartHeight - falseHeight - 4}">${row.falsePositives}</text>
      <line class="chart-grid" x1="${centre - 28}" y1="${totalY}" x2="${centre + 28}" y2="${totalY}"></line>
      <text class="axis-label" x="${centre}" y="${height - 22}" text-anchor="middle">${esc(row.version)}</text>
      <text class="axis-label" x="${centre}" y="${height - 8}" text-anchor="middle">${row.totalFindings} total</text>
    </g>`;
  }).join("\n");

  return `<figure class="volume-figure" aria-labelledby="longitudinal-chart-title" aria-describedby="longitudinal-chart-desc">
    <span class="illustrative-tag">Illustrative hypothetical data</span>
    <h3 id="longitudinal-chart-title">Fewer findings can represent better results</h3>
    <p id="longitudinal-chart-desc">Grouped bars show correct findings increasing from 60 to 70 and false positives
    decreasing from 40 to 3 across five hypothetical versions. Total findings therefore fall from 100 to 73.
    The reduced volume represents improved results in this hypothetical example, not a measured engine history.</p>
    <ul class="volume-legend" aria-label="Chart legend">
      <li><span class="volume-swatch volume-swatch-correct" aria-hidden="true"></span> Correct findings</li>
      <li><span class="volume-swatch volume-swatch-fp" aria-hidden="true"></span> False positives</li>
    </ul>
    <svg class="volume-chart" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="longitudinal-chart-title longitudinal-chart-desc" focusable="false">
      ${svgPatterns(idPrefix)}
      <line class="chart-axis" x1="${left}" y1="${top}" x2="${left}" y2="${top + chartHeight}"></line>
      <line class="chart-axis" x1="${left}" y1="${top + chartHeight}" x2="${width - 28}" y2="${top + chartHeight}"></line>
      ${bars}
    </svg>
    <div class="table-scroll"><table aria-labelledby="longitudinal-chart-title">
      <caption>Equivalent data table for the hypothetical longitudinal chart.</caption>
      <thead><tr><th scope="col">Version</th><th scope="col">Correct findings</th><th scope="col">False positives</th><th scope="col">Total findings</th></tr></thead>
      <tbody>${data.map((row) => `<tr><th scope="row">${esc(row.version)}</th><td>${row.correctFindings}</td><td>${row.falsePositives}</td><td>${row.totalFindings}</td></tr>`).join("")}</tbody>
    </table></div>
    <figcaption>Hypothetical example only. Totals are derived from correct findings plus false positives.</figcaption>
  </figure>`;
}

export function renderInvestigationCostResult(result) {
  return `<dl>
    <div><dt>Estimated incorrect findings</dt><dd data-cost="estimatedFalsePositives">${esc(number(result.estimatedFalsePositives))}</dd></div>
    <div><dt>Investigation hours</dt><dd data-cost="investigationHours">${esc(number(result.investigationHours))}</dd></div>
    <div><dt>Eight-hour working days</dt><dd data-cost="workingDays">${esc(number(result.workingDays))}</dd></div>
    <div><dt>Investigation cost (illustrative currency units)</dt><dd data-cost="investigationCost">${esc(number(result.investigationCost))}</dd></div>
  </dl>`;
}

export function renderInvestigationCostCalculator({ defaults = ILLUSTRATIVE_COST_DEFAULTS } = {}) {
  const result = estimateInvestigationCost(defaults);
  return `<section id="cost-calculator" class="cost-calculator" aria-labelledby="cost-calculator-heading">
    <h2 id="cost-calculator-heading">What could investigating incorrect findings cost?</h2>
    <p>This calculator is an educational estimate. The defaults are illustrative assumptions, not a measured
    false-positive proportion or a measured financial loss. It excludes unnecessary remediation, code review,
    regression testing and accessibility regressions caused by that remediation.</p>
    <form id="cost-calculator-form" novalidate>
      <fieldset>
        <legend>Illustrative assumptions</legend>
        <div class="cost-grid">
          <div class="cost-field">
            <label for="cost-findings">Reported findings</label>
            <input id="cost-findings" name="findings" type="number" min="0" step="1" inputmode="numeric" value="${defaults.findings}" aria-describedby="cost-findings-hint">
            <span class="hint" id="cost-findings-hint">Total automated findings reported.</span>
          </div>
          <div class="cost-field">
            <label for="cost-rate">Assumed false-positive proportion</label>
            <input id="cost-rate" name="falsePositiveRate" type="number" min="0" max="1" step="0.01" inputmode="decimal" value="${defaults.falsePositiveRate}" aria-describedby="cost-rate-hint">
            <span class="hint" id="cost-rate-hint">A fraction from 0 to 1. 0.15 means 15%.</span>
          </div>
          <div class="cost-field">
            <label for="cost-minutes">Average investigation time per incorrect finding (minutes)</label>
            <input id="cost-minutes" name="minutesPerFinding" type="number" min="0" step="1" inputmode="numeric" value="${defaults.minutesPerFinding}" aria-describedby="cost-minutes-hint">
            <span class="hint" id="cost-minutes-hint">Time to reproduce, understand and dismiss one incorrect finding.</span>
          </div>
          <div class="cost-field">
            <label for="cost-hourly">Hourly investigation cost (currency units)</label>
            <input id="cost-hourly" name="hourlyCost" type="number" min="0" step="1" inputmode="numeric" value="${defaults.hourlyCost}" aria-describedby="cost-hourly-hint">
            <span class="hint" id="cost-hourly-hint">Currency-neutral units; no exchange rate is applied.</span>
          </div>
        </div>
      </fieldset>
      <div class="cost-result" id="cost-result" role="status" aria-live="polite" aria-atomic="true">
        <p><strong>Estimated result using the illustrative defaults</strong></p>
        ${renderInvestigationCostResult(result)}
      </div>
      <p id="cost-error" class="error-message" role="alert" hidden></p>
      <noscript><p>The static result above uses 500 findings, a 15% assumed false-positive proportion,
      20 minutes per investigation and 100 currency units per hour. JavaScript is not required to read this
      explanation. The figures are hypothetical and exclude remediation, review and regression costs.</p></noscript>
    </form>
    <p><a href="#false-positive-cost">Read why false positives matter</a>.</p>
  </section>`;
}

export function renderCostCalculatorScript() {
  // Inline the pure function so the page also works from file:// and needs no
  // secondary module request. The same function is unit-tested in Node.
  return `<script type="module">
    ${estimateInvestigationCost.toString()}
    const form = document.getElementById("cost-calculator-form");
    if (form) {
      const fields = {
        findings: document.getElementById("cost-findings"),
        falsePositiveRate: document.getElementById("cost-rate"),
        minutesPerFinding: document.getElementById("cost-minutes"),
        hourlyCost: document.getElementById("cost-hourly")
      };
      const output = document.getElementById("cost-result");
      const error = document.getElementById("cost-error");
      const update = () => {
        const assumptions = {
          findings: Number(fields.findings.value),
          falsePositiveRate: Number(fields.falsePositiveRate.value),
          minutesPerFinding: Number(fields.minutesPerFinding.value),
          hourlyCost: Number(fields.hourlyCost.value)
        };
        try {
          const result = estimateInvestigationCost(assumptions);
          error.hidden = true;
          output.querySelector('[data-cost="estimatedFalsePositives"]').textContent = result.estimatedFalsePositives;
          output.querySelector('[data-cost="investigationHours"]').textContent = Math.round(result.investigationHours * 1000) / 1000;
          output.querySelector('[data-cost="workingDays"]').textContent = Math.round(result.workingDays * 1000) / 1000;
          output.querySelector('[data-cost="investigationCost"]').textContent = Math.round(result.investigationCost * 1000) / 1000;
        } catch (rangeError) {
          error.hidden = false;
          error.textContent = "Enter non-negative numeric assumptions and a false-positive proportion between 0 and 1.";
        }
      };
      for (const field of Object.values(fields)) field.addEventListener("input", update);
    }
  </script>`;
}
