import test from "node:test";
import assert from "node:assert/strict";

import jsonld from "jsonld";
import { readFileSync } from "node:fs";

import {
  DEFAULT_MAX_EARL_ASSERTIONS,
  EARL_EXPORT_SCHEMA_VERSION,
  EARL_JSONLD_CONTEXT,
  EARL_OUTCOME_IRI,
  EarlExportError,
  buildEarlExport
} from "../../scanner/earl-export.mjs";
import { makeSyntheticEarlInput } from "../fixtures/earl-export/synthetic-scan.mjs";
import { redactStringsDeep } from "../../scanner/redact-secrets.mjs";

const EARL_NS = "http://www.w3.org/ns/earl#";
const PTR_NS = "http://www.w3.org/2009/pointers#";
const OS_NS = "https://mgifford.github.io/open-scans/ns/earl#";

function build(overrides = {}) {
  const input = makeSyntheticEarlInput();
  return buildEarlExport({
    summary: input.summary,
    observations: input.observations,
    explicitOutcomes: input.explicitOutcomes,
    capture: input.capture,
    generatedAt: input.summary.scannedAt,
    maxAssertions: input.maxAssertions,
    synthetic: true,
    ...overrides
  });
}

function assertionsOf(earl) {
  return earl["@graph"].filter((node) => node["@type"] === "earl:Assertion");
}

function assertionForObservation(earl, observationId) {
  return assertionsOf(earl).find((node) => node["os:observationId"] === observationId);
}

test("EARL context is pinned locally and uses the official namespaces", () => {
  assert.equal(EARL_JSONLD_CONTEXT.earl, "http://www.w3.org/ns/earl#");
  assert.equal(EARL_JSONLD_CONTEXT.ptr, "http://www.w3.org/2009/pointers#");
  assert.equal(EARL_JSONLD_CONTEXT.os, OS_NS);
  assert.equal(EARL_EXPORT_SCHEMA_VERSION, "open-scans-earl/1");
  assert.equal(DEFAULT_MAX_EARL_ASSERTIONS, 10000);
});

test("builds explicit failure, pass, cantTell, inapplicable and untested assertions", () => {
  const result = build();
  const assertions = assertionsOf(result.earl);

  assert.equal(assertions.length, 14);
  assert.deepEqual(result.coverage.counts.assertionsByOutcome, {
    failed: 8,
    passed: 3,
    cantTell: 1,
    inapplicable: 1,
    untested: 1
  });
  assert.equal(result.coverage.status, "complete");
  assert.equal(result.coverage.synthetic, true);
  assert.equal(result.coverage.counts.assertions, assertions.length);
  assert.equal(result.evidence.counts.captured, 6);
  assert.equal(result.evidence.counts.exported, 6);
  assert.equal(result.evidence.outcomes.length, 6);

  for (const assertion of assertions) {
    assert.ok(assertion["@id"].startsWith("urn:open-scans:assertion:"));
    assert.ok(assertion["earl:assertedBy"]["@id"].startsWith("urn:open-scans:tool:"));
    assert.ok(assertion["earl:subject"]["@id"].startsWith("https://example.invalid/"));
    assert.ok(assertion["earl:test"]["@id"].startsWith("urn:open-scans:test:"));
    assert.equal(assertion["earl:mode"]["@id"], "earl:automatic");
    assert.ok(Object.values(EARL_OUTCOME_IRI).includes(assertion["earl:result"]["earl:outcome"]["@id"]));
  }

  const explicitPass = assertions.find((node) =>
    node["os:sourceType"] === "explicit-outcome" && node["os:nativeRuleId"] === "image-alt");
  assert.equal(explicitPass["earl:result"]["earl:outcome"]["@id"], "earl:passed");
  assert.equal(explicitPass["os:resolution"], "resolved");

  const failure = assertionForObservation(result.earl, "obs-axe-failure-button-name-light");
  assert.equal(failure["earl:result"]["earl:info"], "Button has no accessible name.");
  assert.equal(failure["earl:result"]["earl:outcome"]["@id"], "earl:failed");
  assert.equal(failure["earl:result"]["earl:pointer"]["ptr:expression"], "/html[1]/body[1]/button[1]");
  assert.equal(failure["os:rawEvidenceRef"], "report.json#/results/0/axe/failures/obs-axe-failure-button-name-light");
  assert.ok(failure["os:legacyFingerprint"].startsWith("synthetic-legacy-"));
  assert.equal(failure["os:resolution"], "resolved");
});

test("never turns an advisory observation into a pass or failure assertion", () => {
  const result = build();
  const input = makeSyntheticEarlInput();
  const advisoryIds = input.observations.observations
    .filter((entry) => entry.outcome === "advisory")
    .map((entry) => entry.observationId);
  assert.deepEqual(advisoryIds, ["obs-axe-advisory"]);
  assert.equal(assertionsOf(result.earl).some((node) => node["os:observationId"] === "obs-axe-advisory"), false);
  assert.equal(result.coverage.counts.advisoryObservationsNotMapped, 1);
  assert.equal(result.coverage.counts.observationsExported, 8);
  assert.equal(result.coverage.reconciliation.advisoryOutcomeIsNotMappedToPassOrFailure, true);
});

test("keeps engines, distinct same-selector targets and colour schemes separate", () => {
  const result = build();
  const assertions = assertionsOf(result.earl);

  const axeTarget = assertionForObservation(result.earl, "obs-axe-failure-button-name-light");
  const alfaTarget = assertionForObservation(result.earl, "obs-alfa-failure-same-target");
  assert.equal(axeTarget["os:resolvedTargetId"], alfaTarget["os:resolvedTargetId"]);
  assert.notEqual(axeTarget["@id"], alfaTarget["@id"]);
  assert.notEqual(axeTarget["earl:assertedBy"]["@id"], alfaTarget["earl:assertedBy"]["@id"]);
  assert.equal(assertions.filter((node) => node["os:resolvedTargetId"] === axeTarget["os:resolvedTargetId"]).length >= 2, true);

  const sameSelectorOne = assertionForObservation(result.earl, "obs-axe-same-selector-target-one");
  const sameSelectorTwo = assertionForObservation(result.earl, "obs-axe-same-selector-target-two");
  assert.equal(sameSelectorOne["earl:result"]["earl:pointer"]["ptr:expression"], "img");
  assert.equal(sameSelectorTwo["earl:result"]["earl:pointer"]["ptr:expression"], "img");
  assert.notEqual(sameSelectorOne["os:resolvedTargetId"], sameSelectorTwo["os:resolvedTargetId"]);
  assert.notEqual(sameSelectorOne["@id"], sameSelectorTwo["@id"]);
  assert.notEqual(sameSelectorOne["os:documentHash"], sameSelectorTwo["os:documentHash"]);

  const light = assertionForObservation(result.earl, "obs-axe-failure-button-name-light");
  const dark = assertionForObservation(result.earl, "obs-axe-failure-button-name-dark");
  assert.equal(light["os:colorScheme"], "light");
  assert.equal(dark["os:colorScheme"], "dark");
  assert.notEqual(light["@id"], dark["@id"]);
  assert.equal(light["os:resolvedTargetId"], dark["os:resolvedTargetId"]);
});

test("retains uncertainty for unresolved targets instead of inventing a target or pass", () => {
  const result = build();
  const unresolved = assertionForObservation(result.earl, "obs-axe-unresolved");
  assert.equal(unresolved["os:resolution"], "unresolved");
  assert.equal(unresolved["os:resolvedTargetId"], undefined);
  assert.equal(unresolved["os:targetCandidates"], undefined);
  assert.equal(unresolved["os:ambiguity"], "missing-locator");
  assert.equal(unresolved["earl:result"]["earl:outcome"]["@id"], "earl:failed");
  assert.equal(unresolved["earl:result"]["earl:pointer"]["os:resolution"], "unresolved");
  assert.equal(result.coverage.counts.targets.unresolved, 1);
});

test("counts-only aggregates create zero named pass assertions and are reconciled", () => {
  const result = build();
  const accesslintAssertions = assertionsOf(result.earl).filter((node) =>
    node["earl:assertedBy"]["@id"].includes(":accesslint:"));
  assert.equal(accesslintAssertions.length, 0);
  const passedAssertions = assertionsOf(result.earl).filter((node) =>
    node["earl:result"]["earl:outcome"]["@id"] === "earl:passed");
  assert.equal(passedAssertions.some((node) => node["earl:assertedBy"]["@id"].includes(":accesslint:")), false);
  assert.equal(result.coverage.engines.perEngine.accesslint.captureMode, "aggregate-only");
  assert.deepEqual(result.coverage.engines.perEngine.accesslint.aggregateOnly, { passed: 3 });
  assert.equal(result.coverage.counts.aggregateOnlyTotal.passed, 3);
  assert.match(
    result.coverage.engines.perEngine.accesslint.differenceReasons.join(" "),
    /aggregate-only count/
  );

  for (const [engine, info] of Object.entries(result.coverage.engines.perEngine)) {
    assert.ok(info.nativeCounts, `${engine} should have native counts`);
    for (const outcome of ["passed", "failed", "cantTell", "inapplicable"]) {
      assert.equal(
        (info.assertedCounts[outcome] ?? 0)
          + (info.omittedByAssertionCap[outcome] ?? 0)
          + (info.aggregateOnly[outcome] ?? 0),
        info.nativeCounts[outcome] ?? 0,
        `${engine}/${outcome} should reconcile to the native count`
      );
    }
  }
  assert.equal(result.coverage.reconciliation.everyAssertionHasSource, true);
  assert.equal(result.coverage.reconciliation.everyAssertionHasOutcome, true);
  assert.equal(result.coverage.reconciliation.sourceObservationIdsPresentInAssertions, true);
  assert.equal(result.coverage.reconciliation.explicitOutcomeIdsPresentInAssertions, true);
  assert.equal(result.coverage.reconciliation.observationsAccountedFor, true);
  assert.equal(result.coverage.reconciliation.explicitOutcomesAccountedFor, true);

  for (const evidenceRow of result.evidence.outcomes) {
    const matching = assertionsOf(result.earl).filter((node) => node["os:explicitOutcomeId"] === evidenceRow.outcomeId);
    assert.equal(matching.length, 1);
    assert.equal(matching[0]["os:rawEvidenceRef"], evidenceRow.evidenceRef);
    assert.equal(matching[0]["earl:result"]["earl:outcome"]["@id"], EARL_OUTCOME_IRI[evidenceRow.outcome]);
  }
});

test("an independent JSON-LD decoder reads expanded terms, IDs, relationships, outcomes and pointers offline", async () => {
  const result = build();
  let documentLoaderCalls = 0;
  const expanded = await jsonld.expand(result.earl, {
    documentLoader: async (url) => {
      documentLoaderCalls += 1;
      throw new Error(`Unexpected remote context/document fetch: ${url}`);
    }
  });
  assert.equal(documentLoaderCalls, 0, "the embedded local context must not trigger a network fetch");

  const expandedAssertions = expanded.filter((node) =>
    Array.isArray(node["@type"]) && node["@type"].includes(`${EARL_NS}Assertion`));
  assert.equal(expandedAssertions.length, 14);

  const failedNode = expandedAssertions.find((node) =>
    (node[`${OS_NS}observationId`] ?? []).some((value) => value["@value"] === "obs-axe-failure-button-name-light"));
  assert.ok(failedNode, "expected an expanded assertion for the first axe failure");
  assert.ok(failedNode[`${EARL_NS}assertedBy`][0]["@id"].startsWith("urn:open-scans:tool:axe:"));
  assert.equal(failedNode[`${EARL_NS}subject`][0]["@id"], "https://example.invalid/form");
  assert.equal(failedNode[`${EARL_NS}mode`][0]["@id"], `${EARL_NS}automatic`);
  assert.equal(failedNode[`${EARL_NS}test`][0]["@id"], "urn:open-scans:test:axe:button-name");
  const resultNode = failedNode[`${EARL_NS}result`][0];
  assert.equal(resultNode[`${EARL_NS}outcome`][0]["@id"], `${EARL_NS}failed`);
  assert.equal(resultNode[`${EARL_NS}info`][0]["@value"], "Button has no accessible name.");
  const pointerNode = resultNode[`${EARL_NS}pointer`][0];
  assert.equal(pointerNode[`${PTR_NS}expression`][0]["@value"], "/html[1]/body[1]/button[1]");
  assert.equal(pointerNode[`${PTR_NS}reference`][0]["@id"], "https://example.invalid/form");
  assert.equal(
    failedNode[`${OS_NS}rawEvidenceRef`][0]["@value"],
    "report.json#/results/0/axe/failures/obs-axe-failure-button-name-light"
  );

  const outcomeVocabulary = new Set(Object.values(EARL_OUTCOME_IRI).map((iri) => iri.replace(/^earl:/, `${EARL_NS}`)));
  for (const node of expandedAssertions) {
    const outcome = node[`${EARL_NS}result`][0][`${EARL_NS}outcome`][0]["@id"];
    assert.ok(outcomeVocabulary.has(outcome), `unexpected outcome ${outcome}`);
  }

  const testedRuleNodes = expanded.filter((node) =>
    node[`${OS_NS}nativeRuleId`] && node[`${EARL_NS}assertedBy`] === undefined);
  assert.ok(testedRuleNodes.length > 0, "test criterion nodes should use the EARL test vocabulary, not assertions");
});

test("ACT mappings are evidence-linked: verified is separate, candidate is not equivalence", () => {
  const result = build();
  const testNodes = result.earl["@graph"].filter((node) => Array.isArray(node["@type"])
    && node["@type"].includes("earl:TestCriterion"));
  const verified = testNodes.find((node) => node["os:nativeRuleId"] === "button-name" && node["os:engineId"] === "axe");
  assert.ok(verified["os:verifiedActMappings"]?.length > 0);
  assert.ok(verified["os:verifiedActMappings"].some((entry) => entry["os:mappingEvidence"] === "verified"));
  assert.ok(verified["os:verifiedActMappings"].some((entry) => entry["os:versionAligned"] === false));
  assert.equal(verified["os:actMappingStatus"], "verified");

  const candidate = testNodes.find((node) => node["os:nativeRuleId"] === "color-contrast" && node["os:engineId"] === "axe");
  assert.equal(candidate["os:verifiedActMappings"], undefined);
  assert.equal(candidate["os:candidateActMappings"].length, 1);
  assert.equal(candidate["os:candidateActMappings"][0]["os:equivalenceAsserted"], false);

  const unmapped = testNodes.find((node) => node["os:nativeRuleId"] === "region");
  assert.equal(unmapped["os:actMappingStatus"], "unmapped");
  assert.equal(unmapped["os:verifiedActMappings"], undefined);
  assert.equal(unmapped["os:candidateActMappings"], undefined);
});

test("valid empty graph, unsupported source and engine failure are different states", async () => {
  const emptyObservations = structuredClone(makeSyntheticEarlInput().observations);
  emptyObservations.observations = [];
  const emptySummary = structuredClone(makeSyntheticEarlInput().summary);
  for (const result of emptySummary.results) {
    for (const engine of ["axe", "alfa", "accesslint", "sa11y"]) {
      result[engine].counts = { passed: 0, failed: 0, cantTell: 0, inapplicable: 0 };
      if (engine === "sa11y") result[engine].counts.warnings = 0;
    }
  }
  const empty = buildEarlExport({
    summary: emptySummary,
    observations: emptyObservations,
    explicitOutcomes: [],
    capture: { axe: "captured", alfa: "captured", accesslint: "aggregate-only", sa11y: "captured" },
    generatedAt: emptySummary.scannedAt
  });
  assert.equal(empty.coverage.status, "empty");
  assert.equal(assertionsOf(empty.earl).length, 0);
  await jsonld.expand(empty.earl);

  assert.throws(
    () => buildEarlExport({
      summary: {},
      observations: { schemaVersion: "a11y-observation/999", observations: [] }
    }),
    (error) => error instanceof EarlExportError && error.code === "unsupported-source"
  );

  const failedObservations = structuredClone(makeSyntheticEarlInput().observations);
  failedObservations.observations = [];
  failedObservations.scan.enginesRequested = ["axe"];
  failedObservations.scan.engineExecution = {
    axe: { status: "failed", error: "Synthetic browser launch failure", executedRuns: 0, failedRuns: 1 }
  };
  const failedSummary = {
    issueNumber: 9999,
    scannedAt: makeSyntheticEarlInput().summary.scannedAt,
    engines: ["axe"],
    scanContext: makeSyntheticEarlInput().summary.scanContext,
    totalSubmitted: 1,
    acceptedCount: 1,
    scannedCount: 1,
    rejectedCount: 0,
    skippedDueToTimeout: 1,
    skippedDueToPageCap: 0,
    skippedDueToErrAborted: 0,
    engineVersions: { axe: "4.14.1" },
    engineExecution: failedObservations.scan.engineExecution,
    results: [{
      submittedUrl: makeSyntheticEarlInput().summary.results[0].submittedUrl,
      finalUrl: makeSyntheticEarlInput().summary.results[0].submittedUrl,
      error: null,
      axe: { executed: false, error: "Synthetic browser launch failure", counts: { passed: 0, failed: 0, cantTell: 0, inapplicable: 0 } }
    }]
  };
  const failed = buildEarlExport({
    summary: failedSummary,
    observations: failedObservations,
    explicitOutcomes: [],
    capture: { axe: "captured" }
  });
  assert.equal(failed.coverage.status, "partial");
  assert.equal(failed.coverage.engines.perEngine.axe.executionStatus, "failed");
  assert.equal(assertionsOf(failed.earl).length, 0);
  assert.ok(failed.coverage.statusReasons.some((reason) => reason.includes("axe: failed")));
  assert.ok(failed.coverage.statusReasons.some((reason) => reason.includes("skipped, rejected or capped")));
});

test("capping bounds assertions and documents every omitted source", () => {
  const full = build();
  const capped = build({ maxAssertions: 5 });
  assert.equal(capped.coverage.caps.maxAssertions, 5);
  assert.equal(capped.coverage.caps.truncated, true);
  assert.equal(capped.coverage.caps.exportedAssertions, 5);
  assert.equal(capped.coverage.caps.candidateAssertions, 14);
  assert.equal(capped.coverage.caps.omittedAssertions, 9);
  assert.equal(assertionsOf(capped.earl).length, 5);
  assert.equal(capped.coverage.status, "partial");
  assert.equal(capped.coverage.counts.explicitOutcomeAssertions, 0);
  assert.equal(capped.evidence.outcomes.length, 0);
  assert.equal(capped.coverage.counts.explicitOutcomeRecordsOmittedByCap, 6);
  const omittedTotal = Object.values(capped.coverage.caps.omittedByEngineOutcome)
    .flatMap((byOutcome) => Object.values(byOutcome))
    .reduce((sum, value) => sum + value, 0);
  assert.equal(omittedTotal, 9);
  assert.ok(capped.coverage.statusReasons.some((reason) => reason.includes("assertion cap")));

  const limitedEvidence = build({ maxAssertions: 10 });
  assert.equal(limitedEvidence.evidence.outcomes.length, 2);
  assert.equal(limitedEvidence.coverage.counts.explicitOutcomeAssertions, 2);
  assert.equal(limitedEvidence.coverage.caps.omittedAssertions, 4);
  assert.equal(limitedEvidence.coverage.status, "partial");
  assert.ok(limitedEvidence.coverage.caps.omittedByEngineOutcome.axe);
  assert.equal(full.coverage.caps.truncated, false);
});

test("a historical record without explicit detail is partial and creates no named passes", () => {
  const input = makeSyntheticEarlInput();
  const historical = buildEarlExport({
    summary: input.summary,
    observations: input.observations,
    generatedAt: input.summary.scannedAt
  });
  assert.equal(historical.coverage.status, "partial");
  assert.equal(assertionsOf(historical.earl).length, 8);
  assert.equal(assertionsOf(historical.earl).some((node) =>
    node["earl:result"]["earl:outcome"]["@id"] === "earl:passed"), false);
  assert.equal(historical.coverage.counts.assertionsByOutcome.passed, 0);
  assert.equal(historical.coverage.engines.perEngine.axe.captureMode, "not-collected");
  assert.equal(historical.coverage.engines.perEngine.axe.aggregateOnly.passed, 1);
  assert.equal(historical.coverage.engines.perEngine.axe.aggregateOnly.cantTell, 1);
  assert.equal(historical.coverage.engines.perEngine.axe.aggregateOnly.inapplicable, 1);
  assert.equal(historical.coverage.engines.perEngine.accesslint.aggregateOnly.passed, 3);
  assert.ok(historical.coverage.statusReasons.some((reason) => reason.includes("not collected")));
  assert.equal(historical.evidence.outcomes.length, 0);
  assert.equal(historical.coverage.reconciliation.advisoryOutcomeIsNotMappedToPassOrFailure, true);
});

test("the exporter is deterministic, reads no clock and does not mutate its inputs", () => {
  const input = makeSyntheticEarlInput();
  const summaryBefore = JSON.stringify(input.summary);
  const observationsBefore = JSON.stringify(input.observations);
  const explicitBefore = JSON.stringify(input.explicitOutcomes);

  const first = buildEarlExport({
    summary: input.summary,
    observations: input.observations,
    explicitOutcomes: input.explicitOutcomes,
    capture: input.capture,
    generatedAt: input.summary.scannedAt,
    synthetic: true
  });
  const second = buildEarlExport({
    summary: input.summary,
    observations: input.observations,
    explicitOutcomes: input.explicitOutcomes,
    capture: input.capture,
    generatedAt: input.summary.scannedAt,
    synthetic: true
  });

  assert.deepEqual(first, second);
  assert.equal(JSON.stringify(input.summary), summaryBefore);
  assert.equal(JSON.stringify(input.observations), observationsBefore);
  assert.equal(JSON.stringify(input.explicitOutcomes), explicitBefore);
  assert.equal(first.earl["@graph"].some((node) => "a11yPatternFingerprint" in node), false);
});

test("redaction is applied to export messages and pointers before publication", () => {
  const input = makeSyntheticEarlInput();
  const token = ["ghp", "0123456789abcdef0123456789abcdef0123"].join("_");
  input.observations.observations[0].message = `Leaked credential ${token} in a synthetic message`;
  input.explicitOutcomes[0].message = `Another synthetic credential ${token}`;
  const result = buildEarlExport({
    summary: input.summary,
    observations: input.observations,
    explicitOutcomes: input.explicitOutcomes,
    capture: input.capture,
    generatedAt: input.summary.scannedAt
  });
  const redaction = { changed: 0 };
  redactStringsDeep(result.earl, redaction);
  redactStringsDeep(result.coverage, redaction);
  redactStringsDeep(result.evidence, redaction);
  assert.ok(redaction.changed > 0);
  const serialized = JSON.stringify(result);
  assert.equal(serialized.includes(token), false);
  assert.match(serialized, /\[REDACTED:github-token\]/);
});

test("the committed synthetic example matches the fixture renderer", () => {
  const result = build();
  const base = "../../docs/examples/earl-export/";
  assert.deepEqual(JSON.parse(readFileSync(new URL(`${base}earl.jsonld`, import.meta.url), "utf8")), result.earl);
  assert.deepEqual(JSON.parse(readFileSync(new URL(`${base}earl-coverage.json`, import.meta.url), "utf8")), result.coverage);
  assert.deepEqual(JSON.parse(readFileSync(new URL(`${base}earl-evidence.json`, import.meta.url), "utf8")), result.evidence);
});

test("coverage requested engines come only from the scan request, not installed package versions", () => {
  const input = makeSyntheticEarlInput();
  const report = structuredClone(input.summary);
  const observations = structuredClone(input.observations);
  report.engines = ["axe"];
  report.engineVersions = { axe: "4.14.1", alfa: "0.84.2", equalAccess: "4.0.30", accesslint: "0.17.0", sa11y: "5.1.0" };
  report.engineExecution = { axe: report.engineExecution.axe };
  observations.scan.enginesRequested = ["axe"];
  observations.scan.engineVersions = report.engineVersions;
  observations.scan.engineExecution = report.engineExecution;
  observations.observations = observations.observations.filter((entry) => entry.engine?.name === "axe");
  for (const result of report.results) {
    delete result.alfa;
    delete result.equalAccess;
    delete result.accesslint;
    delete result.sa11y;
  }
  const result = buildEarlExport({
    summary: report,
    observations,
    explicitOutcomes: [],
    capture: { axe: "captured", alfa: "not-collected", equalAccess: "not-collected", accesslint: "aggregate-only", sa11y: "not-collected" },
    generatedAt: report.scannedAt
  });
  assert.deepEqual(result.coverage.engines.requested, ["axe"]);
  assert.deepEqual(Object.keys(result.coverage.engines.perEngine), ["axe"]);
  assert.equal(result.coverage.statusReasons.some((reason) => /^(alfa|equalAccess|accesslint|sa11y):/.test(reason)), false);
});

function withEqualAccessReviewItem() {
  const input = makeSyntheticEarlInput();
  const observation = structuredClone(input.observations.observations.find((entry) => entry.outcome === "failed"));
  observation.observationId = "equal-access-review-item";
  observation.engine.name = "equalAccess";
  observation.engine.ruleId = "style_color_misuse";
  observation.engine.originalOutcome = "potentialviolation";
  input.observations.observations.push(observation);
  input.summary.results[0].equalAccess = {
    executed: true,
    error: null,
    counts: { passed: 0, failed: 1, cantTell: 1, inapplicable: 0 }
  };
  return { input, observation };
}

test("a native review item the report counts as failed is asserted as cantTell", () => {
  const { input, observation } = withEqualAccessReviewItem();
  const result = build({ observations: input.observations, summary: input.summary });
  const assertion = assertionForObservation(result.earl, observation.observationId);
  assert.equal(assertion["earl:result"]["earl:outcome"]["@id"], "earl:cantTell");
  assert.equal(assertion["os:nativeOutcome"], "potentialviolation");
  const row = result.coverage.engines.perEngine.equalAccess;
  assert.equal(row.assertedCounts.failed, 0);
  assert.equal(row.reviewItemsAssertedAsCantTell, 1);
  assert.deepEqual(row.aggregateOnly, {});
  assert.equal(observation.outcome, "failed", "the source observation is not changed");
});

test("capture that leaves native results unnamed is partial, not captured or complete", () => {
  const { input } = withEqualAccessReviewItem();
  input.summary.results[0].equalAccess.counts.passed = 1200;
  const { coverage } = build({
    observations: input.observations,
    summary: input.summary,
    capture: { ...input.capture, equalAccess: "captured" }
  });
  assert.equal(coverage.engines.perEngine.equalAccess.captureMode, "partial");
  assert.equal(coverage.engines.perEngine.equalAccess.aggregateOnly.passed, 1200);
  assert.equal(coverage.status, "partial");
  assert.ok(coverage.statusReasons.some((reason) => /equalAccess: .*passed: 1200/.test(reason)));
});

test("a requested engine without any record stays visible in coverage", () => {
  const input = makeSyntheticEarlInput();
  input.observations.scan.enginesRequested = ["axe", "equalaccess"];
  delete input.observations.scan.engineExecution;
  delete input.summary.engineExecution;
  const { coverage } = build({ observations: input.observations, summary: input.summary });
  assert.ok(coverage.engines.requested.includes("equalAccess"));
  assert.equal(coverage.status, "partial");
});

test("ACT ids from older observations are kept, and the status matches the evidence", () => {
  const legacyBuild = (actRuleIds) => {
    const input = makeSyntheticEarlInput();
    const observation = input.observations.observations.find((entry) => entry.mapping.verifiedActRuleIds.length > 0);
    const ids = observation.mapping.verifiedActRuleIds;
    observation.actRuleIds = actRuleIds ?? ids;
    observation.mapping = { source: "scanner/data/act-registry.json", status: "mapped", verified: true, evidence: "verified" };
    input.observations.observations = [observation];
    const { earl } = build({ observations: input.observations, explicitOutcomes: [] });
    return { ids, node: earl["@graph"].find((entry) => entry["os:actMappingStatus"]) };
  };
  const { ids, node } = legacyBuild();
  assert.equal(node["os:actMappingStatus"], "verified");
  assert.deepEqual(node["os:verifiedActMappings"].map((entry) => entry["os:actRuleId"]), ids);
  const unknown = legacyBuild(["zzzzzz"]).node;
  assert.equal(unknown["os:actMappingStatus"], "unmapped");
  assert.equal(unknown["os:verifiedActMappings"], undefined);
  assert.deepEqual(unknown["os:unconfirmedActRuleIds"], ["zzzzzz"]);
});
