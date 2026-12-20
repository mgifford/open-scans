import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

import { createAuditStore } from "../../scanner/audit-state-store.mjs";
import { cloneSchedulerConfig } from "../../scanner/scheduler-config.mjs";
import { planAndReserve } from "../../scanner/plan-audits.mjs";
import { appendResult, writeCheckpointHeader } from "../../scanner/scan-checkpoint.mjs";

const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const NOW = new Date("2026-11-23T09:00:00Z");

function issue(overrides = {}) {
  return {
    number: 401,
    title: "SUNDAY: ALL Complete audit - Report a Goose",
    url: "https://github.com/mgifford/open-scans/issues/401",
    createdAt: "2026-11-19T10:59:41Z",
    state: "open",
    body: "### URLs\n\nhttps://mgifford.github.io/record-a-goose-sighting/\n",
    author: { login: "mgifford" },
    ...overrides
  };
}

function withWorkspace(fn) {
  const root = mkdtempSync(join(tmpdir(), "open-scans-dispatch-"));
  try {
    return fn(root, createAuditStore(join(root, "audit-state")));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function config(overrides = {}) {
  const value = cloneSchedulerConfig();
  value.scheduler.completionWindowHours = 24;
  value.scheduler.recoveryWindowHours = 6;
  value.scheduler.maxJobsPerDispatch = 4;
  value.batch.maxRetries = 2;
  return { ...value, ...overrides };
}

test("the dispatcher creates, freezes and reserves a missed Sunday audit", () => {
  withWorkspace((root, store) => {
    const plan = planAndReserve({
      issues: [issue()],
      store,
      config: config(),
      now: NOW,
      runId: "run-1",
      stateDirectory: join(root, "audit-state")
    });

    assert.equal(plan.dispatched.length, 1);
    assert.equal(plan.recovered[0].action, "created");
    assert.equal(plan.recovered[0].recovered, true);
    assert.equal(plan.dispatched[0].auditId, "issue-401-2026-11-22T05:00:00.000Z");
    assert.equal(plan.dispatched[0].timeZone, "America/Toronto");
    assert.equal(plan.dispatched[0].scheduledForLocalDate, "2026-11-22");
    assert.equal(plan.dispatched[0].attempt, 1);
    assert.equal(plan.dispatched[0].deadlineAt, "2026-11-23T05:00:00.000Z");
    assert.equal(plan.dispatched[0].resolvedBrowser, "chromium");
    assert.match(plan.dispatched[0].artifactName, /^issue-401-2026-11-22T05-00-00-000Z$/);
    assert.equal(plan.outstanding.length, 1);

    const manifest = store.read(plan.dispatched[0].auditId);
    assert.equal(manifest.scope.allowedPathPrefixes[0], "/record-a-goose-sighting/");
    assert.deepEqual(manifest.configuration.requestedUrls, [
      "https://mgifford.github.io/record-a-goose-sighting/"
    ]);
    assert.equal(manifest.configuration.needsCrawl, true, "single-URL issues must retain crawl discovery");
    assert.equal(manifest.configuration.crawlBaseUrl, "https://mgifford.github.io/record-a-goose-sighting/");
    assert.equal(manifest.lease.attemptId, "run-1-issue-401-2026-11-22T05-00-00-000Z");
    assert.equal(manifest.recovered, true);
  });
});

test("the next hourly dispatch does not duplicate a reserved audit", () => {
  withWorkspace((root, store) => {
    const options = { issues: [issue()], store, config: config(), runId: "run-1", stateDirectory: join(root, "audit-state") };
    planAndReserve({ ...options, now: NOW });
    const second = planAndReserve({ ...options, now: new Date("2026-11-23T10:00:00Z"), runId: "run-2" });

    assert.equal(second.dispatched.length, 0);
    assert.deepEqual(second.skipped, [{ issueNumber: 401, reason: "lease-active" }]);
  });
});

test("an expired lease is recovered on a later dispatch", () => {
  withWorkspace((root, store) => {
    const stateDirectory = join(root, "audit-state");
    const options = { issues: [issue()], store, config: config(), runId: "run-1", stateDirectory };
    const first = planAndReserve({ ...options, now: NOW });
    const auditId = first.dispatched[0].auditId;

    assert.equal(store.read(auditId).lease.attemptId, first.dispatched[0].attemptId);

    const second = planAndReserve({
      ...options,
      now: new Date("2026-11-23T13:00:00Z"),
      runId: "run-3"
    });
    assert.equal(second.dispatched.length, 1);
    assert.equal(second.dispatched[0].mode, "resume");
    assert.equal(second.dispatched[0].attempt, 2);
  });
});

test("a partial attempt is retried after its backoff, and a complete one is not", () => {
  withWorkspace((root, store) => {
    const stateDirectory = join(root, "audit-state");
    const first = planAndReserve({
      issues: [issue()],
      store,
      config: config(),
      now: NOW,
      runId: "run-1",
      stateDirectory
    });
    const { auditId, attemptId } = first.dispatched[0];

    store.finalize(auditId, {
      attemptId,
      plannedEvaluations: 10,
      completedEvaluations: 6,
      failedEvaluations: 1,
      now: new Date("2026-11-23T09:30:00Z"),
      retryConfig: { initialDelayMinutes: 15, maxDelayMinutes: 120, jitter: false }
    });

    const backingOff = planAndReserve({
      issues: [issue()],
      store,
      config: config(),
      now: new Date("2026-11-23T09:35:00Z"),
      runId: "run-2",
      stateDirectory
    });
    assert.deepEqual(backingOff.skipped, [{ issueNumber: 401, reason: "retry-backoff" }]);

    const second = planAndReserve({
      issues: [issue()],
      store,
      config: config(),
      now: new Date("2026-11-23T09:46:00Z"),
      runId: "run-3",
      stateDirectory
    });
    assert.equal(second.dispatched.length, 1);
    assert.equal(second.dispatched[0].mode, "resume");

    store.finalize(second.dispatched[0].auditId, {
      attemptId: second.dispatched[0].attemptId,
      plannedEvaluations: 10,
      completedEvaluations: 10,
      failedEvaluations: 0,
      published: true,
      now: new Date("2026-11-23T09:55:00Z")
    });

    const complete = planAndReserve({
      issues: [issue()],
      store,
      config: config(),
      now: new Date("2026-11-23T10:00:00Z"),
      runId: "run-4",
      stateDirectory
    });
    assert.equal(complete.dispatched.length, 0);
    assert.deepEqual(complete.skipped, [{ issueNumber: 401, reason: "occurrence-complete" }]);
  });
});

test("an unparseable issue becomes a terminal audit instead of an hourly retry loop", () => {
  withWorkspace((root, store) => {
    const broken = issue({ number: 402, title: "SUNDAY: broken", body: "no URL here" });
    const plan = planAndReserve({
      issues: [broken],
      store,
      config: config(),
      now: NOW,
      runId: "run-1",
      stateDirectory: join(root, "audit-state")
    });
    assert.equal(plan.dispatched.length, 0);
    assert.equal(plan.recovered[0].action, "rejected");

    const second = planAndReserve({
      issues: [broken],
      store,
      config: config(),
      now: new Date("2026-11-23T10:00:00Z"),
      runId: "run-2",
      stateDirectory: join(root, "audit-state")
    });
    assert.deepEqual(second.skipped, [{ issueNumber: 402, reason: "invalid-configuration" }]);
  });
});

test("the worker prepares a frozen event and finalizes honest coverage", () => {
  withWorkspace((root, store) => {
    const stateDirectory = join(root, "audit-state");
    const output = join(root, ".scan-output");
    const eventPath = join(root, ".tmp", "audit-issue-event.json");
    const planned = planAndReserve({
      issues: [issue()],
      store,
      config: config(),
      now: NOW,
      runId: "run-1",
      stateDirectory
    });
    const { auditId, attemptId } = planned.dispatched[0];

    const prepare = execFileSync(process.execPath, [
      join(REPO_ROOT, "scanner", "audit-worker.mjs"),
      "prepare",
      `--audit=${auditId}`,
      `--attempt=${attemptId}`,
      `--state=${stateDirectory}`,
      `--output=${output}`,
      `--event=${eventPath}`
    ], { cwd: REPO_ROOT, encoding: "utf8", env: { ...process.env, GITHUB_OUTPUT: "" } });
    assert.match(prepare, /"run":true/);
    const event = JSON.parse(readFileSync(eventPath, "utf8"));
    assert.equal(event.issue.number, 401);
    assert.match(event.issue.body, /record-a-goose-sighting/);

    mkdirSync(output, { recursive: true });
    writeCheckpointHeader(output, {
      issueNumber: 401,
      auditId,
      targets: [
        "https://mgifford.github.io/record-a-goose-sighting/",
        "https://mgifford.github.io/record-a-goose-sighting/steps/"
      ]
    });
    const completeEngine = { executed: true, error: null, counts: { failed: 0 } };
    appendResult(output, {
      submittedUrl: "https://mgifford.github.io/record-a-goose-sighting/",
      normalizedUrl: "https://mgifford.github.io/record-a-goose-sighting/",
      error: null,
      axe: completeEngine,
      alfa: completeEngine,
      equalAccess: completeEngine,
      accesslint: completeEngine,
      sa11y: completeEngine,
      qualweb: completeEngine,
      reflowRisk: { executed: true, error: null, result: "passed" },
      semantica11y: { executed: true, error: null }
    });
    appendResult(output, { submittedUrl: "https://mgifford.github.io/record-a-goose-sighting/steps/", normalizedUrl: "https://mgifford.github.io/record-a-goose-sighting/steps/", error: "timeout" });
    writeFileSync(join(output, "report.json"), "{}\n", "utf8");
    const liveSegments = join(stateDirectory, "issue-401", "issue-401-2026-11-22T05-00-00-000Z", "checkpoints");
    mkdirSync(liveSegments, { recursive: true });
    writeFileSync(join(liveSegments, "segment-2026-12-10T22-00-00-000Z-000-a.ndjson.gz"), "placeholder", "utf8");

    const finalize = execFileSync(process.execPath, [
      join(REPO_ROOT, "scanner", "audit-worker.mjs"),
      "finalize",
      `--audit=${auditId}`,
      `--attempt=${attemptId}`,
      `--state=${stateDirectory}`,
      `--output=${output}`,
      `--summary=${join(root, ".tmp", "audit-summary.json")}`
    ], { cwd: REPO_ROOT, encoding: "utf8", env: { ...process.env, GITHUB_OUTPUT: "" } });
    assert.match(finalize, /"coverage": "partial"/);

    const manifest = store.read(auditId);
    assert.equal(manifest.execution.coverage, "partial");
    assert.equal(manifest.execution.completedEvaluations, 1);
    assert.equal(manifest.execution.failedEvaluations, 1);
    assert.equal(manifest.execution.failures, 1);
    assert.equal(manifest.engineCoverage.axe.planned, 2);
    assert.equal(manifest.engineCoverage.axe.retryPending, 1);
    assert.equal(manifest.lease, null);
    assert.match(manifest.checkpointRef.path, /checkpoint\.ndjson\.gz$/);

    // Segment files are consolidated and removed; the consolidated checkpoint
    // remains because this attempt is partial.
    const segmentsDirectory = join(stateDirectory, "issue-401", "issue-401-2026-11-22T05-00-00-000Z", "checkpoints");
    assert.equal(existsSync(join(segmentsDirectory, "segment-placeholder.ndjson.gz")), false);

    // A later attempt restores the checkpoint with a usable header, so the
    // resumed scan knows which URLs are already complete.
    store.reserve(auditId, {
      attemptId: "attempt-2",
      workerId: "run-2",
      now: new Date("2026-11-23T11:00:00Z")
    });
    const restoredOutput = join(root, ".scan-output-2");
    execFileSync(process.execPath, [
      join(REPO_ROOT, "scanner", "audit-worker.mjs"),
      "prepare",
      `--audit=${auditId}`,
      "--attempt=attempt-2",
      `--state=${stateDirectory}`,
      `--output=${restoredOutput}`,
      `--event=${join(root, ".tmp", "audit-issue-event-2.json")}`
    ], { cwd: REPO_ROOT, encoding: "utf8", env: { ...process.env, GITHUB_OUTPUT: "" } });

    const restoredLines = readFileSync(join(restoredOutput, "checkpoints", "results.ndjson"), "utf8")
      .trim().split("\n").map((line) => JSON.parse(line));
    assert.equal(restoredLines[0].type, "header");
    assert.equal(restoredLines[0].auditId, auditId);
    assert.equal(restoredLines.filter((entry) => entry.type === "result").length, 2);
  });
});

test("the worker refuses to run when the lease belongs to another attempt", () => {
  withWorkspace((root, store) => {
    const stateDirectory = join(root, "audit-state");
    const planned = planAndReserve({
      issues: [issue()],
      store,
      config: config(),
      now: NOW,
      runId: "run-1",
      stateDirectory
    });
    assert.throws(
      () => execFileSync(process.execPath, [
        join(REPO_ROOT, "scanner", "audit-worker.mjs"),
        "prepare",
        `--audit=${planned.dispatched[0].auditId}`,
        "--attempt=someone-else",
        `--state=${stateDirectory}`,
        `--output=${join(root, ".scan-output")}`,
        `--event=${join(root, "event.json")}`
      ], { cwd: REPO_ROOT, encoding: "utf8", stdio: "pipe", env: { ...process.env, GITHUB_OUTPUT: "" } }),
      (error) => /refusing to scan/.test(String(error.stderr))
    );
  });
});

test("a newly planned scheduled manifest freezes the explicit target scope without crawling", () => {
  withWorkspace((root, store) => {
    const fixture = JSON.parse(
      readFileSync(new URL("../fixtures/issue-494-explicit-target.json", import.meta.url), "utf8")
    ).issue;
    const scopedIssue = {
      number: fixture.number,
      title: fixture.title,
      url: fixture.html_url,
      createdAt: fixture.created_at,
      state: "open",
      body: fixture.body,
      author: fixture.user
    };
    const stateDirectory = join(root, "audit-state");
    const target = "https://openassessittoolkit.github.io/accessible_u/before_u.html";

    const plan = planAndReserve({
      issues: [scopedIssue],
      store,
      config: config(),
      now: new Date("2026-12-20T15:00:00Z"),
      runId: "run-explicit",
      stateDirectory
    });

    assert.equal(plan.dispatched.length, 1);
    const auditId = plan.dispatched[0].auditId;
    const manifest = store.read(auditId);
    assert.deepEqual(manifest.configuration.requestedUrls, [target]);
    assert.equal(manifest.configuration.needsCrawl, false);
    assert.equal(manifest.configuration.crawlBaseUrl, null);
    assert.equal(manifest.configuration.crawlPageCount, null);
    assert.equal(manifest.scope.seedUrl, target);
    assert.deepEqual(manifest.scope.allowedOrigins, ["https://openassessittoolkit.github.io"]);
    assert.deepEqual(manifest.scope.allowedPathPrefixes, ["/accessible_u/"]);

    // Editing the issue later must not widen an already planned audit.
    const edited = {
      ...scopedIssue,
      body: scopedIssue.body.replace(
        target,
        `${target}\n- https://openassessittoolkit.github.io/accessible_u/after_u.html`
      )
    };
    planAndReserve({
      issues: [edited],
      store,
      config: config(),
      now: new Date("2026-12-20T16:00:00Z"),
      runId: "run-explicit-2",
      stateDirectory
    });
    assert.deepEqual(store.read(auditId).configuration.requestedUrls, [target]);
  });
});
