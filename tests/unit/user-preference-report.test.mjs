import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  buildUserPreferenceEvidenceReportSummary,
  renderUserPreferenceEvidenceHtml,
  renderUserPreferenceEvidenceMarkdown,
  USER_PREFERENCE_EVIDENCE_REPORT_SCHEMA_VERSION
} from "../../scanner/user-preference-report.mjs";
import {
  buildUserPreferenceEvidenceCollection,
  createUserPreferencePageKey
} from "../../scanner/user-preference-passive.mjs";
import { generateInteractiveHtml } from "../../scanner/interactive-report.mjs";
import { buildReportProfile } from "../../scanner/report-profile.mjs";

const samplePath = new URL("../../docs/examples/user-preference-evidence/passive-sample.json", import.meta.url);
const sampleBytes = readFileSync(samplePath).length;
const sample = JSON.parse(readFileSync(samplePath, "utf8"));

function makeReportSummary(overrides = {}) {
  return {
    issueNumber: 42,
    issueUrl: "https://github.com/example/repo/issues/42",
    scanTitle: "Test Site",
    scannedAt: "2026-03-10T00:00:00.000Z",
    totalElapsedMs: 120000,
    totalSubmitted: 2,
    acceptedCount: 2,
    scannedCount: 2,
    darkModeUrlCount: 1,
    scanContext: {
      viewport: { width: 1280, height: 800 },
      viewportPreset: "desktop",
      colorScheme: "both",
      browser: "chromium"
    },
    results: [],
    enhanced: {
      consolidatedFailures: [],
      roleStats: {},
      severityStats: {}
    },
    ...overrides
  };
}

function buildTwoPageSummary() {
  const second = structuredClone(sample.pages[0]);
  second.context.url = "https://example.invalid/passive-fixture-b";
  second.context.pageKey = createUserPreferencePageKey(second.context.url);
  const partial = second.inspections.find((entry) => entry.preferenceId === "colorScheme");
  partial.outcome = "partial";
  partial.reason = "Fixture partial CSSOM read.";
  const collection = buildUserPreferenceEvidenceCollection({
    pages: [sample.pages[0], second],
    notCollected: [
      {
        url: "https://example.invalid/not-collected",
        pageKey: createUserPreferencePageKey("https://example.invalid/not-collected"),
        reason: "Fixture page reused from a checkpoint."
      }
    ],
    generatedAt: sample.generatedAt,
    scan: sample.scan
  });
  return { collection, summary: buildUserPreferenceEvidenceReportSummary(collection, { artifactBytes: 1234 }) };
}

test("the report summary counts pages, not declaration occurrences, and separates signal kinds", () => {
  const summary = buildUserPreferenceEvidenceReportSummary(sample, { artifactBytes: sampleBytes });
  assert.equal(summary.schemaVersion, USER_PREFERENCE_EVIDENCE_REPORT_SCHEMA_VERSION);
  assert.equal(summary.generated, true);
  assert.equal(summary.artifact, "user-preference-evidence.json");
  assert.equal(summary.artifactBytes, sampleBytes);
  assert.deepEqual(summary.coverage, {
    pagesRequested: 1,
    pagesWithEvidence: 1,
    pagesNotCollected: 0,
    pagesWithIncompleteInspection: 0,
    inspectionCount: 8,
    inspectionsByOutcome: {
      observed: 7,
      "not-observed": 1,
      partial: 0,
      "not-run": 0,
      unsupported: 0,
      error: 0,
      "not-applicable": 0
    },
    observationCount: 16,
    observationsBySignalKind: sample.summary.observationsBySignalKind
  });
  assert.equal(summary.preferences.length, 8);

  const color = summary.preferences.find((entry) => entry.id === "colorScheme");
  assert.equal(color.pagesInspected, 1);
  assert.equal(color.observations, 5);
  assert.equal(color.pagesWithSignalKind.implementation, 1);
  assert.equal(color.pagesByOutcome.observed, 1);
  assert.equal(color.pagesByOutcome["not-observed"], 0);

  const reducedMotion = summary.preferences.find((entry) => entry.id === "reducedMotion");
  assert.equal(reducedMotion.pagesWithSignalKind.implementation, 0);
  assert.equal(reducedMotion.pagesByOutcome["not-observed"], 1);

  const forced = summary.preferences.find((entry) => entry.id === "forcedColors");
  assert.equal(forced.pagesWithSignalKind.implementation, 1);
  assert.equal(forced.pagesWithSignalKind["override-candidate"], 1);
  assert.equal(forced.pagesWithIncompleteInspection, 0);

  const focus = summary.preferences.find((entry) => entry.id === "focus");
  assert.equal(focus.pagesWithSignalKind.implementation, 0);
  assert.equal(focus.pagesWithSignalKind["weak-signal"], 1);
});

test("not-collected and partial pages stay explicit and do not turn unknowns into zeros", () => {
  const { collection, summary } = buildTwoPageSummary();
  assert.equal(collection.summary.pagesWithEvidence, 2);
  assert.equal(summary.coverage.pagesRequested, 3);
  assert.equal(summary.coverage.pagesWithEvidence, 2);
  assert.equal(summary.coverage.pagesNotCollected, 1);
  assert.equal(summary.coverage.pagesWithIncompleteInspection, 1);

  const color = summary.preferences.find((entry) => entry.id === "colorScheme");
  assert.equal(color.pagesInspected, 2);
  assert.equal(color.observations, 10);
  assert.equal(color.pagesWithSignalKind.implementation, 2);
  assert.equal(color.pagesByOutcome.observed, 1);
  assert.equal(color.pagesByOutcome.partial, 1);
  assert.equal(color.pagesWithIncompleteInspection, 1);

  const reducedMotion = summary.preferences.find((entry) => entry.id === "reducedMotion");
  assert.equal(reducedMotion.pagesWithSignalKind.implementation, 0);
  assert.equal(reducedMotion.pagesByOutcome["not-observed"], 2);
  assert.equal(reducedMotion.pagesWithIncompleteInspection, 0);
});

test("HTML and Markdown show the sections, table headers and cautionary scope without verdict language", () => {
  const summary = buildUserPreferenceEvidenceReportSummary(sample, { artifactBytes: sampleBytes });
  const html = renderUserPreferenceEvidenceHtml(summary);
  assert.match(html, /<section id="user-preference-evidence"/);
  assert.match(html, /<h3 id="user-preference-evidence-heading"/);
  assert.match(html, /<caption>Distinct pages by preference-related signal and inspection outcome<\/caption>/);
  assert.match(html, /<th scope="col">Preference<\/th>/);
  assert.match(html, /<th scope="row">Colour scheme<\/th>/);
  assert.match(html, /role="region" aria-label="User-preference evidence by preference" tabindex="0"/);
  assert.match(html, /not a conformance assessment/);
  assert.match(html, /not declaration counts/);
  assert.match(html, /not a failure or an absence claim/);
  assert.doesNotMatch(html, /\bscore\b/i);

  const markdown = renderUserPreferenceEvidenceMarkdown(summary);
  assert.match(markdown, /^## User-preference implementation evidence/m);
  assert.match(markdown, /^\| Preference \| Pages inspected \| Implementation \| Override candidate \| Weak signal \| Other signals \| No signal \| Partial or incomplete \|/m);
  assert.match(markdown, /not a conformance assessment/);
  assert.doesNotMatch(markdown, /\bscore\b/i);
});

test("failed and absent statuses do not fabricate a report section or turn errors into zeros", () => {
  const failed = {
    requested: true,
    generated: false,
    status: "failed",
    artifact: null,
    error: "<script>boom</script>"
  };
  const html = renderUserPreferenceEvidenceHtml(failed);
  assert.match(html, /User-preference evidence failed/);
  assert.match(html, /&lt;script&gt;boom&lt;\/script&gt;/);
  assert.doesNotMatch(html, /<script>boom<\/script>/);
  assert.doesNotMatch(html, /<section id="user-preference-evidence"/);
  assert.match(renderUserPreferenceEvidenceMarkdown(failed), /failed/);
  assert.equal(renderUserPreferenceEvidenceHtml(null), "");
  assert.equal(renderUserPreferenceEvidenceMarkdown(null), "");
});

test("the report inserts preference evidence inside supporting evidence only when the summary exists", () => {
  const summary = buildUserPreferenceEvidenceReportSummary(sample, { artifactBytes: sampleBytes });
  const without = generateInteractiveHtml(makeReportSummary());
  assert.equal(without.includes('id="user-preference-evidence"'), false);

  const withEvidence = generateInteractiveHtml(makeReportSummary({ userPreferenceEvidence: summary }));
  const evidenceIndex = withEvidence.indexOf('id="user-preference-evidence"');
  assert.ok(evidenceIndex > 0);
  assert.ok(withEvidence.indexOf('id="human-assessment-heading"') < evidenceIndex);
  assert.ok(evidenceIndex < withEvidence.indexOf('id="section-summary"'));
  assert.ok(withEvidence.includes('href="user-preference-evidence.json"'));
});

test("the compact report profile preserves the bounded summary without the page collection", () => {
  const status = buildUserPreferenceEvidenceReportSummary(sample, { artifactBytes: sampleBytes });
  const compact = buildReportProfile(makeReportSummary({ userPreferenceEvidence: status })).summary;
  assert.deepEqual(compact.userPreferenceEvidence, status);
  assert.equal("pages" in compact.userPreferenceEvidence, false);
  assert.equal("coverage" in compact.userPreferenceEvidence, true);
});
