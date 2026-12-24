#!/usr/bin/env node
/**
 * Build the optional technology observation artifact from stored evidence.
 *
 * Reads report.json, observations.json and (when present) the compact DOM
 * sidecar dom-snapshots.json.gz or an explicit --dom-snapshots file. It never
 * crawls, fetches, launches a browser or modifies the source report. Older
 * records without a stored DOM snapshot mark pages unobserved rather than
 * guessing.
 *
 * Usage:
 *   node scanner/export-technology-observation.mjs <report.json> \
 *     [--observations=<observations.json>] [--dom-snapshots=<file>] \
 *     [--out=<dir>] [--max-observations=N]
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";

import {
  buildTechnologyObservationArtifact,
  writeTechnologyObservationArtifact
} from "./technology-observation.mjs";
import { redactStringsDeep } from "./redact-secrets.mjs";

function readJson(path, label) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`${label} could not be read as JSON (${path}): ${error instanceof Error ? error.message : String(error)}`);
  }
}

function readDomSnapshots(path) {
  try {
    const raw = readFileSync(path);
    const text = path.endsWith(".gz") ? gunzipSync(raw).toString("utf8") : raw.toString("utf8");
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("the DOM snapshot file must be a JSON object keyed by page URL");
    }
    return parsed;
  } catch (error) {
    throw new Error(`DOM snapshots could not be read (${path}): ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function resolveExportArgs(argv = process.argv.slice(2), env = process.env) {
  let reportPath = null;
  let observationsPath = null;
  let domSnapshotsPath = null;
  let outputDir = null;
  let maxObservations = null;
  const warnings = [];
  for (const raw of argv) {
    const value = String(raw);
    if (value.startsWith("--observations=")) observationsPath = value.slice("--observations=".length) || null;
    else if (value.startsWith("--dom-snapshots=")) domSnapshotsPath = value.slice("--dom-snapshots=".length) || null;
    else if (value.startsWith("--out=")) outputDir = value.slice("--out=".length) || null;
    else if (value.startsWith("--max-observations=")) {
      const parsed = Number(value.slice("--max-observations=".length));
      if (Number.isFinite(parsed) && parsed >= 0) maxObservations = Math.floor(parsed);
      else warnings.push(`Ignored invalid --max-observations value: ${value}`);
    } else if (value.startsWith("--")) warnings.push(`Unknown flag ignored: ${value}`);
    else if (!reportPath) reportPath = value;
    else warnings.push(`Unexpected extra argument ignored: ${value}`);
  }
  if (maxObservations === null && env?.OPEN_SCANS_TECHNOLOGY_MAX_OBSERVATIONS) {
    const parsed = Number(env.OPEN_SCANS_TECHNOLOGY_MAX_OBSERVATIONS);
    if (Number.isFinite(parsed) && parsed >= 0) maxObservations = Math.floor(parsed);
  }
  return { reportPath, observationsPath, domSnapshotsPath, outputDir, maxObservations, warnings };
}

async function main() {
  const args = resolveExportArgs();
  for (const warning of args.warnings) console.error(`[technology] ${warning}`);
  if (!args.reportPath) {
    console.error("Usage: node scanner/export-technology-observation.mjs <report.json> [--observations=...] [--dom-snapshots=...] [--out=...] [--max-observations=N]");
    process.exit(1);
  }

  const reportPath = resolve(args.reportPath);
  const reportDir = dirname(reportPath);
  const observationsPath = resolve(args.observationsPath ?? join(reportDir, "observations.json"));
  const outputDir = resolve(args.outputDir ?? reportDir);
  let domSnapshotsPath = args.domSnapshotsPath ? resolve(args.domSnapshotsPath) : null;
  if (!domSnapshotsPath) {
    for (const candidate of ["dom-snapshots.json.gz", "dom-snapshots.json"]) {
      const possible = join(reportDir, candidate);
      if (existsSync(possible)) {
        domSnapshotsPath = possible;
        break;
      }
    }
  }

  try {
    const report = readJson(reportPath, "report");
    const observations = readJson(observationsPath, "observations");
    const domSnapshots = domSnapshotsPath ? readDomSnapshots(domSnapshotsPath) : {};
    const caps = args.maxObservations === null ? {} : { maxObservations: args.maxObservations };
    const artifact = buildTechnologyObservationArtifact({
      summary: report,
      observations,
      domSnapshots,
      caps,
      synthetic: false
    });
    const redaction = { changed: 0 };
    redactStringsDeep(artifact, redaction);
    if (redaction.changed > 0) {
      console.error(`[redact] Sanitized ${redaction.changed} string(s) in the technology observation artifact`);
    }
    const written = writeTechnologyObservationArtifact(outputDir, artifact);
    console.log(JSON.stringify({
      skipped: false,
      status: artifact.status,
      pages: artifact.summary.pages,
      pagesDetected: artifact.summary.pagesDetected,
      pagesUnknown: artifact.summary.pagesUnknown,
      pagesUnobserved: artifact.summary.pagesUnobserved,
      observations: artifact.summary.observations,
      componentCandidates: artifact.summary.componentCandidates,
      sourceHypotheses: artifact.summary.sourceHypotheses,
      candidateGroups: artifact.summary.candidateGroups,
      artifact: written.path,
      bytes: written.bytes,
      source: { reportPath, observationsPath, domSnapshotsPath: domSnapshotsPath ?? null },
      note: "Offline export read stored evidence only; no live scan, network request or browser launch was performed."
    }, null, 2));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[technology] Export failed: ${message}`);
    console.log(JSON.stringify({ skipped: false, status: "failed", error: message }));
    process.exitCode = 1;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await main();
}
