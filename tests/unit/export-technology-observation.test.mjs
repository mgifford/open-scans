import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

import { makeSyntheticTechnologyInput } from "../fixtures/technology-observation/synthetic-scan.mjs";

const CLI = fileURLToPath(new URL("../../scanner/export-technology-observation.mjs", import.meta.url));

function makeDirectory() {
  return mkdtempSync(join(tmpdir(), "open-scans-technology-"));
}

function writeStoredInput(directory, { compact = false } = {}) {
  const input = makeSyntheticTechnologyInput();
  const report = structuredClone(input.summary);
  if (compact) {
    for (const result of report.results) delete result.axe.renderedHtml;
  }
  writeFileSync(join(directory, "report.json"), JSON.stringify(report, null, 2) + "\n");
  writeFileSync(join(directory, "observations.json"), JSON.stringify(input.observations, null, 2) + "\n");
  if (compact) {
    writeFileSync(
      join(directory, "dom-snapshots.json.gz"),
      gzipSync(JSON.stringify(input.domSnapshots))
    );
  }
}

test("offline export reads compact report, observations and the DOM sidecar without a scan", () => {
  const directory = makeDirectory();
  try {
    writeStoredInput(directory, { compact: true });
    const run = spawnSync(process.execPath, [CLI, join(directory, "report.json")], { encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr);
    const out = JSON.parse(run.stdout);
    assert.equal(out.status, "partial");
    assert.equal(out.pages, 7);
    assert.equal(out.pagesDetected, 5);
    assert.equal(out.pagesUnknown, 1);
    assert.equal(out.pagesUnobserved, 1);
    assert.equal(out.observations, 10);
    assert.ok(existsSync(join(directory, "technology-observations.json")));

    const artifact = JSON.parse(readFileSync(join(directory, "technology-observations.json"), "utf8"));
    assert.equal(artifact.schemaVersion, "a11y-technology-observation/1");
    assert.equal(artifact.detector.networkRequests, 0);
    assert.equal(artifact.pageExposures.length, 7);
    assert.equal(artifact.observations.length, 10);
    assert.equal(JSON.stringify(artifact).includes("<html"), false);
    assert.equal(JSON.stringify(artifact).includes("document.cookie"), false);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("historical evidence without a DOM snapshot stays unobserved rather than guessing", () => {
  const directory = makeDirectory();
  try {
    writeStoredInput(directory, { compact: true });
    rmSync(join(directory, "dom-snapshots.json.gz"), { force: true });
    const run = spawnSync(process.execPath, [CLI, join(directory, "report.json")], { encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr);
    const out = JSON.parse(run.stdout);
    assert.equal(out.status, "partial");
    assert.equal(out.pagesDetected, 0);
    assert.equal(out.pagesUnobserved, 7);
    const artifact = JSON.parse(readFileSync(join(directory, "technology-observations.json"), "utf8"));
    assert.equal(artifact.pageExposures.every((exposure) => exposure.status === "unobserved"), true);
    assert.equal(artifact.observations.every((entry) => Boolean(entry.technologyObservationRef)), true);
    assert.equal(artifact.caps.truncated, false);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("the CLI reports a missing report visibly and does not write a fake success", () => {
  const directory = makeDirectory();
  try {
    const run = spawnSync(process.execPath, [CLI, join(directory, "report.json")], { encoding: "utf8" });
    assert.notEqual(run.status, 0);
    const out = JSON.parse(run.stdout);
    assert.equal(out.status, "failed");
    assert.equal(existsSync(join(directory, "technology-observations.json")), false);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
