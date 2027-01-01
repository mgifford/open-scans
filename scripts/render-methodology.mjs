#!/usr/bin/env node
/**
 * Generate the public methodology page from the same evidence components the
 * reports use. The output is committed; there is no runtime build step.
 */
import { writeFileSync } from "node:fs";

import {
  REPORT_EVIDENCE_CSS,
  renderCostCalculatorScript,
  renderFindingVolumeChart,
  renderFindingVolumeHtml,
  renderInvestigationCostCalculator,
  renderLongitudinalChart
} from "../scanner/report-evidence.mjs";
import {
  EXECUTION_STATUSES,
  OBSERVED_OUTCOMES,
  REFERENCE_EXPECTATIONS,
  REVIEWED_CONCLUSIONS
} from "../scanner/evidence-model.mjs";

const PAGE_CSS = `
:root {
  color-scheme: light dark;
  --primary: #0969da;
  --link: #0550ae;
  --bg: #f6f8fa;
  --container-bg: #ffffff;
  --text: #24292f;
  --border: #d0d7de;
  --surface: #f6f8fa;
  --muted: #57606a;
  --focus-ring: #0969da;
}
@media (prefers-color-scheme: dark) {
  :root { --primary: #58a6ff; --link: #79c0ff; --bg: #0d1117; --container-bg: #161b22; --text: #e6edf3; --border: #30363d; --surface: #21262d; --muted: #8b949e; --focus-ring: #58a6ff; }
}
[data-theme="light"] { color-scheme: light; --primary: #0969da; --link: #0550ae; --bg: #f6f8fa; --container-bg: #ffffff; --text: #24292f; --border: #d0d7de; --surface: #f6f8fa; --muted: #57606a; }
[data-theme="dark"] { color-scheme: dark; --primary: #58a6ff; --link: #79c0ff; --bg: #0d1117; --container-bg: #161b22; --text: #e6edf3; --border: #30363d; --surface: #21262d; --muted: #8b949e; }
@media (prefers-contrast: more) { :root, [data-theme="light"] { --border: #57606a; --text: #000000; --muted: #24292f; --link: #033d8b; } }
@media (prefers-contrast: more) and (prefers-color-scheme: dark) { :root:not([data-theme]) { --border: #b1bac4; --text: #ffffff; --muted: #e6edf3; --link: #a5d6ff; } }
@media (prefers-contrast: more) { [data-theme="dark"] { --border: #b1bac4; --text: #ffffff; --muted: #e6edf3; --link: #a5d6ff; } }
/* Less contrast: softer paper and ink. Text still meets WCAG AA. */
@media (prefers-contrast: less) { :root, [data-theme="light"] { --primary: #1f5fae; --link: #1f5fae; --bg: #f4efe3; --container-bg: #faf6ec; --text: #3b3a38; --border: #ddd6c8; --surface: #f4efe3; --muted: #5c5a55; } [data-theme="dark"] { --primary: #7ab0e8; --link: #8ab9ea; --bg: #1f2226; --container-bg: #272b30; --text: #cfd2d5; --border: #434950; --surface: #2e3338; --muted: #aeb3b9; } }
@media (prefers-contrast: less) and (prefers-color-scheme: dark) { :root:not([data-theme]) { --primary: #7ab0e8; --link: #8ab9ea; --bg: #1f2226; --container-bg: #272b30; --text: #cfd2d5; --border: #434950; --surface: #2e3338; --muted: #aeb3b9; } }
@media (prefers-contrast: custom) { :root { --bg: Canvas; --container-bg: Canvas; --text: CanvasText; --border: CanvasText; --surface: Canvas; --muted: CanvasText; --link: LinkText; --primary: LinkText; } }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--text); font: 1rem/1.65 -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; }
.skip-link { position: absolute; left: -9999px; top: 0; background: var(--container-bg); color: var(--text); padding: 0.75rem; z-index: 20; }
.skip-link:focus { left: 1rem; top: 1rem; outline: 3px solid var(--focus-ring); }
header.site, main, footer.site { max-width: 72rem; margin: 0 auto; padding: 1.25rem; }
header.site { padding-bottom: 0; }
main { background: var(--container-bg); border: 1px solid var(--border); margin-top: 1rem; }
h1 { font-size: clamp(1.8rem, 5vw, 2.6rem); line-height: 1.2; margin: 0.5rem 0; }
h2 { font-size: 1.45rem; line-height: 1.25; margin-top: 2.5rem; }
h3 { font-size: 1.15rem; margin-top: 1.75rem; }
p, li { max-width: 75ch; }
a { color: var(--link); text-underline-offset: 0.15em; }
a:focus-visible { outline: 3px solid var(--focus-ring); outline-offset: 2px; }
nav.toc ul { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; padding: 0; list-style: none; }
.lede { font-size: 1.15rem; max-width: 70ch; }
.callout { border-left: 5px solid var(--primary); background: var(--surface); padding: 0.9rem 1rem; margin: 1.25rem 0; }
.table-scroll { overflow-x: auto; border: 1px solid var(--border); margin: 1rem 0; }
table { border-collapse: collapse; width: 100%; min-width: 38rem; }
caption { text-align: left; padding: 0.65rem; font-weight: 700; }
th, td { border-bottom: 1px solid var(--border); padding: 0.55rem; text-align: left; vertical-align: top; }
thead th { background: var(--surface); }
code { background: var(--surface); padding: 0.1rem 0.25rem; border-radius: 3px; }
.references li { margin-bottom: 0.7rem; }
footer.site { color: var(--muted); }
.theme-preference select { background: var(--container-bg); color: var(--text); border: 1px solid var(--border); font: inherit; }
@media (max-width: 40rem) { header.site, main, footer.site { padding: 0.75rem; } main { border-left: 0; border-right: 0; } }
.visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@media print { nav.toc, .theme { display: none; } a { color: inherit; } }
`;

function list(items) {
  return `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function evidenceDimensionTable() {
  return `<div class="table-scroll"><table>
    <caption>The four evidence dimensions stay separate</caption>
    <thead><tr><th scope="col">Dimension</th><th scope="col">Values</th><th scope="col">Question it answers</th></tr></thead>
    <tbody>
      <tr><th scope="row">Reference expectation</th><td>${REFERENCE_EXPECTATIONS.map((value) => `<code>${value}</code>`).join(", ")}</td><td>What outcome did the reviewed reference predict?</td></tr>
      <tr><th scope="row">Execution status</th><td>${EXECUTION_STATUSES.map((value) => `<code>${value}</code>`).join(", ")}</td><td>Did the engine execute and reach the target?</td></tr>
      <tr><th scope="row">Observed outcome</th><td>${OBSERVED_OUTCOMES.map((value) => `<code>${value}</code>`).join(", ")}</td><td>What did the engine actually report?</td></tr>
      <tr><th scope="row">Reviewed conclusion</th><td>${REVIEWED_CONCLUSIONS.map((value) => `<code>${value}</code>`).join(", ")}</td><td>What did a human establish, with provenance?</td></tr>
    </tbody>
  </table></div>`;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Methodology — Open Scans</title>
  <meta name="description" content="Open Scans methodology: reproducible accessibility evidence, false positives, false assurance, ACT alignment, public test collection limits and finding volume.">
  <script src="site-preferences.js"></script>
  <noscript><style>.theme-preference { display: none !important; }</style></noscript>
  <style>${PAGE_CSS}${REPORT_EVIDENCE_CSS}</style>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site">
    <nav aria-label="Site navigation">
      <a href="index.html">Submit URLs</a> · <a href="reports.html">View reports</a> · <a href="trends.html">Trends</a> · <a href="methodology.html" aria-current="page">Methodology</a>
    </nav>
    <div class="theme-preference">
      <label for="theme-select">Theme</label>
      <select id="theme-select" name="theme" aria-describedby="theme-help">
        <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
      </select>
      <p class="theme-status" id="theme-status" role="status"></p>
      <p class="visually-hidden" id="theme-help">Saved on this device. System follows your device setting.</p>
    </div>
    <p><a href="https://mgifford.github.io/open-scans/">Open Scans</a> / Methodology</p>
    <h1>Methodology: evidence, false positives and finding volume</h1>
    <p class="lede">Open Scans is an open source accessibility evaluation and research infrastructure project. This page explains what its evidence can and cannot establish, and why finding volume is not a quality ranking.</p>
    <nav class="toc" aria-label="On this page">
      <ul>
        <li><a href="#purpose">Purpose</a></li>
        <li><a href="#evidence-model">Evidence model</a></li>
        <li><a href="#false-positive-cost">False-positive cost</a></li>
        <li><a href="#false-assurance">False negatives and assurance</a></li>
        <li><a href="#public-collections">Public test collections</a></li>
        <li><a href="#finding-volume">Finding volume</a></li>
        <li><a href="#cost-calculator">Cost calculator</a></li>
        <li><a href="#measures">Measures</a></li>
        <li><a href="#complementary">Complementary methods</a></li>
        <li><a href="#collaboration">Collaboration</a></li>
        <li><a href="#references">References</a></li>
      </ul>
    </nav>
  </header>

  <main id="main-content" tabindex="-1">
    <section id="purpose" aria-labelledby="purpose-heading">
      <h2 id="purpose-heading">Purpose</h2>
      <p>Open Scans supports reproducible accessibility testing, investigation of W3C ACT rule implementations, comparison of observed testing behaviour and analysis of changes over time.</p>
      <p>Its purpose is to improve accessibility through transparency, shared evidence and upstream collaboration, not to rank accessibility tools or vendors.</p>
      <p>Reporting more potential accessibility issues does not necessarily improve accessibility. False positives, false assurance, incomplete coverage and misleading remediation can all undermine accessibility outcomes.</p>
      <p>Automated findings are observations that must be interpreted within their documented scope, execution conditions and limitations. Open Scans supports complementary testing methods and human review where additional evidence is required.</p>
      <p><strong>WCAG 2.2 Level AA remains the primary accessibility target.</strong> AAA improvements are welcome where appropriate, but they are opportunities, not AA requirements. Open Scans does not establish WCAG conformance, and a clean automated scan is not evidence of conformance.</p>
    </section>

    <section id="evidence-model" aria-labelledby="evidence-model-heading">
      <h2 id="evidence-model-heading">An explicit evidence model</h2>
      <p>A finding is not one status. Open Scans keeps reference expectation, execution status, observed outcome and reviewed conclusion separate, because collapsing them hides exactly the uncertainty a reader needs to see.</p>
      ${evidenceDimensionTable()}
      <div class="callout">
        <p>An execution error is not a passing result. A missing observation is not an explicit pass. An unmatched finding is not automatically a false positive. An expected failure that was not reached is not a false negative. An engine's request for human review is not a false positive. A valid advisory is not a false positive merely because it is not a WCAG failure. A mapping error must not automatically be attributed to the engine.</p>
      </div>
      <p>Mappings have provenance. An engine-declared ACT implementation, an independently established mapping, a candidate mapping and an unmapped rule are different evidence states. A generic WCAG mapping is not proof of ACT implementation.</p>
    </section>

    <section id="false-positive-cost" aria-labelledby="false-positive-cost-heading">
      <h2 id="false-positive-cost-heading">Why false positives matter</h2>
      <p>A false positive is a reported problem that is not a problem when the evidence and context are reviewed. Automated tools cannot understand every context: whether alternative text is meaningful, whether a logo is exempt from a contrast requirement, or whether a link's words are descriptive in context.</p>
      <p>False positives can lead to:</p>
      ${list([
        "Developer investigation time.",
        "Unnecessary remediation.",
        "Additional code review.",
        "Regression testing.",
        "Accessibility regressions.",
        "Alert fatigue.",
        "Reduced trust in automated tools.",
        "Disabling accessibility checks in CI.",
        "Distorted accessibility metrics.",
        "Incorrect AI-generated remediation.",
        "Diversion of resources from genuine accessibility barriers."
      ])}
      <p>The UK Department for Education explains that tools do not understand context and can flag exempt content, and that tools can also create false assurance because they identify only a proportion of issues. Deque describes developers validating every flagged issue, the time and morale cost, and the risk that teams lose trust and turn the tool off. Pivotal Accessibility describes wasted time, eroded trust and misallocated resources. 216digital notes that chasing false positives wastes development time, that false negatives are more dangerous because nobody looks for them, and that a clean scan or a perfect score is not a compliance measure.</p>
      <p>These sources describe different contexts and are not treated as controlled measurements of a false-positive rate. The shared conclusion is that validation and human judgement are part of the testing process.</p>
    </section>

    <section id="false-assurance" aria-labelledby="false-assurance-heading">
      <h2 id="false-assurance-heading">False negatives and false assurance</h2>
      <p>The opposite failure is also costly. A false negative leaves a genuine barrier in place. False assurance is the wider risk that a clean report, a high finding count or a tool score is mistaken for evidence that people with disabilities can use the service.</p>
      <p>Automated testing covers only part of WCAG. A rule that did not report is not a pass: it may not apply, may not be implemented, may not have reached the target, or may have failed to execute. Neither excessive reporting nor excessive non-reporting is inherently desirable. The relevant question is whether the evidence is accurate, applicable and reviewable.</p>
    </section>

    <section id="public-collections" aria-labelledby="public-collections-heading">
      <h2 id="public-collections-heading">Public test collection limitations</h2>
      <p>Public accessibility test collections provide valuable reproducible examples, but they are not representative samples of every website or application.</p>
      <p>Testing tools can be optimized against familiar examples without demonstrating equivalent improvements on unfamiliar websites. This is a Goodhart's Law risk: when a public measure becomes a target, behaviour can improve the measure without improving the underlying outcome.</p>
      <p>Finding counts and performance on public fixtures must therefore be interpreted alongside rule applicability, test coverage, reviewed outcomes, reporting policies and real-world evidence.</p>
      <p>Open Scans uses public test collections to investigate behaviour, improve interoperability and support collaboration, not to establish competitive rankings. Public fixtures cannot eliminate training-data contamination or overfitting, and this project does not claim that they do. No engine or vendor is alleged to be gaming the tests. Record a Goose Sighting is not claimed to influence engine development unless documented evidence establishes that.</p>
    </section>

    <div>
      <p>Different engines have different scopes, rule sets, configurations, reporting thresholds and reporting philosophies. A count of findings is not a quality score, and agreement between engines is supporting evidence, not independent proof of a WCAG failure.</p>
      ${renderFindingVolumeHtml({ detailed: true })}
      ${renderFindingVolumeChart()}
      ${renderLongitudinalChart()}
      <p>The two examples are hypothetical. They are labelled as illustrative and are not mixed with actual engine observations. The first shows that a higher finding count can come from more false positives without more genuine failures. The second shows that a lower total can represent better results when correct findings rise and false positives fall. Neither example establishes an overall engine ranking.</p>
      <p>Do not use actual engine names in these examples, and do not infer the cause of a difference from finding counts alone. Report a change in volume as a change in volume until the evidence supports a stronger claim.</p>
    </div>

    <div>
      <p>This calculator is part of the methodology, not a mandatory part of every scan report. Its assumptions are illustrative. It does not estimate a website's actual false-positive proportion, and it does not present a calculated cost as a measured financial loss.</p>
      ${renderInvestigationCostCalculator()}
      <p>The calculation excludes unnecessary remediation, regression testing and downstream accessibility regressions. Those costs can be larger than investigation time and are not modelled here.</p>
    </div>

    <section id="measures" aria-labelledby="measures-heading">
      <h2 id="measures-heading">Quantitative measures need a defined population</h2>
      <p>Open Scans does not calculate engine accuracy from finding counts, does not infer false-positive rates from disagreement between engines, and does not calculate specificity without a defined negative comparison population. Recall is not calculated without a sufficiently established positive reference population and known execution coverage.</p>
      <p>Where reviewed reference populations support a measure, the unit of analysis, included and excluded fixtures, requirements, execution coverage, mapping coverage, review status, sample size and limitations must be documented. The proportion of reported findings that are incorrect is not the statistical false-positive rate.</p>
      <p>Unreviewed findings are not true positives. An unreported element is not automatically a true negative. A missed known defect is not automatically a false negative without establishing applicability, scope and execution. Transparent counts and the underlying evidence are preferred to aggregate scores.</p>
    </section>

    <section id="complementary" aria-labelledby="complementary-heading">
      <h2 id="complementary-heading">Complementary testing methods</h2>
      <h3>Deterministic rule-based testing</h3>
      <p>axe-core, ALFA, IBM Equal Access, AccessLint and Sa11y are useful for reproducible evaluation of specific programmatically testable requirements. Their observations remain evidence with a scope and configuration.</p>
      <h3>Browser interaction testing</h3>
      <p>Playwright and the existing interaction infrastructure can investigate keyboard navigation, focus management, dynamic content, dialogs, disclosure components, application state and browser environment differences.</p>
      <h3>Assistive technology automation</h3>
      <p>Guidepup provides assistive technology automation; it is not inherently an AI system. Potential evidence includes screen reader announcements, navigation behaviour, accessible names, dynamic updates, focus changes and state communication.</p>
      <h3>AI-assisted investigation</h3>
      <p>AI may help interpret context, investigate unexpected findings, assess whether alternative text is meaningful, identify misleading accessible names, formulate manual testing hypotheses, coordinate browser and assistive technology testing, and suggest remediation. AI findings may themselves be incorrect and are never automatically promoted to confirmed accessibility failures.</p>
      <h3>Human evaluation</h3>
      <p>Accessibility specialists, developers, content authors, assistive technology users and people with disabilities remain essential. Deterministic testing, AI and assistive technology automation do not eliminate the need for human evaluation.</p>
    </section>

    <section id="collaboration" aria-labelledby="collaboration-heading">
      <h2 id="collaboration-heading">Upstream collaboration</h2>
      <p>Reproducible discrepancies provide opportunities to improve testing engines, ACT rules, educational fixtures and evaluation infrastructure. Open Scans prepares evidence for human approval; it does not automatically assign a discrepancy to an engine maintainer or submit upstream issues.</p>
      <ol>
        <li>Observe a discrepancy.</li>
        <li>Identify the exact target and requirement.</li>
        <li>Reproduce the observation.</li>
        <li>Verify the fixture expectation.</li>
        <li>Verify rule applicability.</li>
        <li>Verify mapping provenance.</li>
        <li>Verify scanner configuration and integration.</li>
        <li>Investigate documented engine behaviour.</li>
        <li>Obtain appropriate review.</li>
        <li>Prepare a minimal reproducible example.</li>
        <li>Identify the appropriate upstream project.</li>
        <li>Record the resolution.</li>
        <li>Retest after relevant changes.</li>
      </ol>
    </section>

    <section id="references" aria-labelledby="references-heading">
      <h2 id="references-heading">References</h2>
      <ul class="references">
        <li><a href="https://accessibility.education.gov.uk/tools-testing/false-positives">UK Department for Education: False positives</a> — context blind spots, false assurance and the limits of automated coverage.</li>
        <li><a href="https://www.deque.com/blog/why-false-claims-and-false-positives-ruin-digital-accessibility-programs/">Deque: Why false claims and false positives ruin digital accessibility programs</a> — validation time, morale, trust and the risk of switching tools off.</li>
        <li><a href="https://www.pivotalaccessibility.com/2025/01/the-hidden-cost-of-false-positives-in-accessibility-testing/">Pivotal Accessibility: The hidden cost of false positives in accessibility testing</a> — wasted time, eroded trust and misallocated resources.</li>
        <li><a href="https://216digital.com/a-guide-to-web-accessibility-evaluation-tools/">216digital: Web accessibility evaluation tools</a> — what tools find and miss, false positives and negatives, and why a score is not compliance.</li>
      </ul>
      <p>All four references were retrieved and reviewed on 2026-12-11. This page summarises their relevant conclusions and does not reproduce their text.</p>
    </section>
  </main>

  <footer class="site">
    <p>Open Scans is an open source project. <a href="https://github.com/mgifford/open-scans">Source and issue tracker</a>.</p>
    <p>Generated methodology page. The examples are hypothetical; no production scan was run to create them.</p>
  </footer>
  ${renderCostCalculatorScript()}
</body>
</html>`;

writeFileSync("methodology.html", html);
console.log(`Wrote methodology.html (${Buffer.byteLength(html)} bytes)`);
