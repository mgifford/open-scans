/**
 * Worker-side audit lifecycle: prepare, then finalize.
 *
 * `prepare` runs before the scan in the worker job. It checks that the
 * dispatcher's lease belongs to this attempt and restores the previous
 * attempt's checkpoint, so a cancelled job resumes instead of rescanning
 * completed URLs.
 *
 * `finalize` runs with `if: always()` after the scan. It records honest
 * coverage from the checkpoint, rewrites the compressed checkpoint into the
 * audit directory for the next attempt, and releases the lease. A partial
 * audit is queued for a bounded retry; it is never reported as complete.
 *
 * @module audit-worker
 */

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";

import { createAuditStore, manifestPath } from "./audit-state-store.mjs";
import {
  checkpointPath,
  readCheckpoint,
  restoreCheckpointSegments,
  writePublishedOffset
} from "./scan-checkpoint.mjs";
import { loadSchedulerConfig } from "./scheduler-config.mjs";
import { buildEngineCoverage, planEngineRetry } from "./engine-retry.mjs";

function parseArgs(argv) {
  const args = {
    command: argv[0] ?? null,
    audit: null,
    attempt: null,
    state: "audit-state",
    output: ".scan-output",
    reportPath: null,
    event: ".tmp/audit-issue-event.json",
    summaryPath: ".tmp/audit-summary.json"
  };
  for (const raw of argv.slice(1)) {
    const [key, ...rest] = String(raw).split("=");
    const value = rest.join("=");
    if (key === "--audit") args.audit = value;
    else if (key === "--attempt") args.attempt = value;
    else if (key === "--state") args.state = value || "audit-state";
    else if (key === "--output") args.output = value || ".scan-output";
    else if (key === "--report-path") args.reportPath = value || null;
    else if (key === "--event") args.event = value || ".tmp/audit-issue-event.json";
    else if (key === "--summary") args.summaryPath = value || ".tmp/audit-summary.json";
  }
  return args;
}

function fail(message) {
  console.error(`[audit-worker] ${message}`);
  process.exitCode = 1;
}

function writeOutputs(values) {
  const file = process.env.GITHUB_OUTPUT;
  if (!file) return;
  for (const [key, value] of Object.entries(values)) {
    const text = typeof value === "string" ? value : JSON.stringify(value);
    writeFileSync(file, `${key}=${text}\n`, { encoding: "utf8", flag: "a" });
  }
}

function prepare(args) {
  if (!args.audit || !args.attempt) return fail("prepare needs --audit=<id> and --attempt=<id>");
  const store = createAuditStore(args.state);
  const manifest = store.read(args.audit);
  if (!manifest) return fail(`no manifest for ${args.audit}`);

  if (manifest.terminalReason === "invalid-configuration") {
    console.log(`[audit-worker] skipping ${args.audit}: invalid configuration`);
    writeOutputs({ run: "false", reason: "invalid-configuration" });
    return;
  }
  if (manifest.completedAt) {
    console.log(`[audit-worker] skipping ${args.audit}: already complete`);
    writeOutputs({ run: "false", reason: "complete" });
    return;
  }
  if (!manifest.lease || manifest.lease.attemptId !== args.attempt) {
    return fail(
      `lease for ${args.audit} is held by ${manifest.lease?.attemptId ?? "nobody"}, not ${args.attempt}; refusing to scan`
    );
  }

  let restored = false;
  // Acknowledged segments are the newest durable evidence. Prefer them over the
  // consolidated checkpoint, which is written only at finalize.
  const segmentRestore = restoreCheckpointSegments({
    auditDir: dirname(manifestPath(args.state, args.audit)),
    outputDir: args.output,
    issueNumber: manifest.issueNumber,
    auditId: manifest.auditId
  });
  if (segmentRestore.restored) {
    restored = true;
    console.error(
      `[audit-worker] restored ${segmentRestore.results} result(s) from ${segmentRestore.segments} acknowledged segment(s)`
    );
  }

  if (!restored && manifest.checkpointRef?.path) {
    const reference = join(dirname(manifestPath(args.state, args.audit)), manifest.checkpointRef.path);
    if (existsSync(reference)) {
      try {
        let text = gunzipSync(readFileSync(reference)).toString("utf8");
        // Older checkpoints (and anything written after a kill before the
        // header line) may contain results only. Synthesize the header from
        // those results so the resumed run can match and reuse them.
        const lines = text.split("\n").filter((line) => line.trim());
        let header = null;
        try {
          header = JSON.parse(lines[0]);
        } catch {
          header = null;
        }
        if (header?.type !== "header") {
          const targets = [];
          for (const line of lines) {
            try {
              const entry = JSON.parse(line);
              const url = entry?.result?.normalizedUrl ?? entry?.result?.submittedUrl ?? entry?.normalizedUrl;
              if (url && !targets.includes(url)) targets.push(url);
            } catch {
              // A torn line is ignored; finalize rewrites a clean checkpoint.
            }
          }
          text = `${JSON.stringify({
            type: "header",
            schemaVersion: 1,
            issueNumber: manifest.issueNumber,
            auditId: manifest.auditId,
            startedAt: manifest.createdAt,
            engines: manifest.configuration?.engines ?? [],
            targets
          })}\n${text}`;
        }
        mkdirSync(join(args.output, "checkpoints"), { recursive: true });
        writeFileSync(join(args.output, "checkpoints", "results.ndjson"), text, "utf8");
        writePublishedOffset(args.output, Buffer.byteLength(text, "utf8"));
        restored = true;
        console.error(`[audit-worker] restored previous checkpoint from ${reference}`);
      } catch (error) {
        console.error(`[audit-worker] could not restore checkpoint (${error.message}); the scan will rescan`);
      }
    } else {
      console.error(`[audit-worker] checkpoint reference ${reference} is missing; the scan will rescan`);
    }
  }

  // Build the scan input from the frozen manifest instead of re-reading the
  // issue. A later issue edit must not change the audit that was dispatched.
  const frozenUrls = manifest.configuration?.requestedUrls ?? [];
  const body = frozenUrls.length > 0
    ? `### URLs\n\n${frozenUrls.join("\n")}\n`
    : "";
  const event = {
    issue: {
      number: manifest.issueNumber,
      html_url: manifest.issueUrl,
      title: manifest.issueTitle,
      created_at: manifest.scheduledFor,
      user: { login: "scheduled-scan" },
      body
    }
  };
  mkdirSync(dirname(args.event), { recursive: true });
  writeFileSync(args.event, `${JSON.stringify(event, null, 2)}\n`, "utf8");

  console.log(JSON.stringify({
    run: true,
    auditId: manifest.auditId,
    issueNumber: manifest.issueNumber,
    scheduledFor: manifest.scheduledFor,
    deadlineAt: manifest.deadlineAt,
    manifestPath: manifestPath(args.state, args.audit),
    restoredCheckpoint: restored
  }));
  writeOutputs({
    run: "true",
    manifest_path: manifestPath(args.state, args.audit),
    audit_id: manifest.auditId,
    event_path: args.event
  });
}

function collectCoverage(outputDir, manifest) {
  const checkpoint = readCheckpoint(outputDir);
  const unique = new Map();
  for (const entry of checkpoint.results) {
    const result = entry.result;
    if (!result) continue;
    const key = String(result.normalizedUrl ?? result.submittedUrl ?? entry.normalizedUrl ?? "");
    if (!key) continue;
    unique.set(key, result);
  }
  const planned = checkpoint.header?.targets?.length
    ? checkpoint.header.targets.length
    : Number(manifest.execution?.plannedEvaluations ?? 0);
  let completed = 0;
  let failed = 0;
  let excluded = 0;
  for (const result of unique.values()) {
    if (result.outOfScope) {
      excluded++;
      continue;
    }
    // A URL whose axe result exists but whose Alfa evaluation failed is not a
    // completed URL evaluation. Count it as retryable so the audit cannot be
    // marked complete while an engine is still missing.
    const retry = planEngineRetry({
      result,
      engines: manifest.configuration?.engines ?? []
    });
    if (result.error || retry.needsRetry) failed++;
    else completed++;
  }
  return {
    planned,
    completed,
    failed,
    excluded,
    reused: 0,
    scanned: unique.size,
    header: checkpoint.header,
    trailer: checkpoint.trailer,
    results: [...unique.values()]
  };
}

function finalize(args) {
  if (!args.audit || !args.attempt) return fail("finalize needs --audit=<id> and --attempt=<id>");
  const store = createAuditStore(args.state);
  const manifest = store.read(args.audit);
  if (!manifest) return fail(`no manifest for ${args.audit}`);

  // `--report-path` is the public report location recorded in the manifest and
  // linked from the issue. Publication itself is verified from the report.json
  // this process produced.
  const reportPath = args.reportPath || null;
  const reportMarker = join(args.output, "report.json");
  let published = false;
  if (existsSync(reportMarker)) {
    try {
      JSON.parse(readFileSync(reportMarker, "utf8"));
      published = true;
    } catch {
      console.error(`[audit-worker] ${reportMarker} exists but is not valid JSON; treating publication as pending`);
    }
  }

  let meta = null;
  try {
    meta = JSON.parse(readFileSync(join(args.output, "meta.json"), "utf8"));
  } catch {
    // The scan may have been killed before writing its stdout summary.
  }

  const coverage = collectCoverage(args.output, manifest);
  const reused = Number(meta?.reusedEvaluations ?? 0);
  let engineVersions = null;
  try {
    const observations = JSON.parse(readFileSync(join(args.output, "observations.json"), "utf8"));
    engineVersions = observations?.scan?.engineVersions ?? null;
  } catch {
    // Older or compact runs may not include observations.json.
  }

  // A recovered audit can combine results from several attempts. Keep every
  // version observed, not just the last one, so the report does not claim a
  // mixed-version assessment used a single engine build.
  const before = store.read(args.audit);
  const observedVersions = {};
  for (const source of [
    before?.engineVersionsObserved,
    before?.engineVersions,
    coverage.header?.engineVersions,
    engineVersions
  ]) {
    for (const [engine, version] of Object.entries(source ?? {})) {
      if (typeof version !== "string" || !version.trim()) continue;
      const list = observedVersions[engine] ?? (observedVersions[engine] = []);
      if (!list.includes(version)) list.push(version);
    }
  }
  const engineVersionsObserved = Object.fromEntries(
    Object.entries(observedVersions).filter(([, versions]) => versions.length > 0)
  );

  let checkpointRef = null;
  if (coverage.results.length > 0) {
    const directory = dirname(manifestPath(args.state, args.audit));
    const relative = "checkpoints/checkpoint.ndjson.gz";
    const target = join(directory, relative);
    mkdirSync(dirname(target), { recursive: true });
    const entries = [];
    if (coverage.header) entries.push(JSON.stringify(coverage.header));
    for (const result of coverage.results) {
      entries.push(JSON.stringify({
        type: "result",
        submittedUrl: result.submittedUrl ?? null,
        normalizedUrl: result.normalizedUrl ?? result.submittedUrl ?? null,
        result
      }));
    }
    const compressed = gzipSync(Buffer.from(`${entries.join("\n")}\n`, "utf8"));
    writeFileSync(target, compressed);
    checkpointRef = {
      path: relative,
      encoding: "gzip",
      sha256: createHash("sha256").update(compressed).digest("hex"),
      recordedAt: new Date().toISOString()
    };
  }

  let schedulerConfig = null;
  try {
    schedulerConfig = loadSchedulerConfig({ env: process.env, cwd: process.cwd() }).config;
  } catch (error) {
    console.error(`[audit-worker] Using default retry settings: ${error.message}`);
  }

  const completeAndPublished = coverage.planned > 0 &&
    coverage.completed + coverage.excluded === coverage.planned &&
    published;
  const finalizeWithRevision = (revision) => store.finalize(args.audit, {
    attemptId: args.attempt,
    retryConfig: schedulerConfig?.retry ?? {},
    expectedRevision: revision,
    clearCheckpoint: completeAndPublished,
    engineCoverage: buildEngineCoverage(coverage.results, manifest.configuration?.engines ?? []),
    engineVersions,
    engineVersionsObserved,
    plannedEvaluations: coverage.planned,
    completedEvaluations: coverage.completed,
    failedEvaluations: coverage.failed,
    excludedEvaluations: coverage.excluded,
    reusedEvaluations: reused,
    reportPath: published ? reportPath : null,
    published,
    checkpointRef,
    now: new Date()
  });

  // A concurrent state update (for example a newer reservation after a rebase)
  // must be re-read and revalidated, not blindly retried against stale state.
  let finalized;
  try {
    finalized = finalizeWithRevision(before.revision);
  } catch (error) {
    if (error?.name !== "AuditStateConflictError") throw error;
    const latest = store.read(args.audit);
    if (!latest) throw error;
    if (latest.completedAt) {
      finalized = latest;
    } else if (latest.lease && latest.lease.attemptId !== args.attempt) {
      throw new Error(
        `refusing to publish attempt ${args.attempt}: the audit is now held by ${latest.lease.attemptId}`
      );
    } else {
      finalized = finalizeWithRevision(latest.revision);
    }
  }

  // Segments are consolidated into checkpoint.ndjson.gz above. Once the audit
  // is complete and published, the recovery data is redundant: keep the report
  // and remove the whole checkpoint directory to bound repository growth.
  const auditDirectory = dirname(manifestPath(args.state, args.audit));
  const segmentsDirectory = join(auditDirectory, "checkpoints");
  if (existsSync(segmentsDirectory)) {
    for (const name of readdirSync(segmentsDirectory)) {
      if (name.startsWith("segment-") && name.endsWith(".ndjson.gz")) {
        unlinkSync(join(segmentsDirectory, name));
      }
    }
    if (finalized.completedAt) {
      rmSync(segmentsDirectory, { recursive: true, force: true });
      console.error("[audit-worker] audit complete and published; removed recovery checkpoints");
    }
  }

  const summary = {
    auditId: finalized.auditId,
    issueNumber: finalized.issueNumber,
    status: finalized.status,
    coverage: finalized.execution.coverage,
    planned: finalized.execution.plannedEvaluations,
    completed: finalized.execution.completedEvaluations,
    failed: finalized.execution.failedEvaluations,
    excluded: finalized.execution.excludedEvaluations ?? 0,
    pending: finalized.execution.pendingEvaluations,
    reusedEvaluations: finalized.execution.reusedEvaluations,
    completedAt: finalized.completedAt,
    notBefore: finalized.execution.notBefore,
    attempts: finalized.execution.attempts,
    failures: finalized.execution.failures,
    published,
    checkpointRef: finalized.checkpointRef?.path ?? null
  };
  console.log(JSON.stringify(summary, null, 2));
  if (args.summaryPath) {
    mkdirSync(dirname(args.summaryPath), { recursive: true });
    writeFileSync(args.summaryPath, `${JSON.stringify(summary, null, 2)}\n`, "utf8");
  }
  writeOutputs({
    audit_status: finalized.status,
    audit_coverage: finalized.execution.coverage,
    audit_completed: String(Boolean(finalized.completedAt))
  });
}

const args = parseArgs(process.argv.slice(2));
if (args.command === "prepare") prepare(args);
else if (args.command === "finalize") finalize(args);
else fail("Usage: node scanner/audit-worker.mjs <prepare|finalize> --audit=<id> --attempt=<id> [--state=audit-state] [--output=.scan-output]");
