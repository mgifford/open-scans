#!/usr/bin/env node
/**
 * Render the interactive report from a saved report directory.
 *
 * This is the reproducible fixture used for the remediation-first redesign:
 * the same report.json / correlation.json / observations.json / act-coverage.json
 * inputs produce a "before" report with the pre-redesign generator and an
 * "after" report with the current generator.
 *
 * It deliberately does not invent missing artifacts. Compact report profiles
 * omit patternInventory and changeTracking; those sections are simply absent
 * from the generated HTML and the limitation is recorded in the redesign notes.
 *
 * Usage:
 *   node scripts/render-report-fixture.mjs \
 *     --report-dir reports/issues/issue-461/2026-12-07T17-54-56-766Z \
 *     --out docs/report-redesign/before-issue-461.html
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';

import { generateInteractiveHtml } from '../scanner/interactive-report.mjs';
import { buildTechnologyContextMap } from '../scanner/technology-context.mjs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function parseArgs(argv) {
  const args = {
    reportDir: 'reports/issues/issue-461/2026-12-07T17-54-56-766Z',
    out: 'docs/report-redesign/before-issue-461.html',
    userPreferenceSummary: null
  };
  for (const raw of argv) {
    if (raw.startsWith('--report-dir=')) args.reportDir = raw.slice('--report-dir='.length);
    else if (raw.startsWith('--out=')) args.out = raw.slice('--out='.length);
    else if (raw.startsWith('--user-preference-summary=')) {
      args.userPreferenceSummary = raw.slice('--user-preference-summary='.length);
    }
    else if (raw === '--help' || raw === '-h') args.help = true;
    else throw new Error(`Unknown option: ${raw}`);
  }
  return args;
}

function readJson(path, fallback = null) {
  if (!existsSync(path)) return fallback;
  return JSON.parse(readFileSync(path, 'utf8'));
}

function readGzipJson(path, fallback = null) {
  if (!existsSync(path)) return fallback;
  return JSON.parse(gunzipSync(readFileSync(path)).toString('utf8'));
}

/**
 * The committed report.json is compact: consolidatedFailures[].pages is an
 * empty object because a Map does not survive JSON serialization. Rebuild the
 * page counts from the per-page engine failures so the fixture matches the
 * in-memory summary the scanner used when it wrote report.html.
 */
function fillConsolidatedPages(summary) {
  const pageMaps = new Map();
  const engines = ['axe', 'alfa', 'equalAccess', 'accesslint', 'sa11y'];
  for (const result of summary.results ?? []) {
    const pageUrl = result?.submittedUrl || result?.finalUrl;
    if (!pageUrl) continue;
    for (const engine of engines) {
      for (const failure of result?.[engine]?.failures ?? []) {
        if (!failure?.rule || failure.isDuplicate) continue;
        const key = `${engine}:${failure.rule}`;
        if (!pageMaps.has(key)) pageMaps.set(key, new Map());
        const pages = pageMaps.get(key);
        pages.set(pageUrl, (pages.get(pageUrl) ?? 0) + 1);
      }
    }
  }

  for (const failure of summary.enhanced?.consolidatedFailures ?? []) {
    const pages = pageMaps.get(`${failure.engine}:${failure.rule}`);
    if (pages) failure.pages = pages;
  }
}

function loadFixture(reportDir) {
  const dir = resolve(REPO_ROOT, reportDir);
  const summary = JSON.parse(readFileSync(resolve(dir, 'report.json'), 'utf8'));
  fillConsolidatedPages(summary);

  const correlation = readJson(resolve(dir, 'correlation.json'));
  const observations = readJson(resolve(dir, 'observations.json'));
  const actCoverage = readJson(resolve(dir, 'act-coverage.json'));
  const correlationReport = (correlation || actCoverage)
    ? { correlation, observations, actCoverage }
    : null;

  const trendData = readJson(resolve(dir, 'trends.json'));
  const remediationResult = readJson(resolve(dir, 'fix-suggestions.json'));
  const collectors = readJson(resolve(dir, 'assessment-collectors.json'));
  const domSnapshots = readGzipJson(resolve(dir, 'dom-snapshots.json.gz'), {});
  const technologyContext = buildTechnologyContextMap({ results: summary.results, domSnapshots });

  return { summary, correlationReport, trendData, remediationResult, collectors, technologyContext };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log('Usage: node scripts/render-report-fixture.mjs --report-dir=DIR --out=FILE [--user-preference-summary=FILE]');
    return;
  }

  const fixture = loadFixture(args.reportDir);
  if (args.userPreferenceSummary) {
    fixture.summary.userPreferenceEvidence = readJson(resolve(REPO_ROOT, args.userPreferenceSummary));
    if (!fixture.summary.userPreferenceEvidence) {
      throw new Error(`Missing user-preference summary: ${args.userPreferenceSummary}`);
    }
  }
  const started = performance.now();
  const html = generateInteractiveHtml(
    fixture.summary,
    fixture.remediationResult,
    fixture.trendData,
    fixture.correlationReport,
    fixture.collectors,
    { technologyContext: fixture.technologyContext }
  );
  const elapsedMs = performance.now() - started;

  const outPath = resolve(REPO_ROOT, args.out);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html, 'utf8');

  console.log(JSON.stringify({
    reportDir: args.reportDir,
    out: args.out,
    bytes: Buffer.byteLength(html),
    elapsedMs: Number(elapsedMs.toFixed(1)),
    acceptedCount: fixture.summary.acceptedCount,
    scannedCount: fixture.summary.scannedCount,
    consolidatedFailures: fixture.summary.enhanced?.consolidatedFailures?.length ?? 0,
    hasTrend: Boolean(fixture.trendData),
    hasCorrelation: Boolean(fixture.correlationReport),
    hasRemediation: Boolean(fixture.remediationResult),
    hasCollectors: Boolean(fixture.collectors),
    hasUserPreferenceEvidence: Boolean(fixture.summary.userPreferenceEvidence)
  }, null, 2));
}

main();
