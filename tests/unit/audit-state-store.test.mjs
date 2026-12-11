import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";

import {
  AuditStateConflictError,
  AuditStateError,
  auditDirectory,
  createAuditStore,
  manifestPath
} from "../../scanner/audit-state-store.mjs";
import { createAuditManifest } from "../../scanner/scheduled-audit.mjs";

function withStore(fn) {
  const root = mkdtempSync(join(tmpdir(), "open-scans-state-"));
  try {
    return fn(createAuditStore(root), root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

function sampleManifest(overrides = {}) {
  const manifest = createAuditManifest({
    issue: {
      number: 401,
      title: "SUNDAY: ALL Complete audit - Report a Goose",
      url: "https://github.com/mgifford/open-scans/issues/401"
    },
    request: {
      engines: ["axe", "alfa"],
      browser: "chromium",
      crawlBaseUrl: "https://mgifford.github.io/record-a-goose-sighting/"
    },
    scheduledFor: "2026-11-22T00:00:00Z",
    config: { completionWindowHours: 24, maxRetries: 2 },
    now: new Date("2026-11-22T00:15:00Z")
  });
  manifest.execution.plannedEvaluations = 10;
  manifest.execution.pendingEvaluations = 10;
  return { ...manifest, ...overrides };
}

test("createIfAbsent is idempotent for the same audit id", () => {
  withStore((store) => {
    const manifest = sampleManifest();
    const first = store.createIfAbsent(manifest);
    assert.equal(first.created, true);
    assert.equal(first.manifest.revision, 0);

    const second = store.createIfAbsent(sampleManifest({ issueTitle: "changed" }));
    assert.equal(second.created, false);
    assert.equal(second.manifest.issueTitle, manifest.issueTitle);
    assert.equal(second.manifest.revision, 0);
  });
});

test("invalid audit ids and manifest fields are rejected before writing", () => {
  withStore((store, root) => {
    assert.throws(
      () => store.createIfAbsent(sampleManifest({ auditId: "../../etc/passwd" })),
      (error) => error instanceof AuditStateError && /Invalid audit id/.test(error.message)
    );
    assert.throws(
      () => store.createIfAbsent(sampleManifest({ deadlineAt: "soon" })),
      (error) => error instanceof AuditStateError && /deadlineAt/.test(error.message)
    );
    assert.equal(store.list().audits.length, 0);
    assert.ok(root);
  });
});

test("updates increment the revision and guard the expected revision", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    const updated = store.update(created.auditId, (manifest) => {
      manifest.status = "running";
      return manifest;
    });
    assert.equal(updated.revision, 1);
    assert.equal(updated.status, "running");

    assert.throws(
      () => store.update(created.auditId, (manifest) => manifest, { expectedRevision: 0 }),
      (error) => error instanceof AuditStateConflictError && /expected revision 0, found 1/.test(error.message)
    );
  });
});

test("identity fields cannot be changed by an update", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    assert.throws(
      () => store.update(created.auditId, (manifest) => {
        manifest.scheduledFor = "2026-11-29T00:00:00.000Z";
        return manifest;
      }),
      /must not change scheduledFor/
    );
  });
});

test("reserve takes a lease and refuses a concurrent reservation", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    const reserved = store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      ttlMs: 60 * 60_000,
      now: new Date("2026-11-22T00:20:00Z")
    });
    assert.equal(reserved.execution.attempts, 1);
    assert.equal(reserved.status, "running");
    assert.equal(reserved.lease.attemptId, "attempt-1");
    assert.equal(reserved.lease.expiresAt, "2026-11-22T01:20:00.000Z");

    assert.throws(
      () => store.reserve(created.auditId, {
        attemptId: "attempt-2",
        workerId: "run-2",
        now: new Date("2026-11-22T00:30:00Z")
      }),
      /active lease until/
    );
  });
});

test("re-reserving the same attempt is idempotent", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    const first = store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });
    const again = store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:21:00Z")
    });
    assert.equal(again.execution.attempts, first.execution.attempts);
    assert.equal(again.lease.attemptId, "attempt-1");
  });
});

test("an expired lease is reconciled back to queued", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      ttlMs: 60 * 60_000,
      now: new Date("2026-11-22T00:20:00Z")
    });

    assert.equal(store.reconcileLease(created.auditId, { now: new Date("2026-11-22T00:40:00Z") }), null);
    const reconciled = store.reconcileLease(created.auditId, { now: new Date("2026-11-22T02:00:00Z") });
    assert.equal(reconciled.status, "queued");
    assert.equal(reconciled.lease, null);
    // The reservation still counts as an attempt, but not as a failure.
    assert.equal(reconciled.execution.attempts, 1);
    assert.equal(reconciled.execution.failures, 0);
  });
});

test("an unexpired lease is only cleared when the run status is verified", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "github-run-1",
      ttlMs: 180 * 60_000,
      now: new Date("2026-11-22T00:20:00Z")
    });

    assert.equal(store.reconcileLease(created.auditId, { now: new Date("2026-11-22T00:30:00Z") }), null);
    const forced = store.reconcileLease(created.auditId, {
      now: new Date("2026-11-22T00:30:00Z"),
      force: true
    });
    assert.equal(forced.status, "queued");
    assert.equal(forced.lease, null);
  });
});

test("finalize records partial coverage and schedules a bounded retry", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });

    const finalized = store.finalize(created.auditId, {
      attemptId: "attempt-1",
      plannedEvaluations: 10,
      completedEvaluations: 7,
      failedEvaluations: 1,
      reportPath: "reports/issues/issue-401/run/report.html",
      published: true,
      now: new Date("2026-11-22T00:50:00Z"),
      retryConfig: { initialDelayMinutes: 15, maxDelayMinutes: 120, jitter: false }
    });

    assert.equal(finalized.status, "queued");
    assert.equal(finalized.execution.coverage, "partial");
    assert.equal(finalized.execution.completedEvaluations, 7);
    assert.equal(finalized.execution.failedEvaluations, 1);
    assert.equal(finalized.execution.pendingEvaluations, 2);
    assert.equal(finalized.execution.failures, 1);
    assert.equal(finalized.lease, null);
    assert.equal(finalized.publication.status, "partial");
    assert.equal(finalized.publication.reportPath, "reports/issues/issue-401/run/report.html");
    assert.equal(finalized.execution.notBefore, "2026-11-22T01:05:00.000Z");
  });
});

test("finalize marks a fully covered audit complete", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });
    const finalized = store.finalize(created.auditId, {
      attemptId: "attempt-1",
      plannedEvaluations: 10,
      completedEvaluations: 10,
      failedEvaluations: 0,
      published: true,
      now: new Date("2026-11-22T00:50:00Z")
    });
    assert.equal(finalized.status, "finished");
    assert.equal(finalized.execution.coverage, "complete");
    assert.equal(finalized.execution.failures, 0);
    assert.equal(finalized.completedAt, "2026-11-22T00:50:00.000Z");
    assert.equal(finalized.publication.status, "complete");
  });
});

test("complete coverage without a published report stays retryable", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });
    const unpublished = store.finalize(created.auditId, {
      attemptId: "attempt-1",
      plannedEvaluations: 10,
      completedEvaluations: 10,
      failedEvaluations: 0,
      published: false,
      now: new Date("2026-11-22T00:50:00Z"),
      retryConfig: { initialDelayMinutes: 15, jitter: false }
    });

    assert.equal(unpublished.execution.coverage, "complete");
    assert.equal(unpublished.status, "queued");
    assert.equal(unpublished.completedAt, null);
    assert.equal(unpublished.publication.status, "none");
    assert.equal(unpublished.execution.failures, 1);

    store.reserve(created.auditId, {
      attemptId: "attempt-2",
      workerId: "run-2",
      now: new Date("2026-11-22T01:10:00Z")
    });
    const published = store.finalize(created.auditId, {
      attemptId: "attempt-2",
      plannedEvaluations: 10,
      completedEvaluations: 10,
      failedEvaluations: 0,
      published: true,
      reportPath: "reports/issues/issue-401/run/report.json",
      now: new Date("2026-11-22T01:15:00Z")
    });
    assert.equal(published.status, "finished");
    assert.equal(published.completedAt, "2026-11-22T01:15:00.000Z");
    assert.equal(published.publication.status, "complete");
  });
});

test("excluded evaluations finish the audit without counting as success", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });
    const finalized = store.finalize(created.auditId, {
      attemptId: "attempt-1",
      plannedEvaluations: 10,
      completedEvaluations: 9,
      failedEvaluations: 0,
      excludedEvaluations: 1,
      published: true,
      now: new Date("2026-11-22T00:50:00Z")
    });
    assert.equal(finalized.status, "finished");
    assert.equal(finalized.execution.coverage, "partial");
    assert.equal(finalized.execution.excludedEvaluations, 1);
    assert.equal(finalized.execution.pendingEvaluations, 0);
    assert.equal(finalized.completedAt, "2026-11-22T00:50:00.000Z");
    assert.equal(finalized.execution.percentage, undefined);
  });
});

test("finalize refuses to apply against a stale revision", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });
    assert.throws(
      () => store.finalize(created.auditId, {
        attemptId: "attempt-1",
        plannedEvaluations: 10,
        completedEvaluations: 10,
        published: true,
        expectedRevision: 0,
        now: new Date("2026-11-22T00:50:00Z")
      }),
      (error) => error instanceof AuditStateConflictError && /expected revision 0, found 1/.test(error.message)
    );
  });
});

test("clearCheckpoint drops the reference on complete publication", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest({
      checkpointRef: { path: "checkpoints/checkpoint.ndjson.gz", encoding: "gzip" }
    })).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });
    const finalized = store.finalize(created.auditId, {
      attemptId: "attempt-1",
      plannedEvaluations: 10,
      completedEvaluations: 10,
      published: true,
      clearCheckpoint: true,
      now: new Date("2026-11-22T00:50:00Z")
    });
    assert.equal(finalized.completedAt, "2026-11-22T00:50:00.000Z");
    assert.equal(finalized.checkpointRef, null);
  });
});

test("a stale attempt cannot finalize over a newer lease", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-2",
      workerId: "run-2",
      now: new Date("2026-11-22T02:00:00Z")
    });
    assert.throws(
      () => store.finalize(created.auditId, {
        attemptId: "attempt-1",
        plannedEvaluations: 10,
        completedEvaluations: 10,
        now: new Date("2026-11-22T02:10:00Z")
      }),
      (error) => error instanceof AuditStateConflictError && /no longer holds the lease/.test(error.message)
    );
  });
});

test("list reports corrupt manifests without hiding valid ones", () => {
  withStore((store, root) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    const corruptPath = join(dirname(manifestPath(root, created.auditId)), "manifest.json");
    assert.equal(corruptPath, manifestPath(root, created.auditId));
    writeFileSync(corruptPath, "{ not json", "utf8");

    const result = store.list();
    assert.equal(result.audits.length, 0);
    assert.equal(result.problems.length, 1);
    assert.match(result.problems[0].error, /JSON/);
  });
});

test("prune removes only old terminal audits", () => {
  withStore((store) => {
    const old = sampleManifest({
      auditId: "issue-401-2026-01-04T00:00:00.000Z",
      scheduledFor: "2026-01-04T00:00:00.000Z",
      deadlineAt: "2026-01-05T00:00:00.000Z",
      createdAt: "2026-01-04T00:15:00.000Z",
      updatedAt: "2026-01-04T01:00:00.000Z",
      completedAt: "2026-01-04T01:00:00.000Z",
      status: "finished",
      execution: { ...sampleManifest().execution, coverage: "complete" }
    });
    const unfinished = sampleManifest({
      auditId: "issue-402-2026-01-04T00:00:00.000Z",
      issueNumber: 402,
      scheduledFor: "2026-01-04T00:00:00.000Z",
      deadlineAt: "2026-01-05T00:00:00.000Z",
      createdAt: "2026-01-04T00:15:00.000Z",
      updatedAt: "2026-01-04T01:00:00.000Z"
    });

    store.createIfAbsent(old);
    store.createIfAbsent(unfinished);

    const removed = store.prune({ maxAgeDays: 30, now: new Date("2026-12-10T00:00:00Z") });
    assert.deepEqual(removed, ["issue-401-2026-01-04T00:00:00.000Z"]);
    assert.equal(store.read(old.auditId), null);
    assert.ok(store.read(unfinished.auditId));
  });
});

test("the on-disk manifest keeps the canonical audit id", () => {
  withStore((store, root) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    const path = manifestPath(root, created.auditId);
    assert.match(path, /issue-401\/issue-401-2026-11-22T00-00-00-000Z\/manifest\.json$/);
    assert.equal(auditDirectory(root, created.auditId), dirname(path));
    const raw = JSON.parse(readFileSync(path, "utf8"));
    assert.equal(raw.auditId, "issue-401-2026-11-22T00:00:00.000Z");
  });
});

test("finalize records engine coverage and installed versions", () => {
  withStore((store) => {
    const created = store.createIfAbsent(sampleManifest()).manifest;
    store.reserve(created.auditId, {
      attemptId: "attempt-1",
      workerId: "run-1",
      now: new Date("2026-11-22T00:20:00Z")
    });
    const finalized = store.finalize(created.auditId, {
      attemptId: "attempt-1",
      plannedEvaluations: 1,
      completedEvaluations: 1,
      published: true,
      engineCoverage: {
        axe: { planned: 1, completed: 1, retryPending: 0, terminalFailures: 0, excluded: 0 },
        sa11y: { planned: 1, completed: 1, retryPending: 0, terminalFailures: 0, excluded: 0 }
      },
      engineVersions: { axe: "4.14.0", sa11y: "5.1.0" },
      now: new Date("2026-11-22T00:50:00Z")
    });
    assert.deepEqual(finalized.engineVersions, { axe: "4.14.0", sa11y: "5.1.0" });
    assert.equal(finalized.engineCoverage.sa11y.completed, 1);
  });
});
