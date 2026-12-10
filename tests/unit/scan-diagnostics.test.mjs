import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

import { buildDiagnosticSnapshot, createPhaseDiagnostics } from "../../scanner/scan-diagnostics.mjs";

test("a diagnostic snapshot is small, safe and machine-readable", () => {
  const snapshot = buildDiagnosticSnapshot({
    phase: "markdown",
    phaseStartedAt: 1000,
    now: 4500,
    memory: { rss: 100, heapUsed: 50, external: 10 },
    handles: [{ constructor: { name: "Socket" } }, { constructor: { name: "Socket" } }, { constructor: { name: "Timeout" } }]
  });
  assert.equal(snapshot.schemaVersion, 1);
  assert.equal(snapshot.phase, "markdown");
  assert.equal(snapshot.phaseElapsedMs, 3500);
  assert.equal(snapshot.at, new Date(4500).toISOString());
  assert.equal(snapshot.rssBytes, 100);
  assert.deepEqual(snapshot.handleTypes, { Socket: 2, Timeout: 1 });
  assert.equal(snapshot.activeHandles, 3);
  // No environment, page content or credentials.
  assert.equal("env" in snapshot, false);
  assert.equal(JSON.stringify(snapshot).includes("token"), false);
});

test("the progress file survives a read between phases", () => {
  const directory = mkdtempSync(join(tmpdir(), "open-scans-diagnostics-"));
  try {
    const diagnostics = createPhaseDiagnostics(directory, { intervalMs: 1_000_000, log: () => {} });
    diagnostics.mark("writes");
    diagnostics.stop("complete");
    const raw = readFileSync(join(directory, "diagnostics", "progress.ndjson"), "utf8").trim().split("\n");
    const entries = raw.map((line) => JSON.parse(line));
    assert.equal(entries[0].event, "start");
    assert.ok(entries.some((entry) => entry.event === "phase-start:writes"));
    assert.equal(entries.at(-1).event, "complete");
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
