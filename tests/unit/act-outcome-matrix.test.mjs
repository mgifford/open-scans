import test from "node:test";
import assert from "node:assert/strict";

import {
  MATRIX_STATUSES,
  buildActOutcomeMatrix,
  classifyActResult,
  renderActOutcomeMatrixHtml,
  renderActOutcomeMatrixMarkdown
} from "../../scanner/act-lab/outcome-matrix.mjs";
import { renderActLabHtml } from "../../scanner/act-lab/render-report.mjs";

function result(overrides = {}) {
  return {
    fixtureId: "button-name",
    url: "https://example.org/lab/button/",
    ruleId: "97a4e1",
    expected: "failed",
    review: "reviewed",
    scope: "light-dom",
    engine: "axe",
    viewport: "desktop",
    execution: "executed",
    outcome: "failed",
    status: "failed",
    mappingEvidence: { status: "verified" },
    ...overrides
  };
}

function summary(results) {
  return {
    status: "complete",
    generatedAt: "2026-12-11T00:00:00.000Z",
    siteRoot: "https://example.org/",
    cohort: { key: "cohort-key" },
    engines: ["axe", "alfa"],
    viewports: ["desktop"],
    results
  };
}

test("expected failure, explicit pass and non-reporting are distinct matrix states", () => {
  assert.equal(classifyActResult(result()), "expected-failed-observed-failure");
  assert.equal(classifyActResult(result({ expected: "passed", status: "notReported", outcome: null })), "appropriate-non-reporting");
  assert.equal(classifyActResult(result({ status: "pass-not-attributed", outcome: null })), "explicit-pass");
  assert.equal(classifyActResult(result({ expected: "inapplicable", status: "notReported", outcome: null })), "appropriate-non-reporting");
});

test("execution failures, unsupported cases and target misses are not collapsed", () => {
  assert.equal(classifyActResult(result({ execution: "notRun", status: "notRun" })), "not-executed");
  assert.equal(classifyActResult(result({ execution: "error", status: "error" })), "execution-error");
  assert.equal(classifyActResult(result({ execution: "unsupported", status: "unsupported" })), "unsupported");
  assert.equal(classifyActResult(result({ status: "target-unresolved" })), "target-not-reached");
  assert.equal(classifyActResult(result({ status: "target-ambiguous" })), "target-not-reached");
});

test("candidate and unmapped mappings remain mapping evidence, not engine verdicts", () => {
  assert.equal(classifyActResult(result({ mappingEvidence: { status: "candidate" } })), "mapping-review-required");
  assert.equal(classifyActResult(result({ status: "unmapped", outcome: null, mappingEvidence: { status: "unmapped" } })), "unmapped");
});

test("every matrix status is declared and labelled", () => {
  assert.ok(MATRIX_STATUSES.includes("expected-passed-observed-failure"));
  assert.ok(MATRIX_STATUSES.includes("expected-inapplicable-observed-failure"));
  assert.ok(MATRIX_STATUSES.includes("explicit-pass"));
  assert.ok(MATRIX_STATUSES.includes("appropriate-non-reporting"));
});

test("matrix keeps engines as columns and counts statuses without a percentage", () => {
  const matrix = buildActOutcomeMatrix(summary([
    result(),
    result({ engine: "alfa", status: "notReported", outcome: null }),
    result({ fixtureId: "button-control", expected: "passed", status: "pass-not-attributed", outcome: null }),
    result({ fixtureId: "button-control", engine: "alfa", expected: "passed", status: "notReported", outcome: null })
  ]));

  assert.equal(matrix.fixtures.length, 2);
  assert.equal(matrix.statusCounts["expected-failed-observed-failure"], 1);
  assert.equal(matrix.statusCounts["explicit-pass"], 1);
  assert.equal(matrix.statusCounts["appropriate-non-reporting"], 1);
  assert.equal(matrix.statusCounts["expected-failed-not-reported"], 1);
  const html = renderActOutcomeMatrixHtml(summary([
    result(),
    result({ engine: "alfa", status: "notReported", outcome: null }),
    result({ fixtureId: "button-control", expected: "passed", status: "pass-not-attributed", outcome: null }),
    result({ fixtureId: "button-control", engine: "alfa", expected: "passed", status: "notReported", outcome: null })
  ]));
  assert.match(html, /<table>/);
  assert.match(html, /<caption>ACT fixture by engine/);
  assert.match(html, /Expected failure, observed failure/);
  assert.match(html, /Explicit pass \(page-level\)/);
  assert.match(html, /Consistent non-reporting \(not a pass\)/);
  assert.doesNotMatch(html, /\d+(?:\.\d+)?%\s+(?:pass|accuracy|coverage|of expected)/i);
});

test("markdown matrix includes expectations and status counts", () => {
  const markdown = renderActOutcomeMatrixMarkdown(summary([
    result(),
    result({ engine: "alfa", status: "notReported", outcome: null })
  ]));
  assert.match(markdown, /\| Fixture \| ACT rule \| Expected \| Review \|/);
  assert.match(markdown, /Expected failure, observed failure/);
  assert.match(markdown, /Status counts:/);
});

test("the ACT page warns when evidence is insufficient and never reports a percentage", () => {
  const html = renderActLabHtml({
    ...summary([
      result({ status: "target-unresolved", target: { status: "unresolved" } }),
      result({ engine: "alfa", status: "target-unresolved", target: { status: "unresolved" } })
    ]),
    status: "insufficient-evidence",
    evidenceStatusReason: "No fixture target could be resolved."
  });
  assert.match(html, /Status: insufficient-evidence/);
  assert.match(html, /No fixture target could be resolved/);
  assert.match(html, /does not produce an engine ranking/);
  assert.doesNotMatch(html, /\d+(?:\.\d+)?%\s+(?:pass|accuracy|coverage|of expected)/i);
});
