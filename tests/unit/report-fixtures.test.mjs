import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import {
  buildReportSummary,
  formatEngineInventory,
  loadScanHistory
} from "../../scanner/report-summary.mjs";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const AUDIT_401 = `${ROOT}/reports/issues/issue-401/2026-12-13T10-33-29-109Z/report.json`;
const SCAN_473 = `${ROOT}/reports/issues/issue-473/2026-12-09T12-31-39-587Z/report.json`;

test("the real #401 audit fixture has stable summary metrics", () => {
  const report = JSON.parse(readFileSync(AUDIT_401, "utf8"));
  const summary = buildReportSummary({ report });
  assert.equal(summary.coverage.plannedPages, 50);
  assert.equal(summary.coverage.assessedPages, 50);
  assert.equal(summary.metrics.remediationOpportunities, 67);
  assert.equal(summary.metrics.reportedOccurrences, 1705);
  assert.equal(summary.metrics.reflowRisks, 3);
  assert.equal(summary.metrics.advisoryFindings, 96);
  assert.equal(summary.advisories.patterns[0].rule, "LINK_IDENTICAL_NAME");
  assert.equal(summary.advisories.patterns[0].count, 82);
  assert.deepEqual(summary.engines.filter((engine) => engine.executed).map((engine) => engine.id), [
    "axe", "alfa", "equalAccess", "accesslint", "sa11y"
  ]);
});

test("the real #473 scan fixture shows both axe and Equal Access", () => {
  const report = JSON.parse(readFileSync(SCAN_473, "utf8"));
  const summary = buildReportSummary({ report });
  assert.equal(summary.metrics.remediationOpportunities, 39);
  assert.equal(summary.metrics.reportedOccurrences, 1030);
  assert.deepEqual(summary.engines.filter((engine) => engine.executed).map((engine) => engine.id), [
    "axe", "equalAccess"
  ]);
  assert.doesNotMatch(formatEngineInventory(summary.engines), /unknown|undefined|null|N\/A/i);
});

test("SCAN history is bounded to reports older than the current one", () => {
  const history = loadScanHistory({
    issueNumber: 473,
    excludeReportPath: SCAN_473,
    before: "2026-12-09T12:31:39.587Z"
  });
  assert.equal(history.length, 2);
  assert.ok(history.every((entry) => entry.period < "2026-12-09T12:31:39.587Z"));
});
