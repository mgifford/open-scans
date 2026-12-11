import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { buildReferenceComparison, loadReferenceData } from "../../scanner/goose-reference.mjs";
import {
  CONTROL_CELL_LABELS,
  buildConformingControlMatrix,
  renderControlMatrixHtml,
  renderControlMatrixMarkdown
} from "../../scanner/control-matrix.mjs";

const SITE = "https://mgifford.github.io/record-a-goose-sighting/";
const FIXTURE_DIR = new URL("../fixtures/goose-controls/", import.meta.url);
const fixture = (name) => JSON.parse(readFileSync(new URL(name, FIXTURE_DIR), "utf8"));

function loadReviewed() {
  const controls = structuredClone(fixture("controls.json"));
  for (const control of controls.controls) {
    control.reviewStatus.lifecycle = "reviewed";
    control.reviewStatus.dimensions.independentReview = "reviewed";
  }
  return loadReferenceData({
    defectManifest: fixture("defects.json"),
    fixtureManifest: fixture("fixtures.json"),
    provenance: fixture("provenance.json"),
    reviewIndex: fixture("reviews.json"),
    controlManifest: controls,
    siteRoot: SITE
  });
}

function observation(overrides = {}) {
  return {
    observationId: "obs-1",
    engine: { name: "axe", label: "axe", version: "4.14.0", ruleId: "image-alt" },
    outcome: "failed",
    nativeOutcome: "failed",
    kind: "reported-failure",
    url: `${SITE}resources/`,
    target: { nativeLocator: "#resources-hero-illustration", locatorType: "css", resolution: "resolved", matchedElements: 1 },
    actRuleIds: [],
    wcagSc: ["wcag111"],
    mapping: { status: "mapped", verified: true },
    testContext: { browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "light", contextKey: "chromium|1280x800|light" },
    message: "Images must have alternate text",
    rawEvidenceRef: "report.json#/results/0/axe/failures/0",
    ...overrides
  };
}

function build(observations, executions = [], { synthetic = false } = {}) {
  const data = loadReviewed();
  return buildReferenceComparison({
    reference: data.reference,
    expectations: data.expectations,
    observationsArtifact: {
      synthetic,
      provenance: synthetic ? { synthetic: true, note: "Fixture demonstration only." } : null,
      observations,
      executions,
      scan: {
        enginesRequested: ["sa11y", "axe", "equalAccess"],
        engineExecution: {
          axe: { status: "executed" },
          sa11y: { status: "executed" },
          equalAccess: { status: "unsupported" }
        }
      }
    }
  });
}

test("the matrix orders engines alphabetically and keeps every control", () => {
  const comparison = build([]);
  const matrix = comparison.controlMatrix;
  assert.deepEqual(matrix.engines, ["axe", "equalAccess", "sa11y"]);
  assert.equal(matrix.rows.length, 6);
  assert.equal(matrix.rows.every((row) => row.controlId), true);
  assert.deepEqual(matrix.engines, [...matrix.engines].sort((a, b) => a.localeCompare(b)));
});

test("multiple observations against one control are preserved as a mixed cell", () => {
  const comparison = build([
    observation({ observationId: "obs-a", message: "first message" }),
    observation({
      observationId: "obs-b",
      engine: { name: "axe", label: "axe", version: "4.14.0", ruleId: "image-alt" },
      wcagSc: ["wcag111"],
      message: "second message"
    })
  ]);
  const row = comparison.controlMatrix.rows.find((entry) => entry.controlId === "resources-decorative-goose");
  assert.equal(row.cells.axe.status, "mixed");
  assert.equal(row.cells.axe.comparisonIds.length, 2);
  assert.ok(row.cells.axe.statuses.includes("suspected-false-positive"));
});

test("not reported, unsupported and not executed keep distinct semantics", () => {
  const comparison = build([], [
    {
      engine: "axe",
      url: `${SITE}resources/`,
      status: "executed",
      targetReached: true,
      requiredStateEstablished: true,
      withinEngineScope: true,
      target: { type: "css", value: "#resources-hero-illustration" },
      testContext: { browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "light", contextKey: "chromium|1280x800|light" }
    },
    {
      engine: "equalAccess",
      url: `${SITE}resources/`,
      status: "unsupported",
      targetReached: false,
      withinEngineScope: false
    }
  ]);
  const row = comparison.controlMatrix.rows.find((entry) => entry.controlId === "resources-decorative-goose");
  assert.equal(row.cells.axe.statuses.includes("consistent-non-reporting"), true);
  assert.match(CONTROL_CELL_LABELS["consistent-non-reporting"], /Not reported/);
  assert.equal(row.cells.equalAccess.statuses.includes("unsupported"), true);
  assert.equal(row.cells.sa11y.statuses.includes("no-execution-evidence"), true);
  assert.notEqual(CONTROL_CELL_LABELS["not-reported"], "Passed");
  assert.notEqual(CONTROL_CELL_LABELS.unsupported, "Failed");
  assert.notEqual(CONTROL_CELL_LABELS["not-executed"], "Conforming");
});

test("an unsupported execution does not count a control as reached or evaluated", () => {
  const comparison = build([], [{
    engine: "axe",
    url: `${SITE}resources/`,
    status: "unsupported",
    targetReached: false,
    withinEngineScope: false
  }]);
  const row = comparison.controlMatrix.rows.find((entry) => entry.controlId === "resources-decorative-goose");
  assert.equal(row.reachable, false);
  assert.equal(row.evaluated, false);
  assert.equal(comparison.controlMatrix.counts.curatedControlsReached < 6, true);
});

test("the matrix links each evaluated cell to its comparison evidence", () => {
  const comparison = build([observation()]);
  const html = renderControlMatrixHtml(comparison.controlMatrix);
  assert.match(html, /href="#comparison-control-resources-decorative-goose-1-1-1-obs-1"/);
  assert.match(html, /<table>/);
  assert.match(html, /<caption>/);
  assert.match(html, /scope="col"/);
  assert.match(html, /scope="row"/);
  assert.match(html, /Engines are listed alphabetically; the order does not rank them/);
});

test("confirmed false positives are not presented as zero without review", () => {
  const comparison = build([]);
  const html = renderControlMatrixHtml(comparison.controlMatrix);
  assert.match(html, /Confirmed false positives<\/dt><dd>None established<\/dd>/);
  assert.doesNotMatch(html, /Confirmed false positives<\/dt><dd>0<\/dd>/);
  assert.match(html, /No false-positive conclusion has been independently established/);

  const markdown = renderControlMatrixMarkdown(comparison.controlMatrix);
  assert.match(markdown, /None established \(no independent review\)/);
  assert.doesNotMatch(markdown, /Confirmed false positives: 0/);
});

test("the reference report carries the prominent finding-volume explanation", async () => {
  const { renderReferenceComparisonDocument, renderReferenceComparisonHtml, renderReferenceComparisonMarkdown } =
    await import("../../scanner/goose-reference.mjs");
  const comparison = build([observation()]);
  const html = renderReferenceComparisonHtml(comparison);
  assert.match(html, /<h2 id="finding-volume-explanation-heading">Reporting more errors does not mean an accessibility engine is better\.<\/h2>/);
  assert.match(html, /Conforming controls and potential false positives/);
  assert.match(html, /Potential false positive/);
  assert.match(html, /Images must have alternate text/);
  assert.doesNotMatch(html, /Confirmed false positive<\/span>/);
  const doc = renderReferenceComparisonDocument(comparison);
  assert.match(doc, /<main id="main-content">/);
  assert.match(doc, /href="https:\/\/mgifford.github.io\/open-scans\/methodology.html"/);
  const markdown = renderReferenceComparisonMarkdown(comparison);
  assert.match(markdown, /Reporting more errors does not mean an accessibility engine is better\./);
  assert.match(markdown, /## Conforming controls and potential false positives/);
});

test("a synthetic observation artifact is labelled and cannot read as observed behaviour", async () => {
  const { renderReferenceComparisonHtml } = await import("../../scanner/goose-reference.mjs");
  const comparison = build([observation()], [], { synthetic: true });
  assert.equal(comparison.observationArtifact.synthetic, true);
  const html = renderReferenceComparisonHtml(comparison);
  assert.match(html, /Illustrative observations/);
  assert.match(html, /synthetic observation artifact/);
  assert.match(html, /Fixture demonstration only/);
});

test("actual observations and hypothetical illustrations remain separate", () => {
  const comparison = build([observation()]);
  const html = renderControlMatrixHtml(comparison.controlMatrix);
  assert.doesNotMatch(html, /Engine A|Engine B|Engine C/);
  assert.doesNotMatch(html, /hypothetical/i);
  assert.doesNotMatch(html, /leaderboard|best engine/i);
});
