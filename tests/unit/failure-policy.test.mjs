import test from "node:test";
import assert from "node:assert/strict";

import { EQUAL_ACCESS_FAILURE_POLICY, equalAccessCountingChanged, groupReviewItems } from "../../scanner/failure-policy.mjs";
import { EARL_EXPLICIT_OUTCOMES } from "../../scanner/earl-export.mjs";
import { annotateReviewItems, annotateWithFingerprints, buildEqualAccessResult } from "../../scanner/run-scan.mjs";
import { computeDiff, formatTrendComment, analyseTrends } from "../../scanner/analyse-trends.mjs";
import { renderTrendSparkline } from "../../scanner/generate-trends-html.mjs";
import { compareScanReports } from "../../scanner/compare-scans.mjs";
import { compareRuns } from "../../scanner/history-compare.mjs";
import { buildReportSummary } from "../../scanner/report-summary.mjs";

const row = (ruleId, level, value) => ({
  ruleId, level, value, path: { dom: `/html[1]/${ruleId}[1]` }, snippet: "<p>", message: `${ruleId} message`
});
const NATIVE = {
  results: [
    row("real_failure", "violation", ["VIOLATION", "FAIL"]),
    row("maybe_failure", "potentialviolation", ["VIOLATION", "POTENTIAL"]),
    row("check_by_hand", "manual", ["VIOLATION", "MANUAL"]),
    row("advice", "potentialrecommendation", ["RECOMMENDATION", "POTENTIAL"])
  ],
  summary: { counts: { pass: 10, potentialviolation: 1, manual: 1, ignored: 0 } }
};

function report({ policy, failed, scannedAt }) {
  return {
    scannedAt,
    scannedCount: 1,
    engines: ["axe", "equalaccess"],
    axeTotals: { passed: 1, failed: 5, cantTell: 0, inapplicable: 0 },
    equalAccessTotals: { passed: 1, failed, cantTell: 0, inapplicable: 0 },
    results: [{
      finalUrl: "https://example.invalid/",
      equalAccess: {
        executed: true,
        error: null,
        ...(policy ? { failurePolicy: policy } : {}),
        failures: Array.from({ length: failed }, (_, index) => ({ rule: "r", fingerprint: `fp-${index}` }))
      }
    }]
  };
}
const OLD = report({ failed: 20, scannedAt: "2026-12-01T00:00:00.000Z" });
const NEW = report({ failed: 2, policy: EQUAL_ACCESS_FAILURE_POLICY, scannedAt: "2026-12-26T00:00:00.000Z" });

test("Equal Access review items are kept with their detail but not counted as failures", () => {
  const result = buildEqualAccessResult(NATIVE);
  assert.deepEqual(result.counts, { passed: 10, failed: 1, cantTell: 2, inapplicable: 0 });
  assert.deepEqual(result.failedRules, ["real_failure"]);
  assert.deepEqual(result.reviewItems.map((item) => [item.rule, item.nativeOutcome]), [
    ["maybe_failure", "potentialviolation"], ["check_by_hand", "manual"]
  ]);
  assert.equal(result.reviewItems[0].xpath, "/html[1]/maybe_failure[1]");
  assert.equal(result[EARL_EXPLICIT_OUTCOMES], undefined);
});

test("an opted-in capture names each review item as cantTell once", () => {
  const captured = buildEqualAccessResult(NATIVE, { captureEarl: true })[EARL_EXPLICIT_OUTCOMES];
  assert.deepEqual(captured.map((entry) => [entry.rule, entry.outcome]), [
    ["maybe_failure", "cantTell"], ["check_by_hand", "cantTell"]
  ]);
});

test("a review item keeps the identity it had as a finding", () => {
  const asFinding = [{ finalUrl: "https://example.invalid/", equalAccess: { failures: buildEqualAccessResult(NATIVE).reviewItems.map((item) => ({ ...item })) } }];
  annotateWithFingerprints({}, asFinding, { scannedAt: "2026-12-01T00:00:00.000Z" });
  const asReview = [{ finalUrl: "https://example.invalid/", equalAccess: buildEqualAccessResult(NATIVE) }];
  annotateReviewItems(asReview);
  assert.deepEqual(
    asReview[0].equalAccess.reviewItems.map((item) => item.fingerprint),
    asFinding[0].equalAccess.failures.map((item) => item.fingerprint)
  );
});

test("counting changes are detected only when both scans ran Equal Access", () => {
  assert.equal(equalAccessCountingChanged(OLD, NEW), true);
  assert.equal(equalAccessCountingChanged(NEW, NEW), false);
  assert.equal(equalAccessCountingChanged(OLD, OLD), false);
  assert.equal(equalAccessCountingChanged({ results: [] }, NEW), false);
  const mixed = { results: [...OLD.results, ...NEW.results] };
  assert.equal(equalAccessCountingChanged(mixed, mixed), true, "a resumed scan that mixes both rules is never comparable");
});

test("a counting change is not reported as an improving trend", () => {
  const diff = computeDiff(OLD, NEW);
  assert.equal(diff.change, 0);
  assert.equal(diff.trend, "stable");
  assert.equal(diff.perScanner.equalAccess, null);
  const analysis = analyseTrends([OLD, NEW]);
  assert.match(formatTrendComment(analysis), /Equal Access was left out of this comparison/);
  assert.doesNotMatch(renderTrendSparkline(analysis), /spark-bar-improving/);
  assert.equal(computeDiff(NEW, { ...NEW, axeTotals: { failed: 4 } }).trend, "improving");
});

test("the report summary leaves Equal Access out across a counting change", () => {
  const { comparison } = buildReportSummary({ report: NEW, previousReport: OLD });
  assert.ok(!comparison.comparableEngines?.includes("equalAccess"));
  assert.ok(comparison.limitations.some((entry) => entry.includes("Equal Access was left out")));
  assert.ok(!(comparison.noLongerDetected > 0));
});

test("history comparison names the counting change as a confounder", () => {
  const artifact = (scan) => ({ issues: [], scan: { scanContext: {}, engineVersions: {}, ...scan } });
  const previous = artifact({ engineExecution: { equalAccess: { status: "executed" } } });
  const current = artifact({ equalAccessFailurePolicy: EQUAL_ACCESS_FAILURE_POLICY });
  const result = compareRuns({ previous, current });
  assert.ok(result.metadataDifferences.some((entry) => entry.kind === "engine-reporting-change"));
  assert.ok(result.comparability.confounders.some((entry) => entry.field === "equalAccess"));
  assert.equal(compareRuns({ previous: current, current }).metadataDifferences.length, 0);
});

test("review items are grouped by rule across pages", () => {
  const items = [{ rule: "b", message: "B" }, { rule: "a", message: "A" }, { rule: "b", message: "B" }];
  const groups = groupReviewItems([
    { finalUrl: "https://example.invalid/1", equalAccess: { reviewItems: items } },
    { finalUrl: "https://example.invalid/2", equalAccess: { reviewItems: [items[0]] } }
  ]);
  assert.deepEqual(groups.map((group) => [group.rule, group.count, group.pages.length]), [["b", 3, 2], ["a", 1, 1]]);
});

test("scan comparison treats Equal Access as not evaluated across a counting change", () => {
  const { ok, value } = compareScanReports(OLD, NEW);
  assert.equal(ok, true);
  assert.ok(value.limitations.some((entry) => entry.includes("Equal Access was left out")));
  const text = JSON.stringify(value);
  assert.match(text, /"not-evaluated"/);
  assert.doesNotMatch(text, /"classification":"not-observed"/);
});
