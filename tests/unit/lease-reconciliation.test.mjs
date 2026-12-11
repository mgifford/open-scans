import test from "node:test";
import assert from "node:assert/strict";

import {
  reconcileLeasesWithRuns,
  runIdFromWorkerId,
  shouldReleaseLease
} from "../../scanner/lease-reconciliation.mjs";

const NOW = new Date("2026-12-10T23:00:00Z");
function lease(overrides = {}) {
  return {
    attemptId: "attempt-1",
    workerId: "github-run-12345",
    acquiredAt: "2026-12-10T22:00:00Z",
    expiresAt: "2026-12-11T01:00:00Z",
    ...overrides
  };
}

test("run ids are parsed only from the github-run worker shape", () => {
  assert.equal(runIdFromWorkerId("github-run-12345"), 12345);
  assert.equal(runIdFromWorkerId("github-run-abc"), null);
  assert.equal(runIdFromWorkerId("local-worker"), null);
  assert.equal(runIdFromWorkerId(null), null);
});

test("an active run keeps its lease; a completed run releases it", () => {
  assert.deepEqual(
    shouldReleaseLease({ lease: lease(), run: { databaseId: 12345, status: "in_progress" }, now: NOW }),
    { release: false, reason: "run-in_progress" }
  );
  assert.deepEqual(
    shouldReleaseLease({ lease: lease(), run: { databaseId: 12345, status: "completed", conclusion: "cancelled" }, now: NOW }),
    { release: true, reason: "run-cancelled" }
  );
  assert.deepEqual(
    shouldReleaseLease({ lease: lease(), run: { databaseId: 12345, status: "completed", conclusion: "success" }, now: NOW }),
    { release: true, reason: "run-success" }
  );
});

test("the TTL is still a fallback and an unavailable API keeps the lease", () => {
  assert.deepEqual(
    shouldReleaseLease({
      lease: lease({ expiresAt: "2026-12-10T22:30:00Z" }),
      run: null,
      now: NOW
    }),
    { release: true, reason: "lease-expired" }
  );
  assert.deepEqual(
    shouldReleaseLease({ lease: lease(), run: null, now: NOW }),
    { release: false, reason: "run-status-unavailable" }
  );
});

test("reconciliation releases completed runs and keeps active runs", () => {
  const released = [];
  const store = {
    reconcileLease(auditId, { now, force }) {
      released.push({ auditId, now, force });
      return { auditId };
    }
  };
  const audits = [
    { auditId: "audit-done", lease: lease({ workerId: "github-run-1" }) },
    { auditId: "audit-live", lease: lease({ workerId: "github-run-2" }) },
    { auditId: "audit-expired", lease: lease({ workerId: "github-run-3", expiresAt: "2026-12-10T22:30:00Z" }) },
    { auditId: "audit-no-run", lease: lease({ workerId: "local" }) }
  ];
  const result = reconcileLeasesWithRuns({
    store,
    audits,
    now: NOW,
    repository: "mgifford/open-scans",
    fetchRun: (id) => {
      if (id === 1) return { databaseId: 1, status: "completed", conclusion: "cancelled" };
      if (id === 2) return { databaseId: 2, status: "in_progress", conclusion: null };
      if (id === 3) return { databaseId: 3, status: "in_progress", conclusion: null };
      return null;
    },
    log: () => {}
  });

  assert.deepEqual(result.released.map((item) => item.auditId), ["audit-done", "audit-expired"]);
  assert.deepEqual(released.map((item) => item.auditId), ["audit-done", "audit-expired"]);
  assert.ok(released.every((item) => item.force === true), "verified completed runs must override an unexpired lease");
  assert.deepEqual(result.kept.map((item) => item.auditId).sort(), ["audit-live", "audit-no-run"]);
  assert.deepEqual(result.errors, []);
});

test("an API failure is reported and does not release the lease", () => {
  const store = { reconcileLease() { throw new Error("must not be called"); } };
  const result = reconcileLeasesWithRuns({
    store,
    audits: [{ auditId: "audit-1", lease: lease() }],
    now: NOW,
    repository: "mgifford/open-scans",
    fetchRun: () => { throw new Error("gh unavailable"); },
    log: () => {}
  });
  assert.equal(result.released.length, 0);
  assert.equal(result.errors.length, 1);
  assert.match(result.errors[0].error, /gh unavailable/);
});
