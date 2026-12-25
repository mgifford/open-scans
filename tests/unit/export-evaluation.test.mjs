import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { buildEarlExport, writeEarlArtifacts } from "../../scanner/earl-export.mjs";
import { buildTechnologyObservationArtifact, writeTechnologyObservationArtifact } from "../../scanner/technology-observation.mjs";
import { evaluateEarlExport } from "../../scripts/evaluate-earl-export.mjs";
import { evaluateTechnologyObservation } from "../../scripts/evaluate-technology-observation.mjs";
import { makeSyntheticEarlInput } from "../fixtures/earl-export/synthetic-scan.mjs";
import { makeSyntheticTechnologyInput } from "../fixtures/technology-observation/synthetic-scan.mjs";

test("the independent EARL evaluator passes a synthetic export and catches coverage tampering", async () => {
  const directory = mkdtempSync(join(tmpdir(), "open-scans-evaluate-earl-"));
  try {
    const source = join(directory, "source");
    const artifacts = join(directory, "artifacts");
    const input = makeSyntheticEarlInput();
    writeFileSync(join(directory, "report.json"), JSON.stringify(input.summary, null, 2) + "\n");
    writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations, null, 2) + "\n");
    writeEarlArtifacts(artifacts, buildEarlExport({
      summary: input.summary,
      observations: input.observations,
      explicitOutcomes: input.explicitOutcomes,
      capture: input.capture,
      generatedAt: input.summary.scannedAt,
      synthetic: true
    }));
    const first = await evaluateEarlExport({ sourceDir: directory, artifactDir: artifacts });
    assert.equal(first.result, "pass");
    assert.equal(first.checks.failed.length, 0);
    assert.equal(first.jsonld.loaderCalls, 0);

    const coveragePath = join(artifacts, "earl-coverage.json");
    const coverage = JSON.parse(readFileSync(coveragePath, "utf8"));
    if (!coverage.engines.requested.includes("equalAccess")) coverage.engines.requested.push("equalAccess");
    writeFileSync(coveragePath, JSON.stringify(coverage, null, 2) + "\n");
    const tampered = await evaluateEarlExport({ sourceDir: directory, artifactDir: artifacts });
    assert.equal(tampered.result, "fail");
    assert.ok(tampered.checks.failed.some((entry) => entry.name.includes("requested engines")));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("the EARL evaluator accepts counted cap omissions and execution problems, not uncounted ones", async () => {
  const directory = mkdtempSync(join(tmpdir(), "open-scans-evaluate-capped-"));
  try {
    const artifacts = join(directory, "artifacts");
    const input = makeSyntheticEarlInput();
    input.observations.scan.engineExecution = {
      ...input.observations.scan.engineExecution,
      axe: { ...input.observations.scan.engineExecution?.axe, status: "partial" }
    };
    writeFileSync(join(directory, "report.json"), JSON.stringify(input.summary));
    writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations));
    const exported = buildEarlExport({ ...input, maxAssertions: 3 });
    assert.ok(exported.coverage.statusReasons.some((reason) => reason.startsWith("engine execution problem: axe")));
    writeEarlArtifacts(artifacts, exported);
    const first = await evaluateEarlExport({ sourceDir: directory, artifactDir: artifacts });
    assert.deepEqual(first.checks.failed, []);

    exported.coverage.caps.omittedAssertions = 0;
    writeEarlArtifacts(artifacts, exported);
    const tampered = await evaluateEarlExport({ sourceDir: directory, artifactDir: artifacts });
    assert.ok(tampered.checks.failed.some((entry) => entry.name.includes("cap omission")));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("the independent technology evaluator passes a synthetic export and catches denominator tampering", async () => {
  const directory = mkdtempSync(join(tmpdir(), "open-scans-evaluate-technology-"));
  try {
    const artifacts = join(directory, "artifacts");
    const input = makeSyntheticTechnologyInput();
    writeFileSync(join(directory, "report.json"), JSON.stringify(input.summary, null, 2) + "\n");
    writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations, null, 2) + "\n");
    writeTechnologyObservationArtifact(artifacts, buildTechnologyObservationArtifact({
      summary: input.summary,
      observations: input.observations,
      domSnapshots: input.domSnapshots,
      generatedAt: input.summary.scannedAt,
      synthetic: true
    }));
    const first = await evaluateTechnologyObservation({ sourceDir: directory, artifactDir: artifacts });
    assert.equal(first.result, "pass");
    assert.equal(first.checks.failed.length, 0);
    assert.ok(first.artifact.candidateGroups > 0);

    const artifactPath = join(artifacts, "technology-observations.json");
    const artifact = JSON.parse(readFileSync(artifactPath, "utf8"));
    artifact.candidateGroups[0].siteCount += 1;
    writeFileSync(artifactPath, JSON.stringify(artifact, null, 2) + "\n");
    const tampered = await evaluateTechnologyObservation({ sourceDir: directory, artifactDir: artifacts });
    assert.equal(tampered.result, "fail");
    assert.ok(tampered.checks.failed.some((entry) => entry.name.includes("denominators")));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
