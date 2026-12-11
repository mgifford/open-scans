import test from "node:test";
import assert from "node:assert/strict";

import {
  createAuditId,
  createAuditManifest,
  createManualAuditId,
  deadlineFor,
  isAuditComplete,
  isAuditOverdue,
  isLeaseActive,
  isRecoveryExhausted,
  mostRecentOccurrence,
  nextOccurrence,
  orderAuditsForDispatch,
  planScheduledIssues,
  recoveryDeadlineFor,
  retryDelayMs,
  shouldCreateAudit,
  summariseAuditStatus
} from "../../scanner/scheduled-audit.mjs";

const THURSDAY = "2026-11-19T10:59:41Z";
const SUNDAY = new Date("2026-11-22T06:00:00Z");
const MONDAY = new Date("2026-11-23T09:00:00Z");

function issue(overrides = {}) {
  return {
    number: 401,
    title: "SUNDAY: ALL Complete audit - Report a Goose",
    body: "https://mgifford.github.io/record-a-goose-sighting/",
    url: "https://github.com/mgifford/open-scans/issues/401",
    createdAt: THURSDAY,
    state: "open",
    ...overrides
  };
}

function manifest(overrides = {}) {
  return {
    schemaVersion: 1,
    auditId: createAuditId(401, "2026-11-22T00:00:00.000Z"),
    issueNumber: 401,
    scheduledFor: "2026-11-22T00:00:00.000Z",
    deadlineAt: "2026-11-23T00:00:00.000Z",
    createdAt: "2026-11-22T00:15:00.000Z",
    status: "running",
    scope: {
      seedUrl: "https://mgifford.github.io/record-a-goose-sighting/",
      allowedOrigins: ["https://mgifford.github.io"],
      allowedPathPrefixes: ["/record-a-goose-sighting/"]
    },
    execution: {
      plannedEvaluations: 45,
      completedEvaluations: 0,
      failedEvaluations: 0,
      pendingEvaluations: 45,
      attempts: 1,
      maxAttempts: 3,
      notBefore: "2026-11-22T00:15:00.000Z",
      coverage: "none"
    },
    lease: null,
    terminalReason: null,
    completedAt: null,
    revision: 1,
    updatedAt: "2026-11-22T00:15:00.000Z",
    ...overrides
  };
}

test("createAuditId is stable for the same occurrence", () => {
  assert.equal(
    createAuditId(401, "2026-12-13T00:00:00Z"),
    "issue-401-2026-12-13T00:00:00.000Z"
  );
  assert.equal(
    createAuditId(401, new Date("2026-12-13T00:00:00Z")),
    createAuditId(401, "2026-12-13T00:00:00.000Z")
  );
  assert.throws(() => createAuditId("401abc", new Date()), /positive integer/);
  assert.throws(() => createAuditId(401, "not a date"), /valid date/);
});

test("createManualAuditId is distinct from the scheduled occurrence", () => {
  assert.equal(
    createManualAuditId(401, "2026-11-23T15:00:00Z"),
    "manual-401-2026-11-23T15:00:00.000Z"
  );
});

test("the deadline is calculated from the occurrence, not from dispatch", () => {
  assert.equal(deadlineFor("2026-12-13T00:00:00Z", 24), "2026-12-14T00:00:00.000Z");
  assert.equal(deadlineFor("2026-12-13T00:00:00Z", 1), "2026-12-13T01:00:00.000Z");
  assert.throws(() => deadlineFor("2026-12-13T00:00:00Z", 0), /positive number/);
});

test("a SUNDAY issue becomes due on Sunday and stays attributable on Monday", () => {
  assert.equal(
    mostRecentOccurrence(issue(), SUNDAY).scheduledFor.toISOString(),
    "2026-11-22T00:00:00.000Z"
  );
  // This is the recovery case: the Monday dispatcher still points at Sunday.
  assert.equal(
    mostRecentOccurrence(issue(), MONDAY).scheduledFor.toISOString(),
    "2026-11-22T00:00:00.000Z"
  );
});

test("an issue created after the occurrence waits for the next one", () => {
  const createdTuesday = issue({ createdAt: "2026-11-24T09:00:00Z" });
  assert.equal(mostRecentOccurrence(createdTuesday, MONDAY), null);
  assert.equal(
    nextOccurrence(createdTuesday, MONDAY).scheduledFor.toISOString(),
    "2026-11-29T00:00:00.000Z"
  );
});

test("an issue created on the occurrence day is eligible that day", () => {
  const createdMonday = issue({
    title: "MONDAY: LocalGov",
    createdAt: "2026-11-23T10:00:00Z"
  });
  assert.equal(
    mostRecentOccurrence(createdMonday, new Date("2026-11-23T12:00:00Z")).scheduledFor.toISOString(),
    "2026-11-23T00:00:00.000Z"
  );
});

test("occurrences are local midnights in America/Toronto", () => {
  const occurrence = mostRecentOccurrence(issue(), MONDAY, { timeZone: "America/Toronto" });
  assert.equal(occurrence.scheduledFor.toISOString(), "2026-11-22T05:00:00.000Z");
  assert.equal(occurrence.scheduledForLocalDate, "2026-11-22");
  assert.equal(occurrence.timeZone, "America/Toronto");

  const next = nextOccurrence(issue(), MONDAY, { timeZone: "America/Toronto" });
  assert.equal(next.scheduledFor.toISOString(), "2026-11-29T05:00:00.000Z");
});

test("DST boundaries resolve to the correct local midnight instant", () => {
  const spring = issue({ createdAt: "2026-02-01T00:00:00Z" });
  assert.equal(
    mostRecentOccurrence(spring, new Date("2026-03-08T15:00:00Z"), { timeZone: "America/Toronto" })
      .scheduledFor.toISOString(),
    "2026-03-08T05:00:00.000Z"
  );

  const fall = issue({ createdAt: "2026-10-01T00:00:00Z" });
  assert.equal(
    mostRecentOccurrence(fall, new Date("2026-11-01T15:00:00Z"), { timeZone: "America/Toronto" })
      .scheduledFor.toISOString(),
    "2026-11-01T04:00:00.000Z"
  );
});

test("WEEKLY uses the weekday the issue was created", () => {
  const createdSunday = issue({ title: "WEEKLY: London", createdAt: "2026-12-06T00:15:00Z" });
  assert.equal(
    mostRecentOccurrence(createdSunday, new Date("2026-12-15T00:15:00Z")).scheduledFor.toISOString(),
    "2026-12-13T00:00:00.000Z"
  );
});

test("MONTHLY and QUARTERLY occurrences respect the creation date", () => {
  const monthly = issue({ title: "MONTHLY: Toronto", createdAt: THURSDAY });
  assert.equal(
    mostRecentOccurrence(monthly, new Date("2026-12-15T00:15:00Z")).scheduledFor.toISOString(),
    "2026-12-01T00:00:00.000Z"
  );

  const monthlyAfterFirst = issue({ title: "MONTHLY: Toronto", createdAt: "2026-12-10T00:00:00Z" });
  assert.equal(mostRecentOccurrence(monthlyAfterFirst, new Date("2026-12-15T00:15:00Z")), null);
  assert.equal(
    nextOccurrence(monthlyAfterFirst, new Date("2026-12-15T00:15:00Z")).scheduledFor.toISOString(),
    "2027-01-01T00:00:00.000Z"
  );

  const quarterly = issue({ title: "QUARTERLY: Toronto", createdAt: THURSDAY });
  assert.equal(
    mostRecentOccurrence(quarterly, new Date("2027-02-15T00:15:00Z")).scheduledFor.toISOString(),
    "2027-01-01T00:00:00.000Z"
  );
  assert.equal(mostRecentOccurrence(quarterly, new Date("2026-12-15T00:15:00Z")), null);
  assert.equal(
    nextOccurrence(quarterly, new Date("2026-12-15T00:15:00Z")).scheduledFor.toISOString(),
    "2027-01-01T00:00:00.000Z"
  );
});

test("nextOccurrence points at the following window", () => {
  assert.equal(
    nextOccurrence(issue(), MONDAY).scheduledFor.toISOString(),
    "2026-11-29T00:00:00.000Z"
  );
});

test("shouldCreateAudit never creates a duplicate or a future occurrence", () => {
  assert.equal(
    shouldCreateAudit({ scheduledFor: "2026-11-22T00:00:00Z", existingAudit: null, now: MONDAY }),
    true
  );
  assert.equal(
    shouldCreateAudit({ scheduledFor: "2026-11-22T00:00:00Z", existingAudit: manifest(), now: MONDAY }),
    false
  );
  assert.equal(
    shouldCreateAudit({ scheduledFor: "2026-11-29T00:00:00Z", existingAudit: null, now: MONDAY }),
    false
  );
});

test("an unfinished audit becomes overdue at its deadline", () => {
  assert.equal(
    isAuditOverdue(manifest(), new Date("2026-11-23T00:01:00Z")),
    true
  );
  assert.equal(
    isAuditOverdue(manifest(), new Date("2026-11-22T23:59:00Z")),
    false
  );
  assert.equal(
    isAuditOverdue(manifest({ completedAt: "2026-11-22T20:00:00Z" }), new Date("2026-11-23T00:01:00Z")),
    false
  );
});

test("completeness requires covered evaluations, not just a lifecycle status", () => {
  assert.equal(isAuditComplete(manifest({ status: "finished" })), false);
  assert.equal(
    isAuditComplete(manifest({
      status: "finished",
      execution: { ...manifest().execution, coverage: "complete" }
    })),
    true
  );
  assert.equal(isAuditComplete(manifest({ completedAt: "2026-11-22T20:00:00Z" })), true);
});

test("a lease is active until it expires", () => {
  const leased = manifest({
    lease: {
      attemptId: "attempt-1",
      workerId: "run-1",
      acquiredAt: "2026-11-22T02:00:00Z",
      expiresAt: "2026-11-22T04:00:00Z"
    }
  });
  assert.equal(isLeaseActive(leased, new Date("2026-11-22T03:00:00Z")), true);
  assert.equal(isLeaseActive(leased, new Date("2026-11-22T04:00:01Z")), false);
});

test("only failed attempts exhaust recovery; a long outage does not", () => {
  const exhausted = manifest({
    execution: { ...manifest().execution, attempts: 3, failures: 3, maxAttempts: 3 }
  });
  assert.equal(isRecoveryExhausted(exhausted, MONDAY), true);

  // Five reservations, zero failures: this is a cancellation/outage pattern and
  // must stay recoverable weeks later.
  const recovered = manifest({
    execution: {
      ...manifest().execution,
      attempts: 5,
      failures: 0,
      lastAttemptAt: "2026-11-22T03:00:00.000Z"
    }
  });
  assert.equal(isRecoveryExhausted(recovered, new Date("2026-12-15T00:00:00Z")), false);
  assert.equal(isRecoveryExhausted(recovered, MONDAY), false);
});

test("recoveryDeadlineFor never starts before the audit was created", () => {
  // A Monday recovery of a Sunday occurrence is already past its deadline.
  // Its recovery budget starts when the audit was created, not the day before.
  const late = manifest({ createdAt: "2026-11-23T09:00:00Z", deadlineAt: "2026-11-23T00:00:00.000Z" });
  assert.equal(
    recoveryDeadlineFor(late, { recoveryWindowHours: 6 }),
    "2026-11-23T15:00:00.000Z"
  );
});

test("retryDelayMs backs off exponentially with bounded jitter", () => {
  const options = { initialMs: 15 * 60_000, maxMs: 120 * 60_000, random: () => 0.5 };
  assert.equal(retryDelayMs(1, options), Math.floor(15 * 60_000 * 0.875));
  assert.equal(retryDelayMs(2, options), Math.floor(30 * 60_000 * 0.875));
  assert.equal(retryDelayMs(10, options), Math.floor(120 * 60_000 * 0.875));
  assert.equal(retryDelayMs(1, { ...options, jitter: false }), 15 * 60_000);
});

test("the planner and manifest record the scheduling zone", () => {
  const plan = planScheduledIssues({
    issues: [issue()],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24, timeZone: "America/Toronto" },
    audits: []
  });
  assert.equal(plan.due[0].scheduledFor, "2026-11-22T05:00:00.000Z");
  assert.equal(plan.due[0].scheduledForLocalDate, "2026-11-22");
  assert.equal(plan.due[0].timeZone, "America/Toronto");

  const manifest = createAuditManifest({
    issue: issue(),
    request: { requestedUrls: ["https://example.com/"] },
    scheduledFor: "2026-11-22T05:00:00Z",
    config: { completionWindowHours: 24, timeZone: "America/Toronto" },
    now: MONDAY
  });
  assert.equal(manifest.timeZone, "America/Toronto");
  assert.equal(manifest.scheduledForLocalDate, "2026-11-22");
  assert.equal(manifest.deadlineAt, "2026-11-23T05:00:00.000Z");
});

test("the manifest freezes engines, browser and website scope", () => {
  const created = createAuditManifest({
    issue: issue(),
    request: {
      engines: ["axe", "alfa", "accesslint"],
      browser: "firefox",
      viewport: { width: 1280, height: 800 },
      colorScheme: "both",
      crawlBaseUrl: "https://mgifford.github.io/record-a-goose-sighting/"
    },
    scheduledFor: "2026-11-22T00:00:00Z",
    config: { completionWindowHours: 24, maxRetries: 2 },
    now: MONDAY,
    recovered: true
  });

  assert.equal(created.auditId, "issue-401-2026-11-22T00:00:00.000Z");
  assert.equal(created.deadlineAt, "2026-11-23T00:00:00.000Z");
  assert.equal(created.createdAt, MONDAY.toISOString());
  assert.equal(created.recovered, true);
  assert.deepEqual(created.configuration.engines, ["axe", "alfa", "accesslint"]);
  assert.equal(created.configuration.browser, "firefox");
  assert.deepEqual(created.scope.allowedPathPrefixes, ["/record-a-goose-sighting/"]);
  assert.equal(created.execution.maxAttempts, 3);
  assert.equal(created.status, "queued");
});

test("independent status dimensions stay independent", () => {
  const partialOverdue = manifest({
    deadlineAt: "2026-11-23T00:00:00.000Z",
    execution: {
      ...manifest().execution,
      plannedEvaluations: 100,
      completedEvaluations: 82,
      failedEvaluations: 5,
      pendingEvaluations: 13,
      coverage: "partial",
      lastAttemptAt: "2026-11-23T08:00:00.000Z"
    }
  });
  const status = summariseAuditStatus(partialOverdue, MONDAY, { recoveryWindowHours: 6 });
  assert.equal(status.lifecycle, "running");
  assert.equal(status.coverage, "partial");
  assert.equal(status.deadline, "overdue");
  assert.equal(status.recovery, "pending");
  assert.equal(status.execution.percentage, 82);
});

test("a late completion is reported separately from coverage", () => {
  const status = summariseAuditStatus(manifest({
    status: "finished",
    completedAt: "2026-11-24T10:00:00.000Z",
    execution: { ...manifest().execution, plannedEvaluations: 10, completedEvaluations: 10, coverage: "complete" }
  }), new Date("2026-11-24T11:00:00Z"));
  assert.equal(status.deadline, "completed-late");
  assert.equal(status.coverage, "complete");
  assert.equal(status.recovery, "not-needed");
});

test("planScheduledIssues recovers a missed Sunday audit on Monday", () => {
  const plan = planScheduledIssues({
    issues: [issue()],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24, maxJobsPerDispatch: 4, maxConcurrentWorkersPerOrigin: 1 },
    audits: []
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].auditId, "issue-401-2026-11-22T00:00:00.000Z");
  assert.equal(plan.due[0].mode, "create");
  assert.equal(plan.due[0].reason, "recovered-missed-occurrence");
  assert.equal(plan.due[0].deadlineAt, "2026-11-23T00:00:00.000Z");
  assert.deepEqual(plan.skipped, []);
});

test("repeated hourly dispatches do not create duplicate audits", () => {
  const existing = manifest({ status: "finished", completedAt: "2026-11-22T20:00:00Z", execution: { ...manifest().execution, coverage: "complete", completedEvaluations: 45, pendingEvaluations: 0 } });
  const plan = planScheduledIssues({
    issues: [issue()],
    now: new Date("2026-11-22T21:00:00Z"),
    schedulerConfig: { completionWindowHours: 24, maxJobsPerDispatch: 4 },
    audits: [existing]
  });
  assert.equal(plan.due.length, 0);
  assert.deepEqual(plan.skipped, [{ issueNumber: 401, reason: "occurrence-complete" }]);
});

test("an unfinished audit is resumed rather than replaced", () => {
  const plan = planScheduledIssues({
    issues: [issue()],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24, maxJobsPerDispatch: 4, recoveryWindowHours: 6 },
    audits: [manifest({ execution: { ...manifest().execution, lastAttemptAt: "2026-11-23T08:00:00.000Z" } })]
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].mode, "resume");
  assert.equal(plan.due[0].auditId, "issue-401-2026-11-22T00:00:00.000Z");
});

test("an active lease is not dispatched twice", () => {
  const leased = manifest({
    lease: {
      attemptId: "attempt-2",
      workerId: "run-9",
      acquiredAt: "2026-11-23T09:00:00.000Z",
      expiresAt: "2026-11-23T10:30:00.000Z"
    }
  });
  const plan = planScheduledIssues({
    issues: [issue()],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24 },
    audits: [leased]
  });
  assert.equal(plan.due.length, 0);
  assert.deepEqual(plan.skipped, [{ issueNumber: 401, reason: "lease-active" }]);
});

test("an exhausted or backing-off audit is not dispatched again immediately", () => {
  const exhausted = manifest({
    execution: { ...manifest().execution, attempts: 3, failures: 3, maxAttempts: 3 }
  });
  assert.deepEqual(
    planScheduledIssues({
      issues: [issue()],
      now: MONDAY,
      schedulerConfig: { completionWindowHours: 24, recoveryWindowHours: 6 },
      audits: [exhausted]
    }).skipped,
    [{ issueNumber: 401, reason: "recovery-exhausted" }]
  );

  const backingOff = manifest({
    execution: {
      ...manifest().execution,
      notBefore: "2026-11-23T12:00:00.000Z",
      lastAttemptAt: "2026-11-23T08:00:00.000Z"
    }
  });
  assert.deepEqual(
    planScheduledIssues({
      issues: [issue()],
      now: MONDAY,
      schedulerConfig: { completionWindowHours: 24 },
      audits: [backingOff]
    }).skipped,
    [{ issueNumber: 401, reason: "retry-backoff" }]
  );
});

test("a closed issue stops new audits but keeps unfinished evidence recoverable", () => {
  const closed = issue({ state: "closed" });
  assert.deepEqual(
    planScheduledIssues({
      issues: [closed],
      now: MONDAY,
      schedulerConfig: { completionWindowHours: 24 },
      audits: []
    }).skipped,
    [{ issueNumber: 401, reason: "issue-closed" }]
  );

  const plan = planScheduledIssues({
    issues: [closed],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24 },
    audits: [manifest({ execution: { ...manifest().execution, lastAttemptAt: "2026-11-23T08:00:00.000Z" } })]
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].mode, "resume");
});

test("a manual request creates a uniquely identifiable audit", () => {
  const requestedAt = new Date("2026-11-23T15:00:00Z");
  const plan = planScheduledIssues({
    issues: [issue()],
    now: MONDAY,
    manualIssueNumber: 401,
    manualRequestedAt: requestedAt,
    schedulerConfig: { completionWindowHours: 24 }
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].auditId, "manual-401-2026-11-23T15:00:00.000Z");
  assert.equal(plan.due[0].manual, true);
  assert.equal(plan.due[0].trigger, "manual");
  assert.equal(plan.due[0].deadlineAt, "2026-11-24T15:00:00.000Z");
});

test("manual dispatch still requires a timed issue", () => {
  assert.throws(
    () => planScheduledIssues({
      issues: [issue({ title: "SCAN: example.gov" })],
      now: MONDAY,
      manualIssueNumber: 401
    }),
    /does not have a timed prefix/
  );
});

test("manual dispatch of an unknown issue fails actionably", () => {
  assert.throws(
    () => planScheduledIssues({ issues: [], now: MONDAY, manualIssueNumber: 999 }),
    /not open/
  );
  assert.throws(
    () => planScheduledIssues({ issues: [issue()], now: MONDAY, manualIssueNumber: "abc" }),
    /Invalid issue number/
  );
});

test("dispatch order is fair across websites and deadline-aware inside one", () => {
  const urgent = {
    auditId: "a",
    issueNumber: 1,
    origin: "https://a.example",
    deadlineAt: "2026-11-23T10:00:00Z",
    scheduledFor: "2026-11-23T09:00:00Z",
    manual: false
  };
  const later = {
    auditId: "b",
    issueNumber: 2,
    origin: "https://a.example",
    deadlineAt: "2026-11-23T20:00:00Z",
    scheduledFor: "2026-11-23T19:00:00Z",
    manual: false
  };
  const otherSite = {
    auditId: "c",
    issueNumber: 3,
    origin: "https://b.example",
    deadlineAt: "2026-11-23T12:00:00Z",
    scheduledFor: "2026-11-23T11:00:00Z",
    manual: false
  };
  const manual = {
    auditId: "d",
    issueNumber: 4,
    origin: "https://c.example",
    deadlineAt: "2026-11-23T23:00:00Z",
    scheduledFor: "2026-11-23T22:00:00Z",
    manual: true
  };

  assert.deepEqual(
    orderAuditsForDispatch([later, otherSite, urgent, manual], { maxJobs: 10, maxPerOrigin: 1 })
      .map((item) => item.auditId),
    ["d", "a", "c"]
  );
  assert.deepEqual(
    orderAuditsForDispatch([later, otherSite, urgent, manual], { maxJobs: 10, maxPerOrigin: 2 })
      .map((item) => item.auditId),
    ["d", "a", "c", "b"]
  );
});

test("an unfinished audit is resumed instead of creating the new occurrence", () => {
  const previousWeek = manifest({
    auditId: "issue-401-2026-11-15T00:00:00.000Z",
    scheduledFor: "2026-11-15T00:00:00.000Z",
    deadlineAt: "2026-11-16T00:00:00.000Z",
    execution: { ...manifest().execution, lastAttemptAt: "2026-11-20T08:00:00.000Z" }
  });
  const plan = planScheduledIssues({
    issues: [issue()],
    now: SUNDAY,
    schedulerConfig: { completionWindowHours: 24 },
    audits: [previousWeek]
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].mode, "resume");
  assert.equal(plan.due[0].reason, "unfinished-audit-for-issue");
  assert.equal(plan.due[0].auditId, "issue-401-2026-11-15T00:00:00.000Z");
});

test("a new occurrence is created once the previous audit is complete", () => {
  const previousWeek = manifest({
    auditId: "issue-401-2026-11-15T00:00:00.000Z",
    scheduledFor: "2026-11-15T00:00:00.000Z",
    deadlineAt: "2026-11-16T00:00:00.000Z",
    status: "finished",
    completedAt: "2026-11-15T20:00:00.000Z",
    execution: { ...manifest().execution, plannedEvaluations: 45, completedEvaluations: 45, pendingEvaluations: 0, coverage: "complete" }
  });
  const plan = planScheduledIssues({
    issues: [issue()],
    now: SUNDAY,
    schedulerConfig: { completionWindowHours: 24 },
    audits: [previousWeek]
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].mode, "create");
  assert.equal(plan.due[0].auditId, "issue-401-2026-11-22T00:00:00.000Z");
});

test("an older unfinished audit is resumed even when the current occurrence is complete", () => {
  const older = manifest({
    auditId: "issue-401-2026-11-15T00:00:00.000Z",
    scheduledFor: "2026-11-15T00:00:00.000Z",
    deadlineAt: "2026-11-16T00:00:00.000Z",
    execution: { ...manifest().execution, lastAttemptAt: "2026-11-20T08:00:00.000Z" }
  });
  const current = manifest({
    status: "finished",
    completedAt: "2026-11-22T20:00:00.000Z",
    execution: { ...manifest().execution, plannedEvaluations: 45, completedEvaluations: 45, pendingEvaluations: 0, coverage: "complete" }
  });
  const plan = planScheduledIssues({
    issues: [issue()],
    now: SUNDAY,
    schedulerConfig: { completionWindowHours: 24 },
    audits: [older, current]
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].auditId, older.auditId);
  assert.equal(plan.due[0].reason, "unfinished-audit-for-issue");
});

test("a manual request resumes an unfinished audit instead of creating a twin", () => {
  const unfinished = manifest({
    execution: { ...manifest().execution, lastAttemptAt: "2026-11-20T08:00:00.000Z" }
  });
  const plan = planScheduledIssues({
    issues: [issue()],
    now: MONDAY,
    manualIssueNumber: 401,
    manualRequestedAt: new Date("2026-11-23T09:30:00Z"),
    schedulerConfig: { completionWindowHours: 24 },
    audits: [unfinished]
  });
  assert.equal(plan.due.length, 1);
  assert.equal(plan.due[0].mode, "resume");
  assert.equal(plan.due[0].auditId, unfinished.auditId);
  assert.equal(plan.due[0].reason, "manual-request-resume");
});

test("active leases consume global and per-origin capacity", () => {
  const activeA = manifest({
    auditId: "issue-401-2026-11-22T00:00:00.000Z",
    lease: {
      attemptId: "attempt-a",
      workerId: "run-a",
      acquiredAt: "2026-11-23T09:00:00.000Z",
      expiresAt: "2026-11-23T10:00:00.000Z"
    }
  });
  const otherIssue = issue({
    number: 38,
    title: "MONDAY: LocalGov",
    body: "https://www.toronto.ca/"
  });

  const full = planScheduledIssues({
    issues: [issue(), otherIssue],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24, maxConcurrentWorkers: 1, maxConcurrentWorkersPerOrigin: 1 },
    audits: [activeA]
  });
  assert.equal(full.capacity.available, 0);
  assert.equal(full.due.length, 0);

  const room = planScheduledIssues({
    issues: [issue(), otherIssue],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24, maxConcurrentWorkers: 2, maxConcurrentWorkersPerOrigin: 1 },
    audits: [activeA]
  });
  assert.equal(room.capacity.available, 1);
  // #401 already occupies its origin; only the Toronto audit may take the slot.
  assert.equal(room.due.length, 1);
  assert.equal(room.due[0].issueNumber, 38);

  const originFull = planScheduledIssues({
    issues: [issue(), issue({ number: 402, title: "SUNDAY: second goose" })],
    now: MONDAY,
    schedulerConfig: { completionWindowHours: 24, maxConcurrentWorkers: 2, maxConcurrentWorkersPerOrigin: 1 },
    audits: [activeA]
  });
  assert.equal(originFull.due.length, 0);
});
