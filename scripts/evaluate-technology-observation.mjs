#!/usr/bin/env node
/**
 * Independent technology-observation evaluator.
 *
 * Reads only the published artifact plus the source report/observations and
 * the repo-local catalogue/schema. It verifies references, counts, caps,
 * candidate-group denominators and privacy-sensitive fields without importing
 * the generator module.
 *
 * Usage:
 *   node scripts/evaluate-technology-observation.mjs \
 *     --source-dir=reports/issues/issue-521/<stamp> \
 *     --artifact-dir=/tmp/open-scans-eval-xxxx
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ALLOWED_STATUSES = new Set(["unknown", "associated", "candidate-component", "reproduced", "confirmed", "rejected"]);
const ALLOWED_CONFIDENCE = new Set(["unknown", "low", "medium", "high"]);
const ALLOWED_VERSION_STATUS = new Set(["observed", "inferred", "unknown", "conflicting"]);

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

function originOf(url) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

function unique(values) {
  return [...new Set(values)];
}

/**
 * @returns {Promise<object>} evaluation result with passed/failed checks
 */
export async function evaluateTechnologyObservation({ sourceDir, artifactDir }) {
  const source = resolve(sourceDir);
  const artifacts = resolve(artifactDir);
  const report = readJson(join(source, "report.json"), "report.json");
  const observations = readJson(join(source, "observations.json"), "observations.json");
  const artifact = readJson(join(artifacts, "technology-observations.json"), "technology-observations.json");
  const schema = readJson(new URL("../scanner/data/technology-observation.schema.json", import.meta.url).pathname, "technology-observation.schema.json");
  const catalogue = readJson(new URL("../scanner/data/technology-signatures.json", import.meta.url).pathname, "technology-signatures.json");

  const passed = [];
  const failed = [];
  const warnings = [];
  const check = (name, ok, detail = null) => {
    if (ok) passed.push(name);
    else failed.push(detail === null ? { name } : { name, detail });
  };

  for (const field of schema.required) {
    check(`schema-required top-level field ${field}`, Object.hasOwn(artifact, field));
  }
  check("schemaVersion matches", artifact.schemaVersion === schema.properties.schemaVersion.const, { actual: artifact.schemaVersion });
  const catalogueDigest = createHash("sha256").update(JSON.stringify(catalogue)).digest("hex");
  check("detector records the current catalogue version", artifact.detector?.signatureCatalogueVersion === `${catalogue.schemaVersion}@${catalogue.revision}`, {
    actual: artifact.detector?.signatureCatalogueVersion
  });
  check("detector records the current catalogue digest", artifact.detector?.signatureCatalogueDigest === catalogueDigest, {
    expected: catalogueDigest,
    actual: artifact.detector?.signatureCatalogueDigest
  });
  check("detector records no live work", artifact.detector?.networkRequests === 0
    && artifact.detector?.browserLaunches === 0
    && artifact.detector?.scriptInteraction === false
    && artifact.detector?.userOrDeviceFingerprinting === false);

  const catalogueTech = new Map(catalogue.technologies.map((entry) => [entry.id, entry]));
  const catalogueSignals = new Map();
  for (const technology of catalogue.technologies) {
    for (const signal of technology.signals ?? []) catalogueSignals.set(`${technology.id}:${signal.id}`, signal);
  }

  const exposures = artifact.pageExposures ?? [];
  const associations = artifact.observations ?? [];
  const evidence = artifact.safeEvidence ?? [];
  const sourceCandidates = artifact.sourceCandidates ?? [];
  const componentCandidates = artifact.componentCandidates ?? [];
  const hypotheses = artifact.sourceHypotheses ?? [];
  const groups = artifact.candidateGroups ?? [];

  const byId = (list, key) => new Map(list.map((entry) => [entry[key], entry]));
  const exposureById = byId(exposures, "technologyObservationId");
  const evidenceById = byId(evidence, "evidenceId");
  const sourceCandidateById = byId(sourceCandidates, "sourceCandidateId");
  const componentById = byId(componentCandidates, "componentCandidateId");
  const hypothesisById = byId(hypotheses, "hypothesisId");
  const observationById = byId(associations, "observationId");

  check("exposure ids are unique", exposureById.size === exposures.length);
  check("observation association ids are unique", observationById.size === associations.length);
  check("evidence ids are unique", evidenceById.size === evidence.length);
  check("source candidate ids are unique", sourceCandidateById.size === sourceCandidates.length);
  check("component candidate ids are unique", componentById.size === componentCandidates.length);
  check("hypothesis ids are unique", hypothesisById.size === hypotheses.length);
  const groupIds = new Set(groups.map((entry) => entry.groupId));
  check("candidate group ids are unique", groupIds.size === groups.length);

  const sourceObs = new Map((observations.observations ?? []).map((entry) => [entry.observationId, entry]));
  check("coverage source observation count matches observations.json", artifact.coverage?.sourceObservations === sourceObs.size, {
    artifact: artifact.coverage?.sourceObservations ?? null,
    source: sourceObs.size
  });
  check("all included observation ids exist in source", associations.every((entry) => sourceObs.has(entry.observationId)));
  const includedIds = new Set(associations.map((entry) => entry.observationId));
  check("included observation count matches coverage", includedIds.size === artifact.coverage?.includedObservations, {
    includedIds: includedIds.size,
    coverage: artifact.coverage?.includedObservations ?? null
  });
  const omittedExpected = sourceObs.size - includedIds.size;
  check("omitted observation count matches source - included", omittedExpected === artifact.coverage?.omittedObservations, {
    expected: omittedExpected,
    actual: artifact.coverage?.omittedObservations ?? null
  });
  check("caps observation accounting matches coverage", artifact.caps?.observations?.candidates === sourceObs.size
    && artifact.caps?.observations?.included === includedIds.size
    && artifact.caps?.observations?.omitted === omittedExpected, {
    caps: artifact.caps?.observations ?? null,
    source: sourceObs.size,
    included: includedIds.size,
    omittedExpected
  });
  if (includedIds.size === sourceObs.size) {
    check("no source observation is missing without a cap", associations.every((entry) => sourceObs.has(entry.observationId)));
  }

  check("every association has a technology observation reference", associations.every((entry) => exposureById.has(entry.technologyObservationRef)));
  check("every exposure observation id has a matching association",
    exposures.every((exposure) => exposure.observationIds.every((id) => observationById.has(id))));
  const referencesFromExposures = new Set(exposures.flatMap((exposure) => exposure.observationIds));
  check("every included observation appears in its exposure", associations.every((entry) => referencesFromExposures.has(entry.observationId)));

  let badExposures = 0;
  let badTechnologies = 0;
  let badSignals = 0;
  let badEvidence = 0;
  for (const exposure of exposures) {
    if (!["detected", "unknown", "unobserved"].includes(exposure.status)) badExposures += 1;
    if (exposure.status === "detected" && exposure.detectedTechnologies.length === 0) badExposures += 1;
    if (exposure.status !== "detected" && exposure.detectedTechnologies.length > 0) badExposures += 1;
    if (exposure.snapshotAvailable === false && exposure.status !== "unobserved") badExposures += 1;
    for (const technology of exposure.detectedTechnologies) {
      const catalogueEntry = catalogueTech.get(technology.technologyId);
      if (!catalogueEntry) badTechnologies += 1;
      if (catalogueEntry && technology.name !== catalogueEntry.name) badTechnologies += 1;
      if (catalogueEntry && technology.kind !== catalogueEntry.kind) badTechnologies += 1;
      if (!ALLOWED_CONFIDENCE.has(technology.confidence)) badTechnologies += 1;
      if (!ALLOWED_VERSION_STATUS.has(technology.versionStatus)) badTechnologies += 1;
      if (technology.ownershipEstablished !== false) badTechnologies += 1;
      if (technology.humanConfirmed !== false) badTechnologies += 1;
      if (technology.version !== null && technology.version !== undefined
        && (technology.versionStatus === "unknown" || technology.versionStatus === "conflicting")) badTechnologies += 1;
      if ((technology.version === null || technology.version === undefined)
        && (technology.versionStatus === "observed" || technology.versionStatus === "inferred")) badTechnologies += 1;
      for (const signal of technology.matchedSignals ?? []) {
        const expectedSignal = catalogueSignals.get(`${technology.technologyId}:${signal.signalId}`);
        if (!expectedSignal) badSignals += 1;
        if (expectedSignal?.excludedFromObservation === true) badSignals += 1;
        if (signal.evidenceRef && !evidenceById.has(signal.evidenceRef)) badSignals += 1;
      }
      for (const ref of technology.evidenceRefs ?? []) if (!evidenceById.has(ref)) badSignals += 1;
    }
  }
  check("exposure status and detected technology shape are consistent", badExposures === 0, { badExposures });
  check("detected technology metadata and versions are consistent", badTechnologies === 0, { badTechnologies });
  check("matched signals exist in the catalogue and their evidence refs resolve", badSignals === 0, { badSignals });

  for (const entry of evidence) {
    if (!entry.evidenceId || !entry.kind || !entry.source) badEvidence += 1;
    if (entry.evidenceId && !entry.evidenceId.startsWith("evidence:")) badEvidence += 1;
    if (entry.kind?.startsWith("signal:") && !entry.signalId) badEvidence += 1;
    if (entry.kind?.startsWith("signal:") && entry.signalId
      && !catalogue.technologies.some((technology) =>
        (technology.signals ?? []).some((signal) => signal.id === entry.signalId))) badEvidence += 1;
    if (Array.isArray(entry.value?.resourcePath) || typeof entry.value?.resourcePath === "string") {
      if (/[?#]/.test(entry.value.resourcePath)) badEvidence += 1;
    }
  }
  check("safe evidence has ids, kinds and bounded resource paths", badEvidence === 0, { badEvidence });

  let badCandidates = 0;
  let badHypotheses = 0;
  let badComponentCandidates = 0;
  for (const candidate of sourceCandidates) {
    if (!candidate.sourceCandidateId?.startsWith("source:")) badCandidates += 1;
    if (!["page-technology", "local-component", "local-content"].includes(candidate.kind)) badCandidates += 1;
    if (candidate.ownershipEstablished !== false) badCandidates += 1;
    if (candidate.kind === "local-component" && !candidate.componentCandidateId) badCandidates += 1;
    if (candidate.kind !== "local-component" && candidate.componentCandidateId) badCandidates += 1;
    if (!candidate.source || typeof candidate.source !== "object") badCandidates += 1;
  }
  check("source candidates have valid ids, kinds and source fields", badCandidates === 0, { badCandidates });

  for (const candidate of componentCandidates) {
    const sourceCandidate = sourceCandidateById.get(candidate.componentCandidateId);
    if (!sourceCandidate || sourceCandidate.kind !== "local-component") badComponentCandidates += 1;
    if (candidate.ownershipEstablished !== false) badComponentCandidates += 1;
    if (!candidate.observationIds.every((id) => observationById.has(id))) badComponentCandidates += 1;
    if (!candidate.evidenceRefs.every((ref) => evidenceById.has(ref))) badComponentCandidates += 1;
  }
  check("component candidates point to real observations, evidence and source candidates", badComponentCandidates === 0, { badComponentCandidates });

  for (const hypothesis of hypotheses) {
    if (!ALLOWED_STATUSES.has(hypothesis.relationshipStatus)) badHypotheses += 1;
    if (!ALLOWED_CONFIDENCE.has(hypothesis.confidence)) badHypotheses += 1;
    if (!sourceCandidateById.has(hypothesis.sourceCandidateId)) badHypotheses += 1;
    if (!observationById.has(hypothesis.observationId)) badHypotheses += 1;
    if (!hypothesis.evidenceRefs.every((ref) => evidenceById.has(ref))) badHypotheses += 1;
    if (!Array.isArray(hypothesis.reasons) || hypothesis.reasons.length === 0) badHypotheses += 1;
  }
  check("source hypotheses have valid status/confidence, observation, candidate and evidence references", badHypotheses === 0, { badHypotheses });

  let badGroups = 0;
  for (const group of groups) {
    const groupObs = group.observationIds.map((id) => observationById.get(id)).filter(Boolean);
    if (groupObs.length !== group.observationIds.length) badGroups += 1;
    if (group.observationCount !== group.observationIds.length) badGroups += 1;
    if (group.pageCount !== unique(groupObs.map((entry) => entry.url)).length) badGroups += 1;
    if (group.siteCount !== unique(groupObs.map((entry) => originOf(entry.url)).filter(Boolean)).length) badGroups += 1;
    if (group.stateCount !== unique(groupObs.map((entry) => entry.stateKey)).length) badGroups += 1;
    if (new Set(group.observationIds).size !== group.observationIds.length) badGroups += 1;
    if (!sourceCandidateById.has(group.sourceCandidateId)) badGroups += 1;
    if (!componentById.has(group.componentCandidateId)) badGroups += 1;
    if (group.ownershipEstablished !== false) badGroups += 1;
    if (groupObs.some((entry) => !entry.sourceHypothesisIds.some((id) => {
      const hypothesis = hypothesisById.get(id);
      return hypothesis?.sourceCandidateId === group.sourceCandidateId
        && hypothesis?.relationshipStatus === "candidate-component";
    }))) badGroups += 1;
  }
  check("candidate groups recompute observation/page/site/state denominators", badGroups === 0, { badGroups });

  check("hypothesis reference lists on observations all resolve", associations.every((entry) =>
    entry.sourceHypothesisIds.every((id) => hypothesisById.has(id))));

  check("summary page counts reconcile with pageExposures", artifact.summary?.pages === exposures.length
    && artifact.summary?.pagesDetected === exposures.filter((entry) => entry.status === "detected").length
    && artifact.summary?.pagesUnknown === exposures.filter((entry) => entry.status === "unknown").length
    && artifact.summary?.pagesUnobserved === exposures.filter((entry) => entry.status === "unobserved").length);

  check("summary observation counts reconcile", artifact.summary?.observations === associations.length
    && artifact.summary?.observationsWithTechnologyObservationRef === associations.filter((entry) => Boolean(entry.technologyObservationRef)).length
    && artifact.summary?.componentCandidates === componentCandidates.length
    && artifact.summary?.sourceHypotheses === hypotheses.length
    && artifact.summary?.candidateGroups === groups.length);

  const expectedTruncated = (artifact.coverage?.omittedObservations ?? 0) > 0
    || (artifact.caps?.pageTechnologiesOmitted ?? 0) > 0
    || (artifact.caps?.pageSignalsOmitted ?? 0) > 0
    || artifact.caps?.evidenceEntries?.limitReached === true;
  check("truncated flag reflects caps and omissions", artifact.caps?.truncated === expectedTruncated, {
    expectedTruncated,
    actual: artifact.caps?.truncated
  });
  const expectedStatus = exposures.length === 0 ? "empty"
    : (expectedTruncated || artifact.summary?.pagesUnobserved > 0) ? "partial" : "complete";
  check("status matches caps/unobserved facts", artifact.status === expectedStatus, {
    expected: expectedStatus,
    actual: artifact.status
  });

  check("reconciliation flags are all true", Object.values(artifact.reconciliation ?? {})
    .filter((value) => typeof value === "boolean").every(Boolean));
  check("the artifact does not include raw HTML", !JSON.stringify(artifact).includes("<html")
    && !JSON.stringify(artifact).includes("<body"));
  check("the artifact does not include common cookie/global/source bodies", !JSON.stringify(artifact).includes("document.cookie")
    && !JSON.stringify(artifact).includes("XMLHttpRequest"));

  return {
    evaluatedAt: new Date().toISOString(),
    sourceDir: source,
    artifactDir: artifacts,
    source: {
      issueNumber: report.issueNumber ?? observations.issueNumber ?? null,
      scanTitle: report.scanTitle ?? observations.scanTitle ?? null,
      scannedAt: report.scannedAt ?? observations.scan?.scannedAt ?? null,
      observedEngines: report.engines ?? observations.scan?.enginesRequested ?? [],
      sourceObservations: sourceObs.size
    },
    artifact: {
      bytes: readFileSync(join(artifacts, "technology-observations.json")).length,
      status: artifact.status,
      pages: artifact.summary?.pages ?? null,
      pagesDetected: artifact.summary?.pagesDetected ?? null,
      pagesUnknown: artifact.summary?.pagesUnknown ?? null,
      pagesUnobserved: artifact.summary?.pagesUnobserved ?? null,
      observations: artifact.summary?.observations ?? null,
      componentCandidates: artifact.summary?.componentCandidates ?? null,
      sourceHypotheses: artifact.summary?.sourceHypotheses ?? null,
      candidateGroups: artifact.summary?.candidateGroups ?? null,
      technologies: artifact.summary?.technologies ?? [],
      caps: artifact.caps ?? null,
      coverage: artifact.coverage ?? null
    },
    checks: { passed: passed.length, failed },
    warnings,
    result: failed.length === 0 ? "pass" : "fail"
  };
}

async function main() {
  const args = resolveEvaluationArgs();
  if (!args.sourceDir || !args.artifactDir) {
    console.error("Usage: node scripts/evaluate-technology-observation.mjs --source-dir=<report-dir> --artifact-dir=<export-dir> [--json]");
    process.exit(1);
  }
  try {
    const result = await evaluateTechnologyObservation(args);
    if (args.json) console.log(JSON.stringify(result, null, 2));
    else {
      console.log(`Technology observation independent evaluation: ${result.result.toUpperCase()}`);
      console.log(`Source: ${result.sourceDir}`);
      console.log(`Artifacts: ${result.artifactDir}`);
      console.log(`Status: ${result.artifact.status}; pages ${result.artifact.pages}, detected ${result.artifact.pagesDetected}, unknown ${result.artifact.pagesUnknown}, unobserved ${result.artifact.pagesUnobserved}`);
      console.log(`Observations ${result.artifact.observations}; component candidates ${result.artifact.componentCandidates}; groups ${result.artifact.candidateGroups}`);
      console.log(`Checks: ${result.checks.passed} passed, ${result.checks.failed.length} failed`);
      for (const failure of result.checks.failed) {
        console.log(`- FAIL ${failure.name}`);
        if (failure.detail) console.log(`  ${JSON.stringify(failure.detail)}`);
      }
    }
    if (result.result === "fail") process.exitCode = 1;
  } catch (error) {
    console.error(`Technology observation evaluation could not run: ${error.message}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
