/**
 * Low-overhead phase diagnostics for the post-scan stage.
 *
 * The 2026-12-06/07/09 runs stopped logging after `Successfully scanned` and
 * were killed hours later. The existing phase messages say which stage started,
 * but not how long it ran, how much memory it held, or whether handles were
 * still open. This module records that on stderr and in a small NDJSON progress
 * file while the report is built.
 *
 * Deliberately excluded: environment variables, network information, page
 * content and process.report dumps. Those can contain tokens. The snapshot is
 * safe to keep in the scan artifact.
 *
 * @module scan-diagnostics
 */

import { appendFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

export function buildDiagnosticSnapshot({
  phase = "unknown",
  phaseStartedAt = null,
  now = Date.now(),
  memory = process.memoryUsage(),
  handles = null
} = {}) {
  const activeHandles = handles ?? (typeof process._getActiveHandles === "function"
    ? process._getActiveHandles()
    : []);
  const handleTypes = {};
  for (const handle of activeHandles) {
    const name = handle?.constructor?.name ?? "unknown";
    handleTypes[name] = (handleTypes[name] ?? 0) + 1;
  }
  return {
    schemaVersion: 1,
    phase,
    at: new Date(now).toISOString(),
    phaseElapsedMs: phaseStartedAt === null ? null : Math.max(0, now - phaseStartedAt),
    rssBytes: memory?.rss ?? null,
    heapUsedBytes: memory?.heapUsed ?? null,
    externalBytes: memory?.external ?? null,
    activeHandles: activeHandles.length,
    handleTypes,
    pid: process.pid
  };
}

/**
 * @param {string} outputDir
 * @param {{intervalMs?: number, log?: (line: string) => void, now?: () => number}} [options]
 */
export function createPhaseDiagnostics(outputDir, {
  intervalMs = 60_000,
  log = console.error,
  now = () => Date.now()
} = {}) {
  const directory = join(outputDir, "diagnostics");
  mkdirSync(directory, { recursive: true });
  const path = join(directory, "progress.ndjson");
  let phase = "post-scan";
  let phaseStartedAt = now();

  function record(reason, snapshot = buildDiagnosticSnapshot({ phase, phaseStartedAt, now: now() })) {
    const entry = { event: reason, ...snapshot };
    try {
      appendFileSync(path, `${JSON.stringify(entry)}\n`, "utf8");
    } catch {
      // Diagnostics must never fail the scan.
    }
    try {
      log(`[diagnostics] ${JSON.stringify(entry)}`);
    } catch {
      // A closed stderr must not fail the scan either.
    }
    return entry;
  }

  const heartbeat = setInterval(() => record("heartbeat"), intervalMs);
  heartbeat.unref?.();

  record("start");

  return {
    path,
    mark(nextPhase) {
      record(`phase-complete:${phase}`);
      phase = nextPhase;
      phaseStartedAt = now();
      record(`phase-start:${phase}`);
    },
    snapshot(reason = "snapshot") {
      return record(reason);
    },
    stop(reason = "stop") {
      clearInterval(heartbeat);
      return record(reason);
    }
  };
}
