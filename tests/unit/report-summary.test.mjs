import test from "node:test";
import assert from "node:assert/strict";

import { buildReportSummary, formatEngineInventory } from "../../scanner/report-summary.mjs";
import { renderAuditSummaryComment, renderScanSummaryComment } from "../../scanner/issue-summary-comment.mjs";

function result(fingerprint, url = "https://example.com/") {
  return {
    submittedUrl: url,
    finalUrl: url,
    axe: { failures: [{ fingerprint, ruleId: "rule" }] }
  };
}

function report(overrides = {}) {
  return {
    scannedAt: "2026-12-13T10:33:08.024Z",
    acceptedCount: 50,
    scannedCount: 50,
    totalSubmitted: 50,
    engines: ["all"],
    engineVersions: { axe: "4.14.0", alfa: "0.84.2", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" },
    engineExecution: {
      axe: { status: "executed", executedRuns: 50 },
      alfa: { status: "executed", executedRuns: 50 },
      equalAccess: { status: "executed", executedRuns: 50 },
      accesslint: { status: "executed", executedRuns: 50 },
      sa11y: { status: "executed", executedRuns: 50 }
    },
    observationSummary: { rawFailures: 1704 },
    reflowRiskTotals: { failed: 3 },
    sa11yTotals: { warnings: 96 },
    scanContext: { browser: "webkit", viewport: { width: 1280, height: 800 }, colorScheme: "both" },
    enhanced: { consolidatedFailures: [] },
    results: [result("a"), result("b")],
    ...overrides
  };
}

test("summary metrics reuse remediation grouping and keep missing values missing", () => {
  const summary = buildReportSummary({ report: report() });
  assert.equal(summary.metrics.remediationOpportunities, 0);
  assert.equal(summary.metrics.reportedOccurrences, 1704);
  assert.equal(summary.metrics.reflowRisks, 3);
  assert.equal(summary.coverage.plannedPages, 50);
  assert.equal(summary.engines.length, 5);
  assert.equal(summary.engines.find((engine) => engine.id === "axe").version, "4.14.0");
});

test("comparison uses finding fingerprints, not aggregate counts", () => {
  const current = report({ results: [result("a"), result("c")] });
  const previous = report({ results: [result("a"), result("b")] });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  assert.equal(summary.comparison.status, "comparable");
  assert.equal(summary.comparison.newlyDetected, 1);
  assert.equal(summary.comparison.noLongerDetected, 1);
  assert.equal(summary.comparison.persistent, 1);
});

test("identical aggregate counts with different individual findings are reported as new and no longer detected", () => {
  const previous = report({ results: [result("a"), result("b")] });
  const current = report({ results: [result("c"), result("d")] });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  assert.equal(summary.comparison.newlyDetected, 2);
  assert.equal(summary.comparison.noLongerDetected, 2);
});

test("changed engine configuration limits comparison", () => {
  const previous = report({ engines: ["axe", "alfa"] });
  const current = report({ engines: ["all"] });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  assert.equal(summary.comparison.status, "partially-comparable");
  assert.equal(summary.comparison.newlyDetected, 0);
  assert.equal(summary.comparison.noLongerDetected, 0);
  assert.match(summary.highlights.map((item) => item.message).join(" "), /Comparison is limited/);
});

test("an engine upgrade excludes that engine but keeps unchanged axe comparison", () => {
  const previous = report({
    engineVersions: { axe: "4.14.0", alfa: "0.84.2", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" },
    results: [
      { finalUrl: "https://example.com/", axe: { failures: [{ fingerprint: "axe-1" }] }, alfa: { failures: [{ fingerprint: "alfa-1" }] } }
    ]
  });
  const current = report({
    engineVersions: { axe: "4.14.0", alfa: "0.85.0", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" },
    results: [
      { finalUrl: "https://example.com/", axe: { failures: [{ fingerprint: "axe-1" }] }, alfa: { failures: [{ fingerprint: "alfa-2" }] } }
    ]
  });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  assert.equal(summary.comparison.status, "partially-comparable");
  assert.ok(summary.comparison.comparableEngines.includes("axe"));
  assert.ok(!summary.comparison.comparableEngines.includes("alfa"));
  assert.equal(summary.comparison.persistent, 1);
  assert.equal(summary.comparison.newlyDetected, 0);
  assert.equal(summary.comparison.engineVersionChanges[0].engine, "alfa");
  assert.deepEqual(summary.comparison.engineVersionChanges[0].from, ["0.84.2"]);
  assert.deepEqual(summary.comparison.engineVersionChanges[0].to, ["0.85.0"]);

  const body = renderAuditSummaryComment({ summary, audit: { scheduledFor: "2026-12-13T05:00:00.000Z", timeZone: "America/Toronto" } });
  assert.match(body, /Engine update: ALFA 0\.84\.2 → 0\.85\.0/);
  assert.match(body, /ALFA findings are excluded from the comparison/);
});

test("a changed fingerprint or grouping version blocks comparison", () => {
  const previous = report({
    reportSummary: {
      assessmentConfiguration: { fingerprintVersion: "legacy-finding-fingerprint/v0" }
    }
  });
  const summary = buildReportSummary({ report: report(), previousReport: previous });
  assert.equal(summary.comparison.status, "not-comparable");
  assert.match(summary.comparison.limitations.join(" "), /fingerprint version changed/i);
  assert.equal(summary.assessmentConfiguration.fingerprintVersion, "legacy-finding-fingerprint/v1");
  assert.equal(summary.assessmentConfiguration.remediationGroupingVersion, "1.0.0");
});

test("engine inventory omits unknown versions and keeps stable order", () => {
  const summary = buildReportSummary({
    report: report({ engineVersions: { axe: "4.14.0", alfa: "unknown", equalAccess: null } })
  });
  assert.deepEqual(summary.engines.map((engine) => engine.id), ["axe", "alfa", "equalAccess", "accesslint", "sa11y"]);
  assert.equal(formatEngineInventory(summary.engines), "axe 4.14.0, ALFA, Equal Access, AccessLint, Sa11y");
  assert.doesNotMatch(formatEngineInventory(summary.engines), /unknown|undefined|null|N\/A/i);
});

test("mixed engine versions are shown together and excluded from comparison", () => {
  const current = report({
    engineVersions: { axe: "4.15.0", alfa: "0.84.2", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" },
    results: [{ finalUrl: "https://example.com/", axe: { failures: [{ fingerprint: "axe-1" }] } }]
  });
  const previous = report({
    engineVersions: { axe: "4.14.0", alfa: "0.84.2", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" },
    results: [{ finalUrl: "https://example.com/", axe: { failures: [{ fingerprint: "axe-1" }] } }]
  });
  const summary = buildReportSummary({
    report: current,
    previousReport: previous,
    audit: { engineVersions: { axe: "4.15.0" }, engineVersionsObserved: { axe: ["4.14.0", "4.15.0"] } }
  });
  const axe = summary.engines.find((engine) => engine.id === "axe");
  assert.deepEqual(axe.observedVersions, ["4.14.0", "4.15.0"]);
  assert.equal(formatEngineInventory(summary.engines), "axe (4.14.0, 4.15.0), ALFA 0.84.2, Equal Access 4.0.30, AccessLint 0.17.0, Sa11y 5.1.0");
  assert.equal(summary.comparison.status, "partially-comparable");
  assert.ok(!summary.comparison.comparableEngines.includes("axe"));
});

test("baseline and improving audit comments are concise and include report links", () => {
  const baseline = buildReportSummary({
    report: report(),
    htmlUrl: "https://example.test/report.html",
    markdownUrl: "https://example.test/report.md"
  });
  const marker = "<!-- open-scans-audit-status: issue-401-2026-12-12T05:00:00.000Z -->";
  const baselineBody = renderAuditSummaryComment({ summary: baseline, audit: { scheduledFor: "2026-12-13T05:00:00.000Z", timeZone: "America/Toronto" }, marker });
  assert.equal(baselineBody.split("\n")[0], marker);
  assert.match(baselineBody, /### Weekly accessibility audit/);
  assert.match(baselineBody, /Baseline assessment/);
  assert.match(baselineBody, /\[HTML report\]/);
  assert.match(baselineBody, /\[Markdown report\]/);
  assert.doesNotMatch(baselineBody, /Engine execution|Workflow run|Audit manifest/);
  assert.match(baselineBody, /not WCAG conformance/);

  const previous = report({ results: [result("a")], scannedAt: "2026-12-06T00:00:00.000Z" });
  const improved = buildReportSummary({
    report: report({ results: [result("a")] }),
    previousReport: previous,
    historyReports: [{ report: previous, period: "2026-12-06T05:00:00.000Z" }]
  });
  const improvedBody = renderAuditSummaryComment({ summary: improved, audit: { scheduledFor: "2026-12-13T05:00:00.000Z", timeZone: "America/Toronto" } });
  assert.match(improvedBody, /Stable/);
  assert.match(improvedBody, /No individual finding changes/);
});

test("repeated advisory warnings are grouped by native rule", () => {
  const withWarnings = report({
    results: [
      {
        submittedUrl: "https://example.com/",
        finalUrl: "https://example.com/",
        sa11y: {
          warnings: [
            { rule: "LINK_IDENTICAL_NAME", message: "Identical link name" },
            { rule: "LINK_IDENTICAL_NAME", message: "Identical link name" },
            { rule: "EMBED_GENERAL", message: "Embed" }
          ]
        }
      }
    ]
  });
  const summary = buildReportSummary({ report: withWarnings, htmlUrl: "H", markdownUrl: "M" });
  assert.equal(summary.advisories.patterns[0].rule, "LINK_IDENTICAL_NAME");
  assert.equal(summary.advisories.patterns[0].count, 2);
  const body = renderScanSummaryComment({ summary, scanTitle: "Example" });
  assert.match(body, /Editorial advisory: 2 × LINK_IDENTICAL_NAME/);
  assert.match(body, /not a WCAG failure/);
});

test("advisory changes are reported without becoming WCAG failure counts", () => {
  const previous = report({ sa11yTotals: { warnings: 80 } });
  const current = report({ sa11yTotals: { warnings: 96 } });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  const body = renderAuditSummaryComment({ summary, audit: { scheduledFor: "2026-12-13T05:00:00.000Z", timeZone: "America/Toronto" } });
  assert.match(summary.advisories.change.toString(), /^16$/);
  assert.match(body, /Editorial\/advisory findings increased from 80 to 96; these are not WCAG failures/);
});

test("engine updates are noted even when another configuration change blocks comparison", () => {
  const previous = report({
    engineVersions: { axe: "4.14.0", alfa: "0.84.2", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" },
    scanContext: { browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "both" }
  });
  const current = report({
    engineVersions: { axe: "4.15.0", alfa: "0.84.2", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" },
    scanContext: { browser: "webkit", viewport: { width: 1280, height: 800 }, colorScheme: "both" }
  });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  assert.equal(summary.comparison.status, "not-comparable");
  assert.equal(summary.comparison.engineVersionChanges[0].engine, "axe");
  const body = renderAuditSummaryComment({ summary, audit: { scheduledFor: "2026-12-13T05:00:00.000Z", timeZone: "America/Toronto" } });
  assert.match(body, /Engine update: axe 4\.14\.0 → 4\.15\.0/);
});

test("manual audits are not labelled weekly and advisory deltas require a valid comparison", () => {
  const previous = report({ scanContext: { browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "both" }, sa11yTotals: { warnings: 80 } });
  const current = report({ scanContext: { browser: "webkit", viewport: { width: 1280, height: 800 }, colorScheme: "both" }, sa11yTotals: { warnings: 96 } });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  const body = renderAuditSummaryComment({
    summary,
    audit: { trigger: "manual", scheduledFor: "2026-12-13T17:14:44.852Z", timeZone: "America/Toronto" }
  });
  assert.match(body, /### Accessibility audit \|/);
  assert.doesNotMatch(body, /Weekly accessibility audit/);
  assert.doesNotMatch(body, /advisory findings increased/);
});

test("incomplete assessments cannot claim improvement", () => {
  const previous = report({ results: [result("a")] });
  const current = report({
    interrupted: true,
    skippedDueToTimeout: 10,
    results: []
  });
  const summary = buildReportSummary({ report: current, previousReport: previous });
  const body = renderAuditSummaryComment({ summary, audit: { scheduledFor: "2026-12-13T05:00:00.000Z", timeZone: "America/Toronto" } });
  assert.match(body, /Status:\*\* Incomplete/);
  assert.match(body, /skipped at the time limit/);
  assert.doesNotMatch(body, /Status:\*\* Improving/);
});

test("scan comments show a multi-period trend when comparison is comparable", () => {
  const older = report({ scannedAt: "2026-12-01T00:00:00.000Z", results: [result("a")] });
  const previous = report({ scannedAt: "2026-12-08T00:00:00.000Z", results: [result("a")] });
  const summary = buildReportSummary({
    report: report({ results: [result("a")] }),
    previousReport: previous,
    historyReports: [
      { report: older, period: older.scannedAt },
      { report: previous, period: previous.scannedAt }
    ],
    htmlUrl: "H",
    markdownUrl: "M"
  });
  const body = renderScanSummaryComment({ summary, scanTitle: "Example", scannedAt: "2026-12-13T10:33:08.024Z" });
  assert.match(body, /\| Trend \|/);
  assert.match(body, /Remediation opportunities/);
});

test("scan comments prioritize current findings and use only HTML/Markdown links", () => {
  const summary = buildReportSummary({
    report: report(),
    htmlUrl: "https://example.test/report.html",
    markdownUrl: "https://github.com/example/repo/blob/main/report.md"
  });
  const body = renderScanSummaryComment({ summary, scanTitle: "Example site", scannedAt: "2026-12-13T10:33:08.024Z" });
  assert.match(body, /### Accessibility scan/);
  assert.match(body, /Remediation opportunities/);
  assert.doesNotMatch(body, /CSV|patterns|Overlap|Workflow run/);
});
