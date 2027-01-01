#!/usr/bin/env node
/**
 * Render the committed ACT laboratory observations as a static, accessible
 * HTML report. It never runs a scan or fetches upstream data.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  MATRIX_STATUS_LABELS,
  buildActOutcomeMatrix,
  renderActOutcomeMatrixHtml
} from "./outcome-matrix.mjs";

const METHODOLOGY_URL = "https://mgifford.github.io/open-scans/methodology.html";

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function statusList(counts) {
  return Object.entries(counts ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([status, count]) => `<li>${esc(MATRIX_STATUS_LABELS[status] ?? status)}: ${count}</li>`)
    .join("");
}

export function renderActLabHtml(summary) {
  const matrix = buildActOutcomeMatrix(summary);
  const cohortKey = summary?.cohort?.key ?? "unknown";
  const complete = summary?.status === "complete";
  const statusMessage = complete
    ? "The latest run recorded complete execution and target evidence for this cohort."
    : summary?.status === "partial"
      ? "This run is partial. Missing execution is visible in the matrix and is not treated as a pass."
      : "This run does not provide sufficient target evidence for an ACT comparison. The cause is recorded below; no outcome is inferred from missing evidence.";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ACT laboratory outcomes — Open Scans</title>
  <style>
    :root {
      color-scheme: light dark;
      --bg: #f6f8fa;
      --surface: #ffffff;
      --text: #24292f;
      --muted: #57606a;
      --border: #d0d7de;
      --link: #0550ae;
      --accent: #0969da;
      --warning-bg: #fff8c5;
      --warning-text: #4d2d00;
    }
    @media (prefers-color-scheme: dark) {
      :root { --bg: #0d1117; --surface: #161b22; --text: #e6edf3; --muted: #8b949e; --border: #30363d; --link: #79c0ff; --accent: #58a6ff; --warning-bg: #3b2300; --warning-text: #f0d58c; }
    }
    @media (prefers-contrast: more) { :root { --border: #57606a; --text: #000000; --muted: #24292f; --link: #033d8b; } }
    @media (prefers-contrast: more) and (prefers-color-scheme: dark) { :root { --border: #b1bac4; --text: #ffffff; --muted: #e6edf3; --link: #a5d6ff; } }
    /* Less contrast: softer paper and ink. Text still meets WCAG AA. */
    @media (prefers-contrast: less) { :root { --bg: #f4efe3; --surface: #faf6ec; --text: #3b3a38; --muted: #5c5a55; --border: #ddd6c8; --link: #1f5fae; --accent: #1f5fae; } }
    @media (prefers-contrast: less) and (prefers-color-scheme: dark) { :root { --bg: #1f2226; --surface: #272b30; --text: #cfd2d5; --muted: #aeb3b9; --border: #434950; --link: #8ab9ea; --accent: #7ab0e8; } }
    @media (prefers-contrast: custom) { :root { --bg: Canvas; --surface: Canvas; --text: CanvasText; --muted: CanvasText; --border: CanvasText; --link: LinkText; --accent: LinkText; --warning-bg: Canvas; --warning-text: CanvasText; } }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: var(--text); font: 1rem/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
    .skip-link { position: absolute; left: -9999px; top: 0; background: var(--surface); color: var(--text); padding: 0.75rem; z-index: 10; }
    .skip-link:focus { left: 0.75rem; top: 0.75rem; outline: 3px solid var(--accent); }
    main { max-width: 1100px; margin: 0 auto; padding: 1.25rem; }
    h1, h2 { line-height: 1.25; }
    h1 { font-size: clamp(1.6rem, 4vw, 2.2rem); margin-top: 1.5rem; }
    h2 { font-size: 1.25rem; margin-top: 2rem; }
    a { color: var(--link); text-underline-offset: 0.15em; }
    a:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
    .lede { max-width: 68ch; color: var(--muted); }
    .status { border: 1px solid var(--border); padding: 0.75rem 1rem; margin: 1rem 0; background: var(--surface); }
    .status.partial { border-left: 5px solid var(--accent); }
    .status.insufficient { background: var(--warning-bg); color: var(--warning-text); border-left: 5px solid currentColor; }
    .meta { display: grid; grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr)); gap: 0.75rem; padding: 0; list-style: none; }
    .meta div { border: 1px solid var(--border); background: var(--surface); padding: 0.65rem; }
    .meta dt { font-size: 0.8rem; color: var(--muted); }
    .meta dd { margin: 0.15rem 0 0; font-weight: 700; overflow-wrap: anywhere; }
    .table-scroll { overflow-x: auto; border: 1px solid var(--border); background: var(--surface); }
    table { border-collapse: collapse; width: 100%; min-width: 52rem; }
    caption { text-align: left; padding: 0.75rem; font-weight: 700; }
    th, td { border-bottom: 1px solid var(--border); padding: 0.6rem; text-align: left; vertical-align: top; }
    thead th { background: var(--bg); position: sticky; top: 0; }
    tbody th { min-width: 15rem; }
    .data-note { color: var(--muted); font-size: 0.85rem; }
    .act-cell { display: inline-block; border: 1px solid currentColor; border-radius: 3px; padding: 0.05rem 0.35rem; font-size: 0.9rem; }
    .act-expected-passed-observed-failure, .act-expected-inapplicable-observed-failure { border-left-width: 5px; }
    .act-unsupported, .act-not-executed, .act-execution-error, .act-target-not-reached, .act-mapping-review-required, .act-unmapped { border-style: dashed; }
    footer { margin: 2.5rem 0 1rem; border-top: 1px solid var(--border); padding-top: 1rem; color: var(--muted); }
    @media (max-width: 40rem) { main { padding: 0.75rem; } }
  </style>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <main id="main-content">
    <p><a href="https://mgifford.github.io/open-scans/">Open Scans</a> / ACT laboratory</p>
    <h1>ACT laboratory outcomes</h1>
    <p class="lede">This report compares declared ACT fixture expectations with engine observations. It keeps
    execution, mapping provenance and reference review separate, and it does not produce an engine ranking or a
    single ACT percentage.</p>

    <div class="status ${complete ? "" : summary?.status === "partial" ? "partial" : "insufficient"}" role="note">
      <strong>Status: ${esc(summary?.status ?? "unknown")}.</strong> ${esc(statusMessage)}
      ${summary?.evidenceStatusReason ? `<br>${esc(summary.evidenceStatusReason)}` : ""}
    </div>

    <dl class="meta">
      <div><dt>Cohort</dt><dd><code>${esc(cohortKey)}</code></dd></div>
      <div><dt>Generated</dt><dd>${esc(summary?.generatedAt ?? "unknown")}</dd></div>
      <div><dt>Site</dt><dd>${esc(summary?.siteRoot ?? "unknown")}</dd></div>
      <div><dt>Viewports</dt><dd>${esc((summary?.viewports ?? []).join(", ") || "not recorded")}</dd></div>
      <div><dt>Engines</dt><dd>${esc((summary?.engines ?? []).join(", ") || "not recorded")}</dd></div>
    </dl>

    <h2>Status counts</h2>
    <ul>${statusList(matrix.statusCounts) || "<li>No outcomes were recorded.</li>"}</ul>

    ${renderActOutcomeMatrixHtml(summary)}

    <h2>Mapping provenance</h2>
    <p>Engine-declared ACT implementations, independently established mappings and candidate mappings are not
    interchangeable. A mapping marked <em>candidate</em> cannot establish ACT implementation. A missing mapping is
    a registry gap, not proof that an engine lacks support. The matrix records mapping review separately from
    engine behaviour.</p>

    <h2>Investigate a discrepancy</h2>
    <ol>
      <li>Open the fixture and the W3C ACT rule linked in the matrix.</li>
      <li>Check the reference expectation's review status. Unreviewed expectations are hypotheses.</li>
      <li>Check whether the engine executed and reached the declared target.</li>
      <li>Check mapping provenance and version alignment. A candidate mapping is not implementation evidence.</li>
      <li>Check whether the engine's reported claim matches the reference requirement.</li>
      <li>Reproduce with the same browser, viewport, colour scheme and interaction state before preparing an upstream report.</li>
    </ol>
    <p><a href="https://github.com/mgifford/open-scans/blob/main/docs/METHODOLOGY.md">Read the Open Scans methodology</a>.</p>
    <p><a href="https://github.com/mgifford/open-scans/blob/main/docs/UPSTREAM-COLLABORATION.md">Read the upstream collaboration workflow</a>.</p>

    <footer>
      <p>Data: <a href="./latest.json">latest.json</a> · <a href="./state.json">state.json</a> · <a href="./latest-desktop.json">desktop</a> · <a href="./latest-tablet-portrait.json">tablet</a> · <a href="./latest-mobile-portrait.json">mobile</a>.</p>
      <p>No production scan was run to generate this page. Record a Goose Sighting reference expectations remain external data.</p>
    </footer>
  </main>
</body>
</html>`;
}

function main() {
  const input = process.argv[2] ?? "act-lab/latest.json";
  const output = process.argv[3] ?? "act-lab/index.html";
  const summary = JSON.parse(readFileSync(resolve(input), "utf8"));
  const html = renderActLabHtml(summary);
  mkdirSync(dirname(resolve(output)), { recursive: true });
  writeFileSync(resolve(output), html);
  process.stderr.write(`Wrote ${output} (${Buffer.byteLength(html)} bytes)\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
