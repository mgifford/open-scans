#!/usr/bin/env node
/**
 * Measure the current user-preference report surface before collection changes.
 *
 * This reads an already-committed report, never launches a browser or fetches
 * anything. The numbers are a P0 compatibility baseline, not a performance or
 * accessibility score.
 *
 * Usage:
 *   node scripts/measure-user-preference-baseline.mjs [report.json] [--runs=9]
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";

const defaultReport = fileURLToPath(
  new URL("../reports/issues/issue-461/2026-12-09T06-59-53-188Z/report.json", import.meta.url)
);
const reportArg = process.argv.slice(2).find((argument) => !argument.startsWith("--"));
const runsArg = process.argv.find((argument) => argument.startsWith("--runs="));
const runs = Math.max(1, Math.min(100, Number(runsArg?.split("=")[1] ?? 9) || 9));
const reportPath = resolve(reportArg ?? defaultReport);

if (!existsSync(reportPath)) {
  console.error(`Report not found: ${reportPath}`);
  process.exit(1);
}

const reportBytes = readFileSync(reportPath);
const reportSha256 = createHash("sha256").update(reportBytes).digest("hex");
let report;
try {
  report = JSON.parse(reportBytes.toString("utf8"));
} catch (error) {
  console.error(`Could not parse report JSON: ${error.message}`);
  process.exit(1);
}

const timings = [];
for (let index = 0; index < runs; index += 1) {
  const started = performance.now();
  JSON.parse(reportBytes.toString("utf8"));
  timings.push(performance.now() - started);
}
timings.sort((a, b) => a - b);

const results = Array.isArray(report.results) ? report.results : [];
const flag = (name) => results.filter((result) => result?.axe?.mediaQuerySupport?.[name] === true).length;
const countKey = (key) => Number.isInteger(report[key]) ? report[key] : null;

const sibling = (name) => {
  const path = join(dirname(reportPath), name);
  return existsSync(path) ? { bytes: statSync(path).size } : null;
};

const output = {
  measurementVersion: "user-preference-baseline/1",
  capturedAt: new Date().toISOString(),
  runtime: { node: process.version },
  source: {
    path: relative(process.cwd(), reportPath) || basename(reportPath),
    sha256: reportSha256,
    bytes: reportBytes.length
  },
  artifacts: {
    observations: sibling("observations.json"),
    reportHtml: sibling("report.html"),
    reportMarkdown: sibling("report.md"),
    reportCsv: sibling("report.csv"),
    domSnapshots: sibling("dom-snapshots.json.gz")
  },
  report: {
    profile: report.reportProfile ?? null,
    issueNumber: report.issueNumber ?? null,
    issueTitle: report.issueTitle ?? null,
    scannedAt: report.scannedAt ?? null,
    acceptedCount: report.acceptedCount ?? null,
    scannedCount: report.scannedCount ?? null,
    resultRecords: results.length
  },
  existingPreferenceSurface: {
    summary: {
      darkModeUrlCount: countKey("darkModeUrlCount"),
      reducedMotionUrlCount: countKey("reducedMotionUrlCount"),
      highContrastUrlCount: countKey("highContrastUrlCount"),
      forcedColorsUrlCount: countKey("forcedColorsUrlCount"),
      reducedTransparencyUrlCount: countKey("reducedTransparencyUrlCount")
    },
    recomputed: {
      resultsWithMediaQuerySupport: results.filter((result) => Boolean(result?.axe?.mediaQuerySupport)).length,
      darkModeScanned: results.filter((result) => result?.axe?.darkModeScanned === true).length,
      mediaQuerySupportTrue: {
        darkMode: flag("darkMode"),
        reducedMotion: flag("reducedMotion"),
        highContrast: flag("highContrast"),
        forcedColors: flag("forcedColors"),
        reducedTransparency: flag("reducedTransparency")
      }
    }
  },
  parseTiming: {
    runs,
    medianMs: Number(timings[Math.floor(timings.length / 2)].toFixed(3)),
    minMs: Number(timings[0].toFixed(3)),
    maxMs: Number(timings[timings.length - 1].toFixed(3))
  },
  note: "Existing fields are boolean presence heuristics. They are not support or conformance claims; this baseline only records current output for comparison."
};

process.stdout.write(`${JSON.stringify(output, null, 2)}\n`);
