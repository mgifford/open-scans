import test from "node:test";
import assert from "node:assert/strict";
import { gunzipSync } from "node:zlib";

import {
  COMPACT_REPORT_PROFILE,
  FULL_REPORT_PROFILE,
  buildReportProfile,
  serializeDomSnapshots
} from "../../scanner/report-profile.mjs";

function sampleSummary() {
  return {
    issueNumber: 451,
    results: [
      {
        submittedUrl: "https://example.com/",
        finalUrl: "https://example.com/",
        axe: { renderedHtml: "<html><body><main>Example</main></body></html>", failures: [] }
      },
      {
        submittedUrl: "https://example.com/about",
        finalUrl: "https://example.com/about",
        axe: { failures: [] }
      }
    ],
    patternInventory: { patterns: [{ id: "heading-order" }] },
    changeTracking: { newCount: 1 },
    accessibilityContext: { summary: { observations: 1 } },
    assessmentCoverage: { rules: 3 },
    observations: { observations: [{ observationId: "obs-1" }] }
  };
}

test("the compact profile keeps the canonical report summary", () => {
  const { summary } = buildReportProfile({
    results: [],
    reportSummary: { schemaVersion: "open-scans-report-summary/1", metrics: { remediationOpportunities: 1 } }
  });
  assert.equal(summary.reportSummary.schemaVersion, "open-scans-report-summary/1");
});

test("compact profile removes DOM and derived projections without mutating the source", () => {
  const source = sampleSummary();
  const { profile, summary, domSnapshots, domBytes } = buildReportProfile(source);

  assert.equal(profile, COMPACT_REPORT_PROFILE);
  assert.equal(summary.reportProfile, COMPACT_REPORT_PROFILE);
  assert.equal(summary.results[0].axe.renderedHtml, undefined);
  assert.equal(summary.patternInventory, undefined);
  assert.equal(summary.changeTracking, undefined);
  assert.equal(summary.accessibilityContext, undefined);
  assert.deepEqual(summary.observations, source.observations);
  assert.deepEqual(summary.assessmentCoverage, source.assessmentCoverage);
  assert.deepEqual(domSnapshots, { "https://example.com/": "<html><body><main>Example</main></body></html>" });
  assert.equal(domBytes, Buffer.byteLength("<html><body><main>Example</main></body></html>"));
  assert.equal(summary.domSnapshots.artifact, "dom-snapshots.json.gz");
  assert.equal(summary.domSnapshots.pages, 1);

  // The full summary used to render report.html must still have the DOM.
  assert.equal(source.results[0].axe.renderedHtml, "<html><body><main>Example</main></body></html>");
});

test("full profile keeps all evidence and does not create a DOM sidecar", () => {
  const source = sampleSummary();
  const { profile, summary, domSnapshots } = buildReportProfile(source, { fullEvidence: true });

  assert.equal(profile, FULL_REPORT_PROFILE);
  assert.equal(summary.reportProfile, FULL_REPORT_PROFILE);
  assert.equal(summary.results[0].axe.renderedHtml, source.results[0].axe.renderedHtml);
  assert.deepEqual(summary.patternInventory, source.patternInventory);
  assert.deepEqual(summary.changeTracking, source.changeTracking);
  assert.deepEqual(summary.accessibilityContext, source.accessibilityContext);
  assert.equal(domSnapshots, null);
});

test("serializeDomSnapshots produces gzip JSON that round-trips", () => {
  const dom = { "https://example.com/": "<html><body>Example</body></html>" };
  const compressed = serializeDomSnapshots(dom);
  assert.equal(Buffer.isBuffer(compressed), true);
  assert.deepEqual(JSON.parse(gunzipSync(compressed).toString("utf8")), dom);
});
