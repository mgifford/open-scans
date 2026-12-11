/**
 * Hourly dispatcher.
 *
 * Runs in a lightweight job that installs Node only: no browser, no scanning
 * dependency. It reconciles durable audit state, creates the audit for the
 * most recent scheduled occurrence if one is missing, resumes unfinished
 * audits, and reserves an execution attempt before dispatching a worker.
 *
 * It never waits for a scan. The manifest, not a pending GitHub Actions run,
 * is the queue.
 *
 * Usage:
 *   node scanner/plan-audits.mjs --issues=.tmp/open-issues.json [--state=audit-state]
 *                                [--config=scheduler.config.json] [--manual-issue=401]
 *
 * Writes `.tmp/audit-plan.json` and, when running in Actions, the `due_count`
 * and `matrix` step outputs.
 *
 * @module plan-audits
 */

import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { parseScanIssue } from "./parse-issue.mjs";
import { createAuditStore, auditStateDirName } from "./audit-state-store.mjs";
import {
  createAuditManifest,
  planScheduledIssues,
  summariseAuditStatus
} from "./scheduled-audit.mjs";
import {
  formatSchedulerConfigSummary,
  loadSchedulerConfig,
  schedulerBudgetErrors,
  SchedulerConfigError
} from "./scheduler-config.mjs";
import { DEFAULT_SCAN_POLICY } from "./scan-policy.mjs";
import { renderSchedulingHealthMarkdown } from "./scheduling-health.mjs";
import { reconcileLeasesWithRuns } from "./lease-reconciliation.mjs";

const DEFAULT_LEASE_TTL_MINUTES = 180;

function parseArgs(argv) {
  const args = { issues: null, state: "audit-state", config: null, manualIssue: null, plan: ".tmp/audit-plan.json" };
  for (const raw of argv) {
    const [key, ...rest] = String(raw).split("=");
    const value = rest.join("=");
    if (key === "--issues") args.issues = value;
    else if (key === "--state") args.state = value || "audit-state";
    else if (key === "--config") args.config = value || null;
    else if (key === "--manual-issue") args.manualIssue = value;
    else if (key === "--plan") args.plan = value || ".tmp/audit-plan.json";
  }
  return args;
}

function issueEvent(issue) {
  return {
    issue: {
      number: issue.number,
      html_url: issue.url ?? issue.html_url ?? "",
      title: issue.title,
      body: issue.body ?? "",
      created_at: issue.createdAt ?? issue.created_at ?? "",
      user: { login: issue.author?.login ?? issue.user?.login ?? "unknown" },
      state: issue.state ?? "open"
    }
  };
}

function invalidConfigurationManifest({ issue, scheduledFor, trigger, config, now, error }) {
  const manifest = createAuditManifest({
    issue,
    request: {},
    scheduledFor,
    trigger,
    config: config.scheduler,
    now,
    recovered: false
  });
  manifest.status = "finished";
  manifest.completedAt = now.toISOString();
  manifest.terminalReason = "invalid-configuration";
  manifest.execution.coverage = "none";
  manifest.publication = { status: "none", reportPath: null, publishedAt: null };
  manifest.configurationError = error;
  return manifest;
}

export function planAndReserve({
  issues,
  store,
  config,
  now = new Date(),
  manualIssueNumber = null,
  manualRequestedAt = now,
  runId = String(Date.now()),
  activeOrigins = new Map(),
  stateDirectory = "audit-state"
} = {}) {
  const recovered = [];
  const ledger = store.list();
  const plan = planScheduledIssues({
    issues,
    now,
    schedulerConfig: config.scheduler,
    audits: ledger.audits,
    manualIssueNumber,
    manualRequestedAt,
    activeOrigins
  });

  const reserved = [];
  for (const item of plan.due) {
    const attemptId = `${runId}-${auditStateDirName(item.auditId)}`;
    let manifest = store.read(item.auditId);

    if (!manifest) {
      const parsed = parseScanIssue(issueEvent(item.issue));
      if (!parsed?.ok || !parsed.value) {
        const invalid = invalidConfigurationManifest({
          issue: item.issue,
          scheduledFor: item.scheduledFor,
          trigger: item.trigger,
          config,
          now,
          error: parsed?.errors?.join("; ") ?? "issue could not be parsed"
        });
        store.createIfAbsent(invalid);
        recovered.push({
          auditId: invalid.auditId,
          issueNumber: invalid.issueNumber,
          action: "rejected",
          reason: invalid.configurationError
        });
        continue;
      }
      manifest = createAuditManifest({
        issue: item.issue,
        request: {
          ...parsed.value,
          resolvedBrowser: parsed.value.browser,
          crawlBaseUrl: parsed.crawlBaseUrl,
          // `needsCrawl` and `crawlPageCount` are top-level parse results, not
          // fields of `parsed.value`. Omitting them disabled discovery on the
          // worker and silently scanned only the seed URL.
          needsCrawl: parsed.needsCrawl,
          crawlPageCount: parsed.crawlPageCount ?? null
        },
        scheduledFor: item.scheduledFor,
        trigger: item.trigger,
        config: { ...config.scheduler, maxRetries: config.batch.maxRetries },
        now,
        recovered: item.reason === "recovered-missed-occurrence"
      });
      manifest = store.createIfAbsent(manifest).manifest;
    }

    const ttlMinutes = Number(
      process.env.OPEN_SCANS_LEASE_TTL_MINUTES ??
      config.scheduler.leaseTtlMinutes ??
      DEFAULT_LEASE_TTL_MINUTES
    );
    let reservedManifest;
    try {
      reservedManifest = store.reserve(item.auditId, {
        attemptId,
        workerId: `github-run-${runId}`,
        ttlMs: Math.max(15, ttlMinutes) * 60_000,
        now
      });
    } catch (error) {
      // A lease race or an exhausted budget must not block the other audits.
      recovered.push({
        auditId: item.auditId,
        issueNumber: item.issueNumber,
        action: "not-reserved",
        reason: error.message
      });
      continue;
    }

    reserved.push({
      auditId: reservedManifest.auditId,
      issueNumber: reservedManifest.issueNumber,
      issueTitle: reservedManifest.issueTitle,
      scheduledFor: reservedManifest.scheduledFor,
      deadlineAt: reservedManifest.deadlineAt,
      trigger: reservedManifest.trigger,
      attemptId,
      manifestPath: join(
        stateDirectory,
        `issue-${reservedManifest.issueNumber}`,
        auditStateDirName(reservedManifest.auditId),
        "manifest.json"
      ),
      mode: item.mode,
      reason: item.reason,
      origin: item.origin,
      timeZone: reservedManifest.timeZone ?? config.scheduler.timeZone,
      scheduledForLocalDate: reservedManifest.scheduledForLocalDate ?? null,
      attempt: reservedManifest.execution.attempts,
      artifactName: auditStateDirName(reservedManifest.auditId),
      resolvedBrowser: reservedManifest.configuration?.resolvedBrowser ??
        reservedManifest.configuration?.browser ??
        "chromium"
    });

    if (item.mode === "create") {
      recovered.push({
        auditId: reservedManifest.auditId,
        issueNumber: reservedManifest.issueNumber,
        action: "created",
        recovered: reservedManifest.recovered
      });
    }
  }

  // Every outstanding audit, not only the dispatched ones, is reported so the
  // workflow can publish a health summary and operators can see what is stuck.
  // Re-read after reservation: the audit that was just created must appear in
  // the health summary even though the snapshot that planned it did not.
  const finalLedger = store.list();
  const outstanding = finalLedger.audits
    .filter((audit) => !audit.completedAt)
    .map((audit) => ({
      auditId: audit.auditId,
      issueNumber: audit.issueNumber,
      origin: audit.scope?.allowedOrigins?.[0] ?? null,
      scheduledFor: audit.scheduledFor,
      deadlineAt: audit.deadlineAt,
      ...summariseAuditStatus(audit, now)
    }));

  return {
    dispatched: reserved,
    skipped: plan.skipped,
    recovered,
    outstanding,
    audits: finalLedger.audits.length,
    maxWorkers: config.scheduler.maxConcurrentWorkers,
    capacity: plan.capacity,
    problems: ledger.problems
  };
}

export function writePlanOutputs(plan, { planPath, outputFile = process.env.GITHUB_OUTPUT } = {}) {
  if (planPath) {
    mkdirSync(dirname(planPath), { recursive: true });
    writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`, "utf8");
  }
  if (outputFile) {
    appendFileSync(outputFile, `due_count=${plan.dispatched.length}\n`, "utf8");
    appendFileSync(outputFile, `matrix=${JSON.stringify(plan.dispatched)}\n`, "utf8");
    appendFileSync(outputFile, `outstanding_count=${plan.outstanding.length}\n`, "utf8");
    appendFileSync(outputFile, `max_workers=${plan.maxWorkers ?? 2}\n`, "utf8");
  }
}

function fetchRunStatus(runId) {
  const repository = process.env.GITHUB_REPOSITORY;
  if (!repository) return null;
  const result = spawnSync("gh", [
    "api",
    `repos/${repository}/actions/runs/${runId}`,
    "--jq",
    "{databaseId:.id,status:.status,conclusion:.conclusion}"
  ], { encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(result.stderr?.trim() || `gh api failed for run ${runId}`);
  }
  return JSON.parse(result.stdout);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.manualIssue) {
    args.manualIssue = process.env.MANUAL_ISSUE_NUMBER || null;
  }
  if (!args.issues) {
    console.error("Usage: node scanner/plan-audits.mjs --issues=<open-issues.json> [--state=audit-state] [--manual-issue=401]");
    process.exitCode = 1;
    return;
  }

  let loaded;
  try {
    loaded = loadSchedulerConfig({
      env: args.config
        ? { ...process.env, OPEN_SCANS_SCHEDULER_CONFIG: args.config }
        : process.env,
      cwd: process.cwd()
    });
  } catch (error) {
    if (error instanceof SchedulerConfigError) {
      console.error(`[config] ${error.message}`);
      console.error("[config] Fix scheduler.config.json or the OPEN_SCANS_* environment overrides; nothing was dispatched.");
      process.exitCode = 1;
      return;
    }
    throw error;
  }

  const config = loaded.config;
  const scanPolicy = {
    totalScanTimeoutMs: Number(process.env.TOTAL_SCAN_TIMEOUT_MS ?? DEFAULT_SCAN_POLICY.totalScanTimeoutMs),
    timeoutBufferMs: Number(process.env.TOTAL_SCAN_TIMEOUT_BUFFER_MS ?? DEFAULT_SCAN_POLICY.timeoutBufferMs)
  };
  const budgetErrors = schedulerBudgetErrors(config, scanPolicy);
  if (budgetErrors.length > 0) {
    console.error(`[config] ${budgetErrors.join("\n[config] ")}`);
    console.error("[config] Fix scheduler.config.json so the batch budget fits the scanner wall clock; nothing was dispatched.");
    process.exitCode = 1;
    return;
  }

  if (!config.scheduler.enabled && !args.manualIssue) {
    console.log("[dispatcher] scheduler.enabled is false; no audits dispatched. Manual dispatch is still allowed.");
    writePlanOutputs(
      { dispatched: [], skipped: [], recovered: [], outstanding: [], audits: 0, problems: [] },
      { planPath: args.plan }
    );
    return;
  }

  let issues;
  try {
    issues = JSON.parse(readFileSync(args.issues, "utf8"));
  } catch (error) {
    console.error(`[dispatcher] Cannot read ${args.issues}: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  if (!Array.isArray(issues)) {
    console.error(`[dispatcher] ${args.issues} must contain a JSON array of issues`);
    process.exitCode = 1;
    return;
  }

  const store = createAuditStore(args.state);
  const now = new Date();
  const runId = String(process.env.GITHUB_RUN_ID ?? now.getTime());

  // A cancelled or failed run must not hold its lease for the full TTL. The
  // Actions API is authoritative; an unavailable API falls back to the TTL.
  const beforeReconcile = store.list();
  const reconciliation = reconcileLeasesWithRuns({
    store,
    audits: beforeReconcile.audits,
    now,
    fetchRun: fetchRunStatus
  });
  if (reconciliation.released.length || reconciliation.kept.length || reconciliation.errors.length) {
    console.error(
      `[dispatcher] leases: released=${reconciliation.released.length} kept=${reconciliation.kept.length} errors=${reconciliation.errors.length}`
    );
  }
  for (const error of reconciliation.errors) {
    console.error(`[dispatcher] lease reconcile failed for ${error.auditId} (run ${error.runId}): ${error.error}`);
  }

  try {
    store.prune({ maxAgeDays: config.scheduler.maxAuditStateAgeDays, now });
  } catch (error) {
    console.error(`[state] Prune failed (continuing): ${error.message}`);
  }

  const plan = planAndReserve({
    issues,
    store,
    config,
    now,
    manualIssueNumber: args.manualIssue,
    manualRequestedAt: now,
    runId,
    stateDirectory: args.state
  });

  console.error(`[dispatcher] ${formatSchedulerConfigSummary({ config, sourcePath: loaded.sourcePath })}`);
  console.error(`[dispatcher] known audits=${plan.audits} outstanding=${plan.outstanding.length} dispatched=${plan.dispatched.length} skipped=${plan.skipped.length} capacity=${plan.capacity.available}/${plan.capacity.maxWorkers}`);
  for (const problem of plan.problems) {
    console.error(`[state] Ignoring damaged manifest ${problem.path}: ${problem.error}`);
  }
  for (const item of plan.dispatched) {
    console.error(`[dispatcher] dispatch ${item.auditId} issue #${item.issueNumber} ${item.mode} (${item.reason}), attempt ${item.attempt} until ${item.deadlineAt}`);
  }
  for (const item of plan.skipped) {
    console.error(`[dispatcher] skip issue #${item.issueNumber}: ${item.reason}`);
  }
  for (const item of plan.recovered) {
    console.error(`[dispatcher] ${item.action} ${item.auditId}${item.reason ? `: ${item.reason}` : ""}`);
  }

  writePlanOutputs(plan, { planPath: args.plan });

  if (process.env.GITHUB_STEP_SUMMARY) {
    const repository = process.env.GITHUB_REPOSITORY ?? "";
    const runUrl = repository && process.env.GITHUB_RUN_ID
      ? `https://github.com/${repository}/actions/runs/${process.env.GITHUB_RUN_ID}`
      : null;
    appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      renderSchedulingHealthMarkdown(plan, {
        repository,
        runUrl,
        timeZone: config.scheduler.timeZone
      }),
      "utf8"
    );
  }

  if (plan.dispatched.length === 0) console.log("[dispatcher] No audit work is due.");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (!existsSync("scheduler.config.json") && !process.env.OPEN_SCANS_SCHEDULER_CONFIG) {
    // The defaults are valid; this is only a hint, not a failure.
    console.error("[config] scheduler.config.json not found; using built-in defaults");
  }
  main();
}
