#!/usr/bin/env node
/**
 * Plan (and optionally create local archives for) old scan reports.
 *
 * This is stage 1 of the report-retention policy. It is read-only: it never
 * deletes, uploads or rewrites anything. It selects timestamp-named report
 * directories older than the cutoff, always keeping the newest N scans per
 * issue because trend analysis reads the five most recent report.json files.
 *
 * Usage:
 *   node scripts/archive-old-reports.mjs --json
 *   node scripts/archive-old-reports.mjs --older-than-days=60 --keep-latest=5
 *   node scripts/archive-old-reports.mjs --zip-out=.tmp/report-archive --limit=5
 *
 * @module archive-old-reports
 */
import { createHash } from "node:crypto";
import { createReadStream, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { pipeline } from "node:stream/promises";

import { DEFAULT_KEEP_LATEST, DEFAULT_RETENTION_DAYS, selectArchivableReports } from "../scanner/report-archive.mjs";

function parseArgs(argv) {
  const args = {
    root: "reports/issues",
    olderThanDays: DEFAULT_RETENTION_DAYS,
    keepLatest: DEFAULT_KEEP_LATEST,
    json: false,
    zipOut: null,
    jsonOut: null,
    limit: null
  };
  for (const raw of argv) {
    const value = String(raw);
    if (value === "--json") args.json = true;
    else if (value === "--help" || value === "-h") args.help = true;
    else if (value.startsWith("--root=")) args.root = value.slice("--root=".length);
    else if (value.startsWith("--older-than-days=")) args.olderThanDays = Number(value.slice("--older-than-days=".length));
    else if (value.startsWith("--keep-latest=")) args.keepLatest = Number(value.slice("--keep-latest=".length));
    else if (value.startsWith("--zip-out=")) args.zipOut = value.slice("--zip-out=".length);
    else if (value.startsWith("--json-out=")) args.jsonOut = value.slice("--json-out=".length);
    else if (value.startsWith("--limit=")) args.limit = Number(value.slice("--limit=".length));
    else throw new Error(`Unknown option: ${value}`);
  }
  return args;
}

async function sha256(filePath) {
  const hash = createHash("sha256");
  await pipeline(createReadStream(filePath), hash);
  return hash.digest("hex");
}

function usage() {
  return `Usage: node scripts/archive-old-reports.mjs [options]

Options:
  --root=DIR              Report issues directory (default: reports/issues)
  --older-than-days=N     Cutoff in days (default: ${DEFAULT_RETENTION_DAYS})
  --keep-latest=N         Keep the newest N scans per issue (default: ${DEFAULT_KEEP_LATEST})
  --zip-out=DIR           Create .tar.gz files in DIR; no files are deleted
  --limit=N               With --zip-out, archive only the first N candidates
  --json                  Print the plan as JSON
  --json-out=FILE         Write the plan as JSON to FILE (avoids npm banner noise)

This command is read-only. Uploading archives and deleting live directories are
separate, reviewed steps.`;
}

function formatBytes(bytes) {
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(2)} GB`;
  if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
  if (bytes >= 1e3) return `${(bytes / 1e3).toFixed(1)} KB`;
  return `${bytes} B`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(`${usage()}\n`);
    return;
  }
  if (args.zipOut && args.olderThanDays < 0) throw new Error("--older-than-days must be >= 0");
  if (args.zipOut && args.limit !== null && (!Number.isInteger(args.limit) || args.limit < 1)) {
    throw new Error("--limit must be a positive integer");
  }

  const plan = selectArchivableReports({
    root: resolve(args.root),
    olderThanDays: args.olderThanDays,
    keepLatest: args.keepLatest
  });

  const result = {
    ...plan,
    generatedAt: new Date().toISOString(),
    zipOut: args.zipOut ? resolve(args.zipOut) : null,
    archives: []
  };

  if (args.zipOut) {
    mkdirSync(result.zipOut, { recursive: true });
    const selected = args.limit ? plan.candidates.slice(0, args.limit) : plan.candidates;
    for (const candidate of selected) {
      const outPath = join(result.zipOut, candidate.archiveName);
      const tar = spawnSync("tar", ["-czf", outPath, "-C", candidate.path, "."], { encoding: "utf8" });
      if (tar.status !== 0) {
        throw new Error(`tar failed for ${candidate.path}: ${tar.error?.message ?? tar.stderr}`);
      }
      const sha = await sha256(outPath);
      result.archives.push({
        issue: candidate.issue,
        stamp: candidate.stamp,
        sourcePath: candidate.path,
        archiveName: candidate.archiveName,
        sha256: sha
      });
      console.error(`archived ${candidate.path} -> ${outPath} (${sha.slice(0, 12)}…)`);
    }
    writeFileSync(
      join(result.zipOut, "archive-manifest.json"),
      `${JSON.stringify({
        generatedAt: result.generatedAt,
        cutoff: plan.cutoff,
        root: plan.root,
        archives: result.archives
      }, null, 2)}\n`,
      "utf8"
    );
  }

  const human = [
    `Report archive plan (read-only)`,
    `  root: ${plan.root}`,
    `  cutoff: ${plan.cutoff}`,
    `  keep newest per issue: ${args.keepLatest}`,
    `  report directories: ${plan.totals.directories}`,
    `  live directories: ${plan.live}`,
    `  newest protected per issue: ${plan.protected}`,
    `  candidates: ${plan.candidates.length} (${formatBytes(plan.totals.candidateBytes)} of ${formatBytes(plan.totals.bytes)})`,
    ...(plan.candidates.length > 0 ? ["  largest candidates:"] : []),
    ...plan.candidates
      .slice()
      .sort((a, b) => b.bytes - a.bytes)
      .slice(0, 5)
      .map((candidate) => `    ${formatBytes(candidate.bytes)}  ${candidate.path}`),
    ...(args.zipOut ? [`  archives written: ${result.archives.length} -> ${result.zipOut}`] : [])
  ].join("\n");
  console.error(human);

  if (args.jsonOut) {
    writeFileSync(resolve(args.jsonOut), `${JSON.stringify(result, null, 2)}\n`, "utf8");
    console.error(`  plan written: ${resolve(args.jsonOut)}`);
  }
  if (args.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(`[archive-old-reports] ${error.message}`);
    process.exitCode = 1;
  });
}
