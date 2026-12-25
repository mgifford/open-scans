import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildEarlExport } from "../../scanner/earl-export.mjs";
import { makeSyntheticEarlInput } from "../fixtures/earl-export/synthetic-scan.mjs";

const CLI = fileURLToPath(new URL("../../scanner/export-earl.mjs", import.meta.url));

function makeDirectory() {
  return mkdtempSync(join(tmpdir(), "open-scans-earl-"));
}

function runExport(directory, ...flags) {
  return spawnSync(process.execPath, [CLI, join(directory, "report.json"), ...flags], {
    encoding: "utf8"
  });
}

test("historical export reads stored report/observations only and marks missing explicit detail", () => {
  const directory = makeDirectory();
  try {
    const input = makeSyntheticEarlInput();
    writeFileSync(join(directory, "report.json"), JSON.stringify(input.summary, null, 2) + "\n");
    writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations, null, 2) + "\n");

    const run = runExport(directory);
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.stderr.includes("EARL"), false, "valid run should not write EARL diagnostics");
    const summary = JSON.parse(run.stdout);
    assert.equal(summary.status, "partial");
    assert.equal(summary.assertionCount, 8);
    assert.ok(existsSync(join(directory, "earl.jsonld")));
    assert.ok(existsSync(join(directory, "earl-coverage.json")));
    assert.ok(existsSync(join(directory, "earl-evidence.json")));

    const earl = JSON.parse(readFileSync(join(directory, "earl.jsonld"), "utf8"));
    const coverage = JSON.parse(readFileSync(join(directory, "earl-coverage.json"), "utf8"));
    const evidence = JSON.parse(readFileSync(join(directory, "earl-evidence.json"), "utf8"));
    const assertions = earl["@graph"].filter((node) => node["@type"] === "earl:Assertion");
    assert.equal(assertions.length, 8);
    assert.equal(assertions.filter((node) => node["earl:result"]["earl:outcome"]["@id"] === "earl:passed").length, 0);
    assert.equal(coverage.status, "partial");
    assert.equal(evidence.outcomes.length, 0);
    assert.equal(coverage.engines.perEngine.accesslint.aggregateOnly.passed, 3);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("re-exporting a stored explicit-evidence record recreates the same assertions", () => {
  const directory = makeDirectory();
  try {
    const input = makeSyntheticEarlInput();
    writeFileSync(join(directory, "report.json"), JSON.stringify(input.summary, null, 2) + "\n");
    writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations, null, 2) + "\n");
    const original = buildEarlExport({
      summary: input.summary,
      observations: input.observations,
      explicitOutcomes: input.explicitOutcomes,
      capture: input.capture,
      generatedAt: input.summary.scannedAt,
      synthetic: true
    });
    writeFileSync(join(directory, "earl-evidence.json"), JSON.stringify(original.evidence, null, 2) + "\n");

    const run = runExport(directory);
    assert.equal(run.status, 0, run.stderr);
    const summary = JSON.parse(run.stdout);
    assert.equal(summary.status, "complete");
    assert.equal(summary.assertionCount, 14);
    const coverage = JSON.parse(readFileSync(join(directory, "earl-coverage.json"), "utf8"));
    assert.equal(coverage.status, "complete");
    assert.equal(coverage.counts.assertionsByOutcome.passed, 3);
    assert.equal(coverage.caps.truncated, false);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("re-exporting capped evidence keeps the earlier omissions visible", () => {
  const directory = makeDirectory();
  try {
    const input = makeSyntheticEarlInput();
    writeFileSync(join(directory, "report.json"), JSON.stringify(input.summary));
    writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations));
    const capped = buildEarlExport({ ...input, maxAssertions: 9 });
    writeFileSync(join(directory, "earl-evidence.json"), JSON.stringify(capped.evidence));
    // Twice, so the count also survives a re-export of a re-export.
    for (let round = 0; round < 2; round += 1) {
      const run = runExport(directory);
      assert.equal(run.status, 0, run.stderr);
      const coverage = JSON.parse(readFileSync(join(directory, "earl-coverage.json"), "utf8"));
      assert.equal(coverage.status, "partial");
      assert.equal(coverage.caps.truncated, true);
      assert.equal(coverage.caps.omittedByEarlierExport, 5);
      assert.deepEqual(coverage.caps.omittedByEngineOutcome, capped.coverage.caps.omittedByEngineOutcome);
    }
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("an in-place export refuses to shrink stored evidence and writes nothing", () => {
  const directory = makeDirectory();
  try {
    const input = makeSyntheticEarlInput();
    writeFileSync(join(directory, "report.json"), JSON.stringify(input.summary));
    writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations));
    writeFileSync(join(directory, "earl-evidence.json"), JSON.stringify(buildEarlExport(input).evidence));
    assert.equal(runExport(directory).status, 0);
    const names = ["earl.jsonld", "earl-coverage.json", "earl-evidence.json"];
    const read = () => names.map((name) => readFileSync(join(directory, name), "utf8"));
    const before = read();
    const refused = runExport(directory, "--max-assertions=1");
    assert.equal(refused.status, 1);
    assert.match(JSON.parse(refused.stdout).error, /--out/);
    assert.deepEqual(read(), before);
    assert.equal(runExport(directory, "--max-assertions=1", `--out=${join(directory, "small")}`).status, 0);
    assert.deepEqual(read(), before);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("export CLI reports a missing report visibly and writes a failed coverage manifest", () => {
  const directory = makeDirectory();
  try {
    const run = runExport(directory);
    assert.notEqual(run.status, 0);
    const summary = JSON.parse(run.stdout);
    assert.equal(summary.status, "failed");
    const coverage = JSON.parse(readFileSync(join(directory, "earl-coverage.json"), "utf8"));
    assert.equal(coverage.status, "failed");
    assert.match(coverage.limitation, /not a clean result/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
