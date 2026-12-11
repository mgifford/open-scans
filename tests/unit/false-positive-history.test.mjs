import test from "node:test";
import assert from "node:assert/strict";

import {
  RESOLUTION_STATUSES,
  buildFalsePositiveHistory,
  renderFalsePositiveHistoryHtml,
  renderFalsePositiveHistoryMarkdown,
  validateFalsePositiveRecord
} from "../../scanner/false-positive-history.mjs";

function record(overrides = {}) {
  return {
    id: "FP-0001",
    title: "Decorative image reported as missing alt text",
    engine: "axe",
    ruleId: "image-alt",
    url: "https://example.org/",
    locator: "#logo",
    referenceExpectation: "passed",
    originalObservation: "Image has no alt text",
    firstObservedEngineVersion: "4.10.0",
    lastObservedEngineVersion: "4.12.0",
    review: {
      conclusion: "confirmed-false-positive",
      rationale: "The image is correctly decorative with alt=\"\" and is excluded from the accessibility tree.",
      author: "reviewer",
      date: "2026-12-11",
      evidenceRefs: ["report.json#/results/0/axe/failures/0"]
    },
    upstreamIssue: "https://github.com/dequelabs/axe-core/issues/example",
    resolution: {
      status: "resolved-upstream-engine-issue",
      firstVerifiedResolvedVersion: "4.14.0",
      retestEvidence: "AXE-OBS-2026-12-11",
      fixtureOrConfigurationChanges: []
    },
    observations: [
      { engineVersion: "4.10.0" },
      { engineVersion: "4.12.0" }
    ],
    ...overrides
  };
}

test("the resolution status vocabulary separates engine, integration, mapping, fixture and policy", () => {
  assert.ok(RESOLUTION_STATUSES.includes("resolved-upstream-engine-issue"));
  assert.ok(RESOLUTION_STATUSES.includes("corrected-open-scans-integration"));
  assert.ok(RESOLUTION_STATUSES.includes("corrected-mapping"));
  assert.ok(RESOLUTION_STATUSES.includes("corrected-fixture-expectation"));
  assert.ok(RESOLUTION_STATUSES.includes("changed-reporting-policy"));
  assert.ok(RESOLUTION_STATUSES.includes("unresolved-discrepancy"));
});

test("a reviewed record needs evidence and a resolution category", () => {
  assert.deepEqual(validateFalsePositiveRecord(record()), []);
  assert.match(validateFalsePositiveRecord(record({ review: { conclusion: "confirmed-false-positive", evidenceRefs: [] } })).join(" "), /evidenceRefs/);
  assert.match(validateFalsePositiveRecord(record({ resolution: { status: "unknown" } })).join(" "), /resolution.status/);
});

test("history counts and renders reviewed resolutions without calling every resolution a bug fix", () => {
  const history = buildFalsePositiveHistory({
    records: [
      record(),
      record({
        id: "FP-0002",
        resolution: { status: "corrected-mapping", firstVerifiedResolvedVersion: "mapping-v2" },
        review: { conclusion: "confirmed-false-positive", evidenceRefs: ["x"], rationale: "Mapping was wrong." }
      }),
      record({
        id: "FP-0003",
        resolution: { status: "unresolved-discrepancy" },
        review: { conclusion: "unresolved-interpretation", evidenceRefs: ["y"], rationale: "Needs more evidence." }
      })
    ]
  });
  assert.equal(history.counts.total, 3);
  assert.equal(history.counts.resolved, 2);
  assert.equal(history.counts.unresolved, 1);
  assert.match(history.caveat, /not automatically an engine bug fix/);
  const markdown = renderFalsePositiveHistoryMarkdown(history);
  assert.match(markdown, /Resolved upstream engine issue/);
  assert.match(markdown, /Corrected mapping/);
  assert.doesNotMatch(markdown, /fixed by the engine/);
  const html = renderFalsePositiveHistoryHtml(history);
  assert.match(html, /<table>/);
  assert.match(html, /<caption>Reviewed incorrect findings/);
});

test("an empty history is not presented as evidence that no false positives exist", () => {
  const history = buildFalsePositiveHistory({ records: [] });
  assert.match(renderFalsePositiveHistoryMarkdown(history), /not evidence that no false positive exists/);
  assert.match(renderFalsePositiveHistoryHtml(history), /not evidence that no false positive exists/);
});
