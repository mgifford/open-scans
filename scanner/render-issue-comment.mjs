#!/usr/bin/env node
/**
 * Render a SCAN or AUDIT issue comment from report.json.
 *
 * Usage:
 *   node scanner/render-issue-comment.mjs \
 *     --type=scan --report=reports/issues/issue-1/.../report.json \
 *     --html-url=... --markdown-url=... [--previous-report=...] --output=.tmp/comment.md
 */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

import { buildReportSummary, loadScanHistory } from "./report-summary.mjs";
import { renderScanSummaryComment, renderAuditSummaryComment } from "./issue-summary-comment.mjs";

function parseArgs(argv) {
  const args = {};
  for (const raw of argv) {
    const [key, ...rest] = String(raw).split("=");
    args[key.replace(/^--/, "")] = rest.join("=");
  }
  return args;
}

function readJson(path) {
  if (!path) return null;
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    console.error(`[comment] Could not read ${path}: ${error.message}`);
    return null;
  }
}

const args = parseArgs(process.argv.slice(2));
const report = readJson(args.report);
if (!report) {
  console.error("Usage: node scanner/render-issue-comment.mjs --type=scan --report=report.json [--output=comment.md]");
  process.exit(1);
}

let previousReport = readJson(args["previous-report"]);
let historyReports = previousReport ? [{ report: previousReport, period: previousReport.scannedAt }] : [];
if (args.type !== "audit" && report.issueNumber) {
  const history = loadScanHistory({
    issueNumber: report.issueNumber,
    excludeReportPath: args.report,
    before: report.scannedAt ?? null,
    limit: 4
  });
  if (history.length > 0) {
    historyReports = history;
    previousReport = previousReport ?? history[history.length - 1].report;
  }
}
const summary = buildReportSummary({
  report,
  previousReport,
  historyReports,
  htmlUrl: args["html-url"] ?? null,
  markdownUrl: args["markdown-url"] ?? null
});

const body = args.type === "audit"
  ? renderAuditSummaryComment({ summary, audit: null })
  : renderScanSummaryComment({
    summary,
    scanTitle: report.scanTitle ?? report.issueTitle ?? null,
    scannedAt: report.scannedAt ?? null
  });

if (args.output) {
  mkdirSync(dirname(args.output), { recursive: true });
  writeFileSync(args.output, body, "utf8");
} else {
  process.stdout.write(body);
}
