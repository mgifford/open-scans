#!/usr/bin/env node
/**
 * Replay an existing report.json through the post-scan report stages without
 * scanning a live website.
 *
 * Usage:
 *   node scripts/replay-report-stages.mjs <report.json> [--html <output.html>]
 *
 * This exists because the 2026-12-06/07/09 scheduled runs stopped after
 * `Successfully scanned` and were killed hours later. The in-memory results
 * were lost, but the generated report is the closest reproducible evidence.
 * The script never launches a browser and never fetches a URL.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";

const args = process.argv.slice(2);
const reportPath = args.find((arg) => !arg.startsWith("--"));
if (!reportPath) {
  console.error("Usage: node scripts/replay-report-stages.mjs <report.json> [--html <output.html>]");
  process.exit(1);
}
const htmlIndex = args.indexOf("--html");
const htmlPath = htmlIndex >= 0 ? args[htmlIndex + 1] : null;

const summary = JSON.parse(readFileSync(reportPath, "utf8"));
const results = Array.isArray(summary.results) ? summary.results : [];
const timings = [];
const log = (stage, started, extra = {}) => {
  timings.push({ stage, durationMs: Math.round(performance.now() - started), ...extra });
};

async function run() {
  let started = performance.now();
  const runScan = await import("../scanner/run-scan.mjs");
  log("import-run-scan", started);

  started = performance.now();
  const markdown = runScan.toMarkdownReport(summary, "4.11");
  log("toMarkdownReport", started, { bytes: markdown.length });

  started = performance.now();
  const interactive = await import("../scanner/interactive-report.mjs");
  const html = interactive.generateInteractiveHtml(summary, null, null, {}, null);
  log("generateInteractiveHtml", started, { bytes: html.length });
  if (htmlPath) writeFileSync(htmlPath, html, "utf8");

  started = performance.now();
  const patterns = await import("../scanner/pattern-inventory.mjs");
  const inventory = patterns.buildPatternInventory(results);
  log("buildPatternInventory", started, { patterns: inventory.patterns?.length ?? 0 });

  started = performance.now();
  const context = await import("../scanner/accessibility-context.mjs");
  const accessibilityContext = context.buildAccessibilityContext(results, {
    generatedAt: summary.scannedAt,
    scan: { issueNumber: summary.issueNumber, issueUrl: summary.issueUrl }
  });
  log("buildAccessibilityContext", started, { bytes: JSON.stringify(accessibilityContext).length });

  started = performance.now();
  const observations = await import("../scanner/observations.mjs");
  const observationArtifact = observations.buildObservationArtifact(results);
  log("buildObservationArtifact", started, { bytes: JSON.stringify(observationArtifact).length });

  started = performance.now();
  const correlation = await import("../scanner/correlation.mjs");
  const correlationArtifact = correlation.correlateObservations(observationArtifact);
  log("correlateObservations", started);

  started = performance.now();
  const act = await import("../scanner/act-coverage.mjs");
  const actCoverage = act.buildActCoverage(observationArtifact);
  log("buildActCoverage", started);

  started = performance.now();
  const catalogue = await import("../scanner/assessment/catalogue.mjs");
  const coverage = await import("../scanner/assessment/coverage.mjs");
  coverage.buildAssessmentCoverage({
    summary,
    catalogue: catalogue.loadCatalogue(),
    actCoverage,
    generatedAt: summary.scannedAt
  });
  log("buildAssessmentCoverage", started);

  started = performance.now();
  const profile = await import("../scanner/report-profile.mjs");
  profile.buildReportProfile(summary, { fullEvidence: false });
  log("buildReportProfile", started);

  console.log(JSON.stringify({
    report: reportPath,
    results: results.length,
    timings,
    totalMs: timings.reduce((sum, item) => sum + item.durationMs, 0)
  }, null, 2));
}

run().catch((error) => {
  console.error(error?.stack ?? error);
  process.exit(1);
});
