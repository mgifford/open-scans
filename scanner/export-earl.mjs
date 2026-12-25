#!/usr/bin/env node
/**
 * Build the optional EARL 1.0 JSON-LD export from already-stored evidence.
 *
 * This is the historical path: it reads report.json plus observations.json and,
 * when present, earl-evidence.json. It never crawls, launches a browser,
 * fetches a URL or changes the source artifacts. Runs that predate explicit
 * outcome capture produce failures/cantTell assertions only, and the coverage
 * manifest marks the missing explicit pass/cantTell/inapplicable detail.
 * When the output would replace the stored earl-evidence.json with fewer
 * outcomes, the export stops and writes nothing; use --out for a smaller copy.
 *
 * Usage:
 *   node scanner/export-earl.mjs <report.json> \
 *     [--observations=<observations.json>] [--out=<dir>] \
 *     [--max-assertions=N]
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  EARL_COVERAGE_SCHEMA_VERSION,
  DEFAULT_MAX_EARL_ASSERTIONS,
  EarlExportError,
  buildEarlExport,
  writeEarlArtifacts
} from "./earl-export.mjs";
import { redactStringsDeep } from "./redact-secrets.mjs";

const EVIDENCE_LOSS = "evidence-loss";

export function resolveExportArgs(argv = process.argv.slice(2), env = process.env) {
  let reportPath = null;
  let observationsPath = null;
  let outputDir = null;
  let maxAssertions = null;
  const warnings = [];
  for (const raw of argv) {
    const value = String(raw);
    if (value.startsWith("--observations=")) observationsPath = value.slice("--observations=".length) || null;
    else if (value.startsWith("--out=")) outputDir = value.slice("--out=".length) || null;
    else if (value.startsWith("--max-assertions=")) {
      const parsed = Number(value.slice("--max-assertions=".length));
      if (Number.isFinite(parsed) && parsed >= 0) maxAssertions = Math.floor(parsed);
      else warnings.push(`Ignored invalid --max-assertions value: ${value}`);
    } else if (value.startsWith("--")) warnings.push(`Unknown flag ignored: ${value}`);
    else if (!reportPath) reportPath = value;
    else warnings.push(`Unexpected extra argument ignored: ${value}`);
  }
  if (maxAssertions === null && env?.OPEN_SCANS_EARL_MAX_ASSERTIONS) {
    const parsed = Number(env.OPEN_SCANS_EARL_MAX_ASSERTIONS);
    if (Number.isFinite(parsed) && parsed >= 0) maxAssertions = Math.floor(parsed);
  }
  return { reportPath, observationsPath, outputDir, maxAssertions, warnings };
}

function readJson(path, label) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`${label} could not be read as JSON (${path}): ${error instanceof Error ? error.message : String(error)}`);
  }
}

async function main() {
  const args = resolveExportArgs();
  for (const warning of args.warnings) console.error(`[earl] ${warning}`);
  if (!args.reportPath) {
    console.error("Usage: node scanner/export-earl.mjs <report.json> [--observations=<observations.json>] [--out=<dir>] [--max-assertions=N]");
    process.exit(1);
  }

  const reportPath = resolve(args.reportPath);
  const reportDir = dirname(reportPath);
  const observationsPath = resolve(args.observationsPath ?? join(reportDir, "observations.json"));
  const outputDir = resolve(args.outputDir ?? reportDir);
  const evidencePath = join(reportDir, "earl-evidence.json");

  try {
    const report = readJson(reportPath, "report");
    const observations = readJson(observationsPath, "observations");
    let explicitOutcomes = [];
    let capture = null;
    let previouslyOmitted = null;
    if (existsSync(evidencePath)) {
      const evidence = readJson(evidencePath, "earl-evidence");
      explicitOutcomes = Array.isArray(evidence.outcomes) ? evidence.outcomes : [];
      capture = evidence.capture ?? null;
      previouslyOmitted = evidence.omittedByEngineOutcome ?? null;
    }

    const artifacts = buildEarlExport({
      summary: report,
      observations,
      explicitOutcomes,
      capture,
      previouslyOmitted,
      maxAssertions: args.maxAssertions ?? DEFAULT_MAX_EARL_ASSERTIONS,
      synthetic: false
    });
    if (outputDir === reportDir && artifacts.evidence.outcomes.length < explicitOutcomes.length) {
      throw new EarlExportError(
        `This would replace ${explicitOutcomes.length} stored explicit outcome(s) in ${evidencePath} with ${artifacts.evidence.outcomes.length}. ` +
        "Nothing was written. Use --out=<dir> for a smaller export.",
        EVIDENCE_LOSS
      );
    }
    const redaction = { changed: 0 };
    redactStringsDeep(artifacts.earl, redaction);
    redactStringsDeep(artifacts.coverage, redaction);
    redactStringsDeep(artifacts.evidence, redaction);
    if (redaction.changed > 0) {
      console.error(`[redact] Sanitized ${redaction.changed} string(s) in the EARL export`);
    }
    const written = writeEarlArtifacts(outputDir, artifacts);
    console.log(JSON.stringify({
      skipped: false,
      status: artifacts.coverage.status,
      assertionCount: artifacts.coverage.counts.assertions,
      statusReasons: artifacts.coverage.statusReasons,
      artifacts: written.map((entry) => ({ name: entry.name, path: entry.path, bytes: entry.bytes })),
      source: { reportPath, observationsPath, evidencePath: existsSync(evidencePath) ? evidencePath : null },
      note: "Historical export reads stored evidence only; no live scan or rescan was performed."
    }, null, 2));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[earl] Export failed: ${message}`);
    // A refused overwrite leaves every stored artifact as it was, including the
    // coverage manifest of the earlier successful export.
    if (error?.code !== EVIDENCE_LOSS) try {
      writeFileSync(
        join(outputDir, "earl-coverage.json"),
        JSON.stringify({
          schemaVersion: EARL_COVERAGE_SCHEMA_VERSION,
          status: "failed",
          errorCode: error?.code ?? "export-failed",
          error: message.slice(0, 300),
          source: { reportArtifact: reportPath, observationsArtifact: observationsPath },
          limitation: "The optional EARL export failed; the source report and findings are unchanged. This is not a clean result."
        }, null, 2) + "\n",
        "utf8"
      );
    } catch {
      // The original error is the useful one; a failure to write the failure
      // manifest must not hide it.
    }
    console.log(JSON.stringify({ skipped: false, status: "failed", error: message }));
    process.exitCode = 1;
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  await main();
}
