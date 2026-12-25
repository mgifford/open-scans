import test from "node:test";
import assert from "node:assert/strict";

import { parseAlfaEarl } from "../../scanner/alfa-earl.mjs";
import { EARL_EXPLICIT_OUTCOMES, buildCaptureMapFromResults, collectExplicitOutcomes } from "../../scanner/earl-export.mjs";
import { normalizeSa11yOutcome } from "../../scanner/sa11y.mjs";
import { buildObservation } from "../../scanner/observations.mjs";
import { classifyEqualAccessExplicitOutcome, equalAccessNativeOutcome } from "../../scanner/run-scan.mjs";

const ALFA_RULE = "https://alfa.siteimprove.com/rules/sia-r66";

function alfaAssertion(outcome, extra = {}) {
  return {
    "@type": "earl:Assertion",
    "earl:mode": "earl:automatic",
    "earl:test": { "@id": extra.rule ?? ALFA_RULE },
    "earl:result": {
      "earl:outcome": { "@id": `earl:${outcome}` },
      ...(extra.xpath ? {
        "earl:pointer": { "@type": ["ptr:Pointer", "ptr:XPathPointer"], "ptr:expression": extra.xpath }
      } : {}),
      ...(extra.info ? { "earl:info": extra.info } : {})
    }
  };
}

test("ALFA parser retains explicit passed, cantTell and inapplicable pointer detail", () => {
  const parsed = parseAlfaEarl({
    "@graph": [
      alfaAssertion("passed", { xpath: "/html[1]/body[1]/img[1]", info: "Image has a name" }),
      alfaAssertion("failed", { xpath: "/html[1]/body[1]/p[1]", info: "Contrast is too low" }),
      alfaAssertion("cantTell", { xpath: "/html[1]/body[1]/a[1]", info: "Needs review" }),
      alfaAssertion("inapplicable", { rule: "https://alfa.siteimprove.com/rules/sia-r71" }),
      alfaAssertion("passed", { rule: "https://alfa.siteimprove.com/rules/sia-r10", xpath: "/html[1]/body[1]/main[1]" })
    ]
  });

  assert.deepEqual(parsed.counts, { passed: 2, failed: 1, cantTell: 1, inapplicable: 1 });
  assert.equal(parsed.failures.length, 1);
  assert.equal(parsed.failures[0].xpath, "/html[1]/body[1]/p[1]");
  assert.equal(parsed.outcomes.length, 5);
  assert.deepEqual(parsed.outcomes.map((entry) => entry.outcome).sort(), ["cantTell", "failed", "inapplicable", "passed", "passed"]);
  const passed = parsed.outcomes.find((entry) => entry.outcome === "passed");
  assert.equal(passed.xpath, "/html[1]/body[1]/img[1]");
  assert.equal(passed.message, "Image has a name");
  const inapplicable = parsed.outcomes.find((entry) => entry.outcome === "inapplicable");
  assert.equal(inapplicable.rule, "https://alfa.siteimprove.com/rules/sia-r71");
  assert.equal(inapplicable.xpath, null);
});

test("Sa11y retains explicit good-element detail only for an opt-in capture", () => {
  const outcome = {
    results: [
      {
        test: "MISSING_ALT",
        type: "error",
        message: "Image is missing alt text",
        xpath: "/html[1]/body[1]/img[1]",
        selector: "img",
        elementId: "",
        html: "<img>"
      },
      {
        test: "IMG_ALT",
        type: "good",
        message: "Image has alt text",
        xpath: "/html[1]/body[1]/img[2]",
        selector: "img",
        elementId: "hero",
        html: "<img alt=\"Hero\">"
      },
      {
        test: "HEADING_EMPTY",
        type: "warning",
        message: "Empty heading",
        xpath: "/html[1]/body[1]/h2[1]",
        selector: "h2",
        elementId: "",
        html: "<h2></h2>"
      },
      {
        test: "NO_ELEMENT",
        type: "good",
        message: "Page-level good result without an element",
        xpath: null,
        selector: null,
        elementId: null,
        html: null
      }
    ]
  };

  const defaultResult = normalizeSa11yOutcome(outcome, { version: "5.1.0" });
  assert.equal(defaultResult[EARL_EXPLICIT_OUTCOMES], undefined);
  assert.equal(defaultResult.counts.passed, 1);
  assert.equal(defaultResult.counts.failed, 1);
  assert.equal(defaultResult.counts.warnings, 1);

  const captured = normalizeSa11yOutcome(outcome, {
    version: "5.1.0",
    configuration: { checkRoot: "body" },
    captureExplicitOutcomes: true,
    colorScheme: "light"
  });
  assert.equal(captured[EARL_EXPLICIT_OUTCOMES].length, 1);
  assert.deepEqual(captured[EARL_EXPLICIT_OUTCOMES][0], {
    outcome: "passed",
    rule: "IMG_ALT",
    xpath: "/html[1]/body[1]/img[2]",
    selector: "img",
    message: "Image has alt text",
    standardsReferences: [],
    colorScheme: "light"
  });
  assert.equal(JSON.stringify(captured).includes("IMG_ALT"), true, "failure/rules stay in the ordinary result");
  assert.equal(JSON.stringify(captured).includes("explicitOutcomes"), false, "capture is not added to serialized report JSON");
});

test("Equal Access maps explicit outcomes and leaves recommendations advisory", () => {
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "pass", value: ["VIOLATION", "PASS"] }), "passed");
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "potentialviolation", value: ["VIOLATION", "POTENTIAL"] }), "cantTell");
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "manual", value: ["VIOLATION", "MANUAL"] }), "cantTell");
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "ignored", value: ["VIOLATION", "PASS"] }), "inapplicable");
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "recommendation", value: ["RECOMMENDATION", "PASS"] }), null);
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "potentialrecommendation", value: ["RECOMMENDATION", "POTENTIAL"] }), null);
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "pass", value: ["INFORMATION", "PASS"] }), null);
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "pass", value: ["VIOLATION", "FAIL"] }), "passed");
  assert.equal(classifyEqualAccessExplicitOutcome({ level: "something-new", value: ["VIOLATION", "UNKNOWN"] }), null);
});

test("Equal Access review rows keep their native level without changing the ordinary outcome", () => {
  assert.equal(equalAccessNativeOutcome({ level: "violation", value: ["VIOLATION", "FAIL"] }), "failed");
  assert.equal(equalAccessNativeOutcome({ level: "manual", value: ["VIOLATION", "MANUAL"] }), "manual");
  const failure = { rule: "style_color_misuse", xpath: "/html[1]", message: "Verify color use" };
  const options = { engine: "equalAccess", url: "https://example.invalid/", scanContext: {}, rawEvidenceRef: "x" };
  const nativeOutcome = equalAccessNativeOutcome({ level: "potentialviolation", value: ["VIOLATION", "POTENTIAL"] });
  const before = buildObservation({ ...options, failure });
  const after = buildObservation({ ...options, failure: { ...failure, nativeOutcome } });
  assert.equal(after.engine.originalOutcome, "potentialviolation");
  assert.equal(after.outcome, before.outcome);
  assert.equal(after.observationId, before.observationId);
});

test("collectExplicitOutcomes reads the in-memory symbol and resolves the explicit target", () => {
  const result = {
    submittedUrl: "https://example.invalid/form",
    finalUrl: "https://example.invalid/form",
    scanContext: { browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "light" },
    axe: {
      renderedHtml: "<!doctype html><html><body><img src=\"x\"></body></html>",
      [EARL_EXPLICIT_OUTCOMES]: [{
        outcome: "passed",
        rule: "image-alt",
        xpath: "img",
        message: "Image has a name",
        colorScheme: "light"
      }]
    }
  };
  assert.equal(JSON.stringify(result).includes("image-alt"), false, "symbol capture is not serialized");

  const [explicit] = collectExplicitOutcomes([result], { engineVersions: { axe: "4.14.1" } });
  assert.equal(explicit.outcome, "passed");
  assert.equal(explicit.engine, "axe");
  assert.equal(explicit.engineVersion, "4.14.1");
  assert.equal(explicit.ruleId, "image-alt");
  assert.equal(explicit.locator, "img");
  assert.equal(explicit.locatorType, "css");
  assert.equal(explicit.resolution, "resolved");
  assert.match(explicit.resolvedTargetId, /^dom:v1:/);
  assert.equal(explicit.documentSnapshotAvailable, true);
  assert.equal(explicit.sourceEvidenceRef, "report.json#/results/0/axe");
  assert.equal(explicit.contextKey, "chromium|1280x800|light");
});

test("capture coverage reports partial or missing explicit detail honestly", () => {
  const results = [
    { axe: { executed: true, [EARL_EXPLICIT_OUTCOMES]: [] } },
    { axe: { executed: true } },
    { alfa: { executed: false, error: "Synthetic failure" } }
  ];
  const map = buildCaptureMapFromResults(results);
  assert.equal(map.axe, "partial");
  assert.equal(map.accesslint, "aggregate-only");
  assert.equal(map.alfa, "not-collected");
  assert.equal(map.sa11y, "not-collected");

  const off = buildCaptureMapFromResults(results, { exportRequested: false });
  assert.equal(off.axe, "not-collected");
});
