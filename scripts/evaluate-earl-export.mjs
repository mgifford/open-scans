#!/usr/bin/env node
/**
 * Independent EARL export evaluator.
 *
 * Reads only published artifact files and the source report/observations. It
 * uses the installed JSON-LD library with a document loader that throws on any
 * remote fetch, then expands the graph and reconciles it with the source
 * observation records. It intentionally does not import the exporter module or
 * reuse its assertions.
 *
 * Usage:
 *   node scripts/evaluate-earl-export.mjs \
 *     --source-dir=reports/issues/issue-521/<stamp> \
 *     --artifact-dir=/tmp/open-scans-eval-xxxx
 */
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import jsonld from "jsonld";

const EARL = "http://www.w3.org/ns/earl#";
const DCT = "http://purl.org/dc/terms/";
const PTR = "http://www.w3.org/2009/pointers#";
const OS = "https://mgifford.github.io/open-scans/ns/earl#";
const OUTCOMES = new Set(["failed", "passed", "cantTell", "inapplicable", "untested"].map((key) => `${EARL}${key}`));
const ALL_ENGINES = ["axe", "alfa", "equalAccess", "accesslint", "sa11y"];
const ENGINE_ALIASES = { equalaccess: "equalAccess", accesslint: "accesslint", sa11y: "sa11y", qualweb: "qualweb", alfa: "alfa", axe: "axe" };

export function resolveEvaluationArgs(argv = process.argv.slice(2)) {
  let sourceDir = null;
  let artifactDir = null;
  let json = false;
  for (const raw of argv) {
    const value = String(raw);
    if (value.startsWith("--source-dir=")) sourceDir = value.slice("--source-dir=".length) || null;
    else if (value.startsWith("--artifact-dir=")) artifactDir = value.slice("--artifact-dir=".length) || null;
    else if (value === "--json") json = true;
  }
  return { sourceDir, artifactDir, json };
}

function readJson(path, label) {
  if (!existsSync(path)) throw new Error(`${label} is missing: ${path}`);
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`${label} could not be parsed: ${error.message}`);
  }
}

function firstValue(node, property) {
  return Array.isArray(node?.[property]) ? node[property][0] : undefined;
}

function literal(node, property) {
  return firstValue(node, property)?.["@value"];
}

function iri(node, property) {
  return firstValue(node, property)?.["@id"];
}

/** Native levels that ask for review; EARL must not state them as failures. */
const REVIEW_OUTCOMES = new Set(["potentialviolation", "manual"]);

function expectedObservationOutcome(observation) {
  if (observation.outcome === "failed" && REVIEW_OUTCOMES.has(observation.engine?.originalOutcome)) return "cantTell";
  return observation.outcome;
}

function expectedEngines(report, observations) {
  const raw = Array.isArray(report?.engines) ? report.engines : [];
  const out = [];
  for (const entry of raw) {
    if (entry === "all") out.push(...ALL_ENGINES);
    else out.push(ENGINE_ALIASES[String(entry).toLowerCase()] ?? String(entry));
  }
  // "all" has meant different engine sets over time. The stored execution
  // record says which engines that scan actually asked for.
  if (raw.includes("all")) {
    for (const engine of Object.keys(observations?.scan?.engineExecution ?? {})) {
      out.push(ENGINE_ALIASES[engine.toLowerCase()] ?? engine);
    }
  }
  return [...new Set(out)];
}

function nonzeroEngineOutcomes(counts) {
  if (!counts || typeof counts !== "object") return false;
  return ["passed", "failed", "cantTell", "inapplicable"].some((key) => Number(counts[key]) > 0);
}

function sourceFingerprint(observation) {
  return {
    legacy: observation?.fingerprints?.legacy ?? null,
    occurrence: observation?.fingerprints?.occurrence?.value ?? null,
    occurrenceDisplay: observation?.fingerprints?.occurrence?.displayId ?? null,
    pattern: observation?.fingerprints?.pattern?.value ?? null,
    patternDisplay: observation?.fingerprints?.pattern?.displayId ?? null
  };
}

/**
 * Evaluate an EARL export directory against its stored report and observations.
 *
 * @returns {Promise<object>} evaluation result with passed/failed checks
 */
export async function evaluateEarlExport({ sourceDir, artifactDir }) {
  const source = resolve(sourceDir);
  const artifacts = resolve(artifactDir);
  const report = readJson(join(source, "report.json"), "report.json");
  const observations = readJson(join(source, "observations.json"), "observations.json");
  const earl = readJson(join(artifacts, "earl.jsonld"), "earl.jsonld");
  const coverage = readJson(join(artifacts, "earl-coverage.json"), "earl-coverage.json");
  const evidence = readJson(join(artifacts, "earl-evidence.json"), "earl-evidence.json");

  const passed = [];
  const failed = [];
  const warnings = [];
  const check = (name, ok, detail = null) => {
    if (ok) passed.push(name);
    else failed.push(detail === null ? { name } : { name, detail });
  };

  let loaderCalls = 0;
  const expanded = await jsonld.expand(earl, {
    documentLoader: async (url) => {
      loaderCalls += 1;
      throw new Error(`Remote context/document fetch attempted: ${url}`);
    }
  });
  check("jsonld expands without any remote fetch", loaderCalls === 0, { loaderCalls });
  check("jsonld expansion returns nodes", Array.isArray(expanded) && expanded.length > 0, { nodes: expanded.length });

  const expandedAssertions = expanded.filter((node) =>
    Array.isArray(node["@type"]) && node["@type"].includes(`${EARL}Assertion`));
  const assertionCount = coverage?.counts?.assertions;
  check("expanded assertion count equals coverage count", expandedAssertions.length === assertionCount, {
    expanded: expandedAssertions.length,
    coverage: assertionCount ?? null
  });

  const assertionsById = new Map();
  const observationIds = new Map();
  for (const assertion of expandedAssertions) {
    const id = assertion["@id"];
    if (!id || assertionsById.has(id)) {
      check(`unique assertion id ${id ?? "(missing)"}`, false);
      continue;
    }
    assertionsById.set(id, assertion);
    const observationId = literal(assertion, `${OS}observationId`);
    if (observationId) {
      const set = observationIds.get(observationId) ?? new Set();
      set.add(id);
      observationIds.set(observationId, set);
    }
  }

  const sourceObservationById = new Map(
    (observations.observations ?? []).map((observation) => [observation.observationId, observation])
  );
  const sourceExplicitById = new Map(
    (evidence.outcomes ?? []).map((entry) => [entry.outcomeId, entry])
  );
  const expectedSourceCount = observations.observations?.length ?? 0;
  check("coverage source observation count equals observations.json", coverage?.counts?.sourceObservations === expectedSourceCount, {
    coverage: coverage?.counts?.sourceObservations ?? null,
    observations: expectedSourceCount
  });
  const assertableObservationIds = [...sourceObservationById.entries()]
    .filter(([, observation]) => observation.outcome !== "advisory")
    .map(([id]) => id);
  // Observations are exported before explicit outcomes, so the cap alone
  // determines how many may be missing. It must be the reported number.
  const missingObservationIds = assertableObservationIds.filter((id) => !observationIds.has(id));
  const allowedMissing = Math.max(0, assertableObservationIds.length - (coverage?.caps?.maxAssertions ?? Infinity));
  check("every non-advisory source observation has one assertion or is a counted cap omission",
    [...observationIds.values()].every((ids) => ids.size === 1)
      && missingObservationIds.length === allowedMissing
      && missingObservationIds.length <= (coverage?.caps?.omittedAssertions ?? 0), {
      allowedMissing,
      missingCount: missingObservationIds.length,
      missing: missingObservationIds.slice(0, 10)
    });
  const explicitIds = new Map();
  for (const assertion of expandedAssertions) {
    const id = literal(assertion, `${OS}explicitOutcomeId`);
    if (!id) continue;
    const set = explicitIds.get(id) ?? new Set();
    set.add(assertion["@id"]);
    explicitIds.set(id, set);
  }
  check("every explicit outcome has one assertion", [...sourceExplicitById.keys()].every((id) => explicitIds.get(id)?.size === 1), {
    missing: [...sourceExplicitById.keys()].filter((id) => !explicitIds.has(id)).slice(0, 10)
  });
  const unknownObservationIds = [...observationIds.keys()].filter((id) => !id || !sourceObservationById.has(id));
  const unknownExplicitIds = [...explicitIds.keys()].filter((id) => !id || !sourceExplicitById.has(id));
  check("no assertion has an unknown or missing source id", unknownObservationIds.length === 0 && unknownExplicitIds.length === 0, {
    unknownObservationIds: unknownObservationIds.slice(0, 10),
    unknownExplicitIds: unknownExplicitIds.slice(0, 10)
  });

  const allowedOutcome = new Set(OUTCOMES);
  let sourcePointerMismatches = 0;
  let sourceContextMismatches = 0;
  let sourceTargetMismatches = 0;
  let sourceFingerprintMismatches = 0;
  let assertionsWithoutRequiredTerms = 0;

  for (const assertion of expandedAssertions) {
    const required = [`${EARL}assertedBy`, `${EARL}subject`, `${EARL}test`, `${EARL}mode`, `${EARL}result`];
    if (required.some((property) => !firstValue(assertion, property))) assertionsWithoutRequiredTerms += 1;
    const result = firstValue(assertion, `${EARL}result`);
    const outcome = iri(result ?? {}, `${EARL}outcome`);
    if (!allowedOutcome.has(outcome)) {
      check(`allowed outcome on ${assertion["@id"]}`, false, { outcome });
    }
    const observationId = literal(assertion, `${OS}observationId`);
    const observation = sourceObservationById.get(observationId);
    if (!observation) {
      const explicitId = literal(assertion, `${OS}explicitOutcomeId`);
      const explicit = sourceExplicitById.get(explicitId);
      if (!explicit) continue;
      const explicitEngine = explicit.engine ?? "";
      const explicitExpectedOutcome = {
        passed: `${EARL}passed`,
        cantTell: `${EARL}cantTell`,
        inapplicable: `${EARL}inapplicable`,
        untested: `${EARL}untested`,
        failed: `${EARL}failed`
      }[explicit.outcome];
      if (explicitExpectedOutcome && outcome !== explicitExpectedOutcome) {
        check(`explicit outcome matches source for ${explicitId}`, false, { expected: explicitExpectedOutcome, actual: outcome });
      }
      if (iri(assertion, `${EARL}subject`) !== explicit.url) {
        check(`subject matches explicit outcome ${explicitId}`, false);
      }
      if (iri(assertion, `${EARL}assertedBy`) !== `urn:open-scans:tool:${explicitEngine}:${encodeURIComponent(String(explicit.engineVersion ?? "unknown"))}`) {
        check(`assertor matches explicit outcome ${explicitId}`, false);
      }
      if (literal(assertion, `${OS}sourceType`) !== "explicit-outcome") {
        check(`explicit source type for ${explicitId}`, false);
      }
      if ((literal(assertion, `${OS}rawEvidenceRef`) ?? null) !== (explicit.evidenceRef ?? null)) {
        check(`explicit raw evidence ref for ${explicitId}`, false);
      }
      continue;
    }

    const sourceEngine = observation.engine?.name ?? "";
    const sourceVersion = observation.engine?.version ?? null;
    const expectedAssertor = `urn:open-scans:tool:${sourceEngine}:${encodeURIComponent(String(sourceVersion ?? "unknown"))}`;
    if (iri(assertion, `${EARL}assertedBy`) !== expectedAssertor) {
      check(`assertor matches source for ${observationId}`, false, {
        expected: expectedAssertor,
        actual: iri(assertion, `${EARL}assertedBy`)
      });
    }
    if (iri(assertion, `${EARL}subject`) !== observation.url) {
      check(`subject matches source for ${observationId}`, false, {
        expected: observation.url,
        actual: iri(assertion, `${EARL}subject`)
      });
    }
    const expectedTest = `urn:open-scans:test:${sourceEngine}:${encodeURIComponent(String(observation.engine?.ruleId ?? "unknown-rule"))}`;
    if (iri(assertion, `${EARL}test`) !== expectedTest) {
      check(`test matches source for ${observationId}`, false, { expected: expectedTest, actual: iri(assertion, `${EARL}test`) });
    }
    if (iri(assertion, `${EARL}mode`) !== `${EARL}automatic`) {
      check(`mode is automatic for ${observationId}`, false);
    }

    const sourceOutcome = expectedObservationOutcome(observation);
    const expectedOutcome = sourceOutcome === "failed" ? `${EARL}failed`
      : sourceOutcome === "cantTell" ? `${EARL}cantTell`
        : observation.outcome === "advisory" ? null : null;
    if (observation.outcome === "advisory") {
      if (outcome) check(`advisory observation is not asserted as ${observationId}`, false);
      continue;
    }
    if (expectedOutcome && outcome !== expectedOutcome) {
      check(`outcome matches source for ${observationId}`, false, { expected: expectedOutcome, actual: outcome });
    }

    if (literal(assertion, `${OS}colorScheme`) !== (observation.testContext?.colorScheme ?? undefined)) sourceContextMismatches += 1;
    const expectedDate = coverage?.scope?.scannedAt;
    if (expectedDate && literal(result ?? {}, `${DCT}date`) !== expectedDate) sourceContextMismatches += 1;
    const expectedInfo = observation.engine?.originalMessage ?? observation.message ?? null;
    if (expectedInfo !== null && literal(result ?? {}, `${EARL}info`) !== expectedInfo) sourceContextMismatches += 1;
    if (literal(assertion, `${OS}contextKey`) !== (observation.testContext?.contextKey ?? undefined)) sourceContextMismatches += 1;
    if (literal(assertion, `${OS}browser`) !== (observation.testContext?.browser ?? undefined)) sourceContextMismatches += 1;
    if (literal(assertion, `${OS}resolution`) !== observation.target?.resolution) sourceTargetMismatches += 1;
    if (literal(assertion, `${OS}resolutionMethod`) !== observation.target?.resolutionMethod) sourceTargetMismatches += 1;
    if ((literal(assertion, `${OS}resolvedTargetId`) ?? null) !== (observation.target?.resolvedTargetId ?? null)) sourceTargetMismatches += 1;
    if ((literal(assertion, `${OS}rawEvidenceRef`) ?? null) !== (observation.rawEvidenceRef ?? null)) sourceFingerprintMismatches += 1;
    const sourceFingerprints = sourceFingerprint(observation);
    if ((literal(assertion, `${OS}legacyFingerprint`) ?? null) !== sourceFingerprints.legacy) sourceFingerprintMismatches += 1;
    if ((literal(assertion, `${OS}occurrenceFingerprint`) ?? null) !== sourceFingerprints.occurrence) sourceFingerprintMismatches += 1;
    if ((literal(assertion, `${OS}patternFingerprint`) ?? null) !== sourceFingerprints.pattern) sourceFingerprintMismatches += 1;

    if (outcome === `${EARL}failed` || outcome === `${EARL}cantTell`) {
      const pointer = firstValue(result ?? {}, `${EARL}pointer`);
      if (observation.target?.locatorType === "xpath" || observation.target?.locatorType === "css") {
        if (!pointer) {
          sourcePointerMismatches += 1;
        } else {
          if (literal(pointer, `${PTR}expression`) !== observation.target?.nativeLocator) sourcePointerMismatches += 1;
          if (iri(pointer, `${PTR}reference`) !== observation.url) sourcePointerMismatches += 1;
        }
      } else if (pointer) {
        sourcePointerMismatches += 1;
      }
    }
  }

  check("every assertion has required EARL terms", assertionsWithoutRequiredTerms === 0, { assertionsWithoutRequiredTerms });
  check("source context matches every assertion", sourceContextMismatches === 0, { sourceContextMismatches });
  check("source target resolution matches every assertion", sourceTargetMismatches === 0, { sourceTargetMismatches });
  check("source fingerprints and raw refs match every assertion", sourceFingerprintMismatches === 0, { sourceFingerprintMismatches });
  check("source pointer matches every assertion", sourcePointerMismatches === 0, { sourcePointerMismatches });

  const expectedRequested = expectedEngines(report, observations);
  const actualRequested = coverage?.engines?.requested ?? [];
  check("coverage requested engines match the report request", [...new Set(actualRequested)].sort().join("|") === [...new Set(expectedRequested)].sort().join("|"), {
    expected: expectedRequested,
    actual: actualRequested
  });
  const perEngineKeys = Object.keys(coverage?.engines?.perEngine ?? {});
  check("coverage per-engine rows match the requested engines", perEngineKeys.sort().join("|") === [...new Set(expectedRequested)].sort().join("|"), {
    expected: expectedRequested,
    actual: perEngineKeys
  });

  const requestedSet = new Set(expectedRequested);
  const reasonEngineNames = [...new Set((coverage?.statusReasons ?? [])
    .map((reason) => String(reason).replace(/^engine execution problem: /, "").match(/^([^:\s]+):/)?.[1])
    .filter(Boolean))];
  const unrequestedReasonEngines = reasonEngineNames.filter((engine) => !requestedSet.has(engine));
  check("status reasons name only requested engines", unrequestedReasonEngines.length === 0, {
    unrequestedReasonEngines,
    statusReasons: coverage?.statusReasons ?? []
  });

  let aggregateReconciliationMismatches = 0;
  for (const [engine, row] of Object.entries(coverage?.engines?.perEngine ?? {})) {
    for (const outcome of ["passed", "failed", "cantTell", "inapplicable"]) {
      const total = (row.assertedCounts?.[outcome] ?? 0)
        + (row.omittedByAssertionCap?.[outcome] ?? 0)
        + (row.aggregateOnly?.[outcome] ?? 0)
        + (outcome === "failed" ? row.reviewItemsAssertedAsCantTell ?? 0 : 0);
      if (total !== (row.nativeCounts?.[outcome] ?? 0)) aggregateReconciliationMismatches += 1;
    }
  }
  check("per-engine native counts reconcile to assertions + omissions + aggregateOnly", aggregateReconciliationMismatches === 0, {
    aggregateReconciliationMismatches
  });

  const expectedOutcomeCounts = { failed: 0, passed: 0, cantTell: 0, inapplicable: 0, untested: 0 };
  for (const observation of observations.observations ?? []) {
    if (observation.outcome === "advisory" || !observationIds.has(observation.observationId)) continue;
    const outcome = expectedObservationOutcome(observation);
    expectedOutcomeCounts[outcome] = (expectedOutcomeCounts[outcome] ?? 0) + 1;
  }
  for (const entry of evidence.outcomes ?? []) {
    if (entry.outcome in expectedOutcomeCounts) expectedOutcomeCounts[entry.outcome] += 1;
  }
  check("coverage assertion outcome counts match source observations and explicit outcomes",
    Object.entries(expectedOutcomeCounts).every(([outcome, count]) =>
      (coverage?.counts?.assertionsByOutcome?.[outcome] ?? 0) === count), {
      expectedOutcomeCounts,
      actual: coverage?.counts?.assertionsByOutcome ?? null
    });

  const incompleteCapture = Object.entries(coverage?.engines?.perEngine ?? {})
    .filter(([, row]) => row.captureMode === "captured"
      && ["passed", "cantTell", "inapplicable"].some((outcome) => (row.aggregateOnly?.[outcome] ?? 0) > 0))
    .map(([engine]) => engine);
  check("no engine is marked captured while it has unnamed results", incompleteCapture.length === 0, { incompleteCapture });

  const anyHistoryPass = Object.values(coverage?.engines?.perEngine ?? {})
    .some((row) => (row.nativeCounts?.passed ?? 0) > 0 || (row.nativeCounts?.cantTell ?? 0) > 0 || (row.nativeCounts?.inapplicable ?? 0) > 0);
  if (anyHistoryPass && (coverage?.counts?.explicitOutcomeAssertions ?? 0) === 0) {
    check("historical export without explicit outcomes is not marked complete", coverage.status === "partial", { status: coverage.status });
  }
  if ((coverage?.counts?.explicitOutcomeAssertions ?? 0) === 0) {
    check("no named pass assertion is created for aggregate-only history",
      (coverage?.counts?.assertionsByOutcome?.passed ?? 0) === 0
        && expandedAssertions.every((node) => iri(firstValue(node, `${EARL}result`) ?? {}, `${EARL}outcome`) !== `${EARL}passed`),
      { passedCoverage: coverage?.counts?.assertionsByOutcome?.passed ?? null });
  }

  check("coverage reconciliation flags are all true", Object.entries(coverage?.reconciliation ?? {})
    .filter(([key]) => key !== "countDifferencePolicy" && key !== "advisoryOutcomeIsNotMappedToPassOrFailure")
    .every(([, value]) => value === true), {
    reconciliation: coverage?.reconciliation ?? null
  });
  check("evidence sidecar bounds and counts match its assertions",
    (evidence?.outcomes ?? []).length === explicitIds.size, {
      evidenceOutcomes: evidence?.outcomes?.length ?? null,
      assertionExplicitOutcomes: explicitIds.size
    });

  const files = {
    earl: readFileSync(join(artifacts, "earl.jsonld")).length,
    coverage: readFileSync(join(artifacts, "earl-coverage.json")).length,
    evidence: readFileSync(join(artifacts, "earl-evidence.json")).length
  };

  return {
    evaluatedAt: new Date().toISOString(),
    sourceDir: source,
    artifactDir: artifacts,
    source: {
      issueNumber: report.issueNumber ?? observations.issueNumber ?? null,
      scanTitle: report.scanTitle ?? observations.scanTitle ?? null,
      scannedAt: report.scannedAt ?? observations.scan?.scannedAt ?? null,
      requestedEngines: expectedRequested,
      observations: expectedSourceCount
    },
    artifactBytes: files,
    status: coverage.status,
    statusReasons: coverage.statusReasons ?? [],
    jsonld: {
      loaderCalls,
      expandedNodes: expanded.length,
      assertions: expandedAssertions.length
    },
    checks: { passed: passed.length, failed },
    warnings,
    result: failed.length === 0 ? "pass" : "fail"
  };
}

async function main() {
  const args = resolveEvaluationArgs();
  if (!args.sourceDir || !args.artifactDir) {
    console.error("Usage: node scripts/evaluate-earl-export.mjs --source-dir=<report-dir> --artifact-dir=<export-dir> [--json]");
    process.exit(1);
  }
  try {
    const result = await evaluateEarlExport(args);
    if (args.json) {
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.log(`EARL independent evaluation: ${result.result.toUpperCase()}`);
      console.log(`Source: ${result.sourceDir}`);
      console.log(`Artifacts: ${result.artifactDir}`);
      console.log(`Status: ${result.status}`);
      console.log(`Assertions: ${result.jsonld.assertions}; remote fetch calls: ${result.jsonld.loaderCalls}`);
      console.log(`Checks: ${result.checks.passed} passed, ${result.checks.failed.length} failed`);
      for (const failure of result.checks.failed) {
        console.log(`- FAIL ${failure.name}`);
        if (failure.detail) console.log(`  ${JSON.stringify(failure.detail)}`);
      }
    }
    if (result.result === "fail") process.exitCode = 1;
  } catch (error) {
    console.error(`EARL evaluation could not run: ${error.message}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
