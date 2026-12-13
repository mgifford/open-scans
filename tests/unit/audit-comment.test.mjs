import test from "node:test";
import assert from "node:assert/strict";

import {
  auditStatusMarker,
  findAuditStatusComment,
  renderAuditStatusComment,
  selectAuditStatusComments
} from "../../scanner/audit-comment.mjs";
import { createAuditId, summariseAuditStatus } from "../../scanner/scheduled-audit.mjs";

function audit(overrides = {}) {
  const base = {
    schemaVersion: 1,
    auditId: createAuditId(401, "2026-11-22T00:00:00Z"),
    issueNumber: 401,
    issueTitle: "SUNDAY: ALL Complete audit - Report a Goose",
    timeZone: "UTC",
    scheduledFor: "2026-11-22T00:00:00.000Z",
    deadlineAt: "2026-11-23T00:00:00.000Z",
    createdAt: "2026-11-22T00:15:00.000Z",
    status: "running",
    configuration: { engines: ["axe", "alfa", "accesslint"] },
    execution: {
      plannedEvaluations: 100,
      completedEvaluations: 82,
      failedEvaluations: 5,
      pendingEvaluations: 13,
      reusedEvaluations: 0,
      attempts: 1,
      maxAttempts: 3,
      lastAttemptAt: "2026-11-23T08:00:00.000Z",
      notBefore: "2026-11-23T08:30:00.000Z",
      coverage: "partial"
    },
    publication: { status: "partial", reportPath: "reports/issues/issue-401/run/report.html" },
    lease: null,
    completedAt: null
  };
  return { ...base, ...overrides };
}

test("the marker is stable and the comment is one identifiable block", () => {
  const id = createAuditId(401, "2026-11-22T00:00:00Z");
  assert.equal(auditStatusMarker(id), `<!-- open-scans-audit-status: ${id} -->`);
  const body = renderAuditStatusComment({
    audit: audit(),
    status: summariseAuditStatus(audit(), new Date("2026-11-23T09:00:00Z")),
    repository: "mgifford/open-scans"
  });
  assert.equal(body.split("\n")[0], auditStatusMarker(id));
});

test("a partial, overdue audit says so in words and never claims conformance", () => {
  const value = audit();
  const body = renderAuditStatusComment({
    audit: value,
    status: summariseAuditStatus(value, new Date("2026-11-23T09:00:00Z")),
    reportUrl: "https://mgifford.github.io/open-scans/reports/issues/issue-401/run/report.html",
    runUrl: "https://github.com/mgifford/open-scans/actions/runs/1",
    repository: "mgifford/open-scans"
  });

  assert.match(body, /\*\*Status:\*\* Partial results available, past the target window/);
  assert.match(body, /Execution coverage: 82 of 100 planned URL evaluations \(82%\)\./);
  assert.match(body, /\| Deadline \| overdue \|/);
  assert.match(body, /\| Recovery \| pending \|/);
  assert.match(body, /The audit is incomplete: 13 URL evaluation\(s\) are still pending and 5 failed\./);
  assert.match(body, /does not establish WCAG conformance/);
  assert.doesNotMatch(body, /\bcompliant\b|\bconformant\b|\bpasses WCAG\b/i);
  assert.match(body, /\[View the available accessibility findings\]\(https:\/\/mgifford\.github\.io/);
  assert.match(body, /\[Workflow run\]\(https:\/\/github\.com\/mgifford\/open-scans\/actions\/runs\/1\)/);
});

test("a complete audit does not ask for recovery", () => {
  const value = audit({
    status: "finished",
    completedAt: "2026-11-22T20:00:00.000Z",
    execution: { ...audit().execution, completedEvaluations: 100, failedEvaluations: 0, pendingEvaluations: 0, coverage: "complete" }
  });
  const body = renderAuditStatusComment({
    audit: value,
    status: summariseAuditStatus(value, new Date("2026-11-23T09:00:00Z"))
  });
  assert.match(body, /\*\*Status:\*\* Complete/);
  assert.doesNotMatch(body, /will be resumed/);
  assert.doesNotMatch(body, /\| Next retry not before \|/);
});

test("complete coverage without publication is not called complete", () => {
  const value = audit({
    status: "queued",
    publication: { status: "none", reportPath: null, publishedAt: null },
    execution: { ...audit().execution, completedEvaluations: 100, failedEvaluations: 0, pendingEvaluations: 0, coverage: "complete" }
  });
  const body = renderAuditStatusComment({
    audit: value,
    status: summariseAuditStatus(value, new Date("2026-11-23T09:00:00Z"))
  });
  assert.match(body, /\*\*Status:\*\* Scanning complete, publication retry pending/);
  assert.match(body, /Publication will be retried from the checkpoint without rescanning\./);
  assert.doesNotMatch(body, /\*\*Status:\*\* Complete/);
});

test("an audit finished with exclusions says so and lists the exclusion", () => {
  const value = audit({
    status: "finished",
    completedAt: "2026-11-22T20:00:00.000Z",
    publication: { status: "partial", reportPath: "reports/issues/issue-401/run/report.html" },
    execution: {
      ...audit().execution,
      plannedEvaluations: 10,
      completedEvaluations: 9,
      failedEvaluations: 0,
      excludedEvaluations: 1,
      pendingEvaluations: 0,
      coverage: "partial"
    }
  });
  const body = renderAuditStatusComment({
    audit: value,
    status: summariseAuditStatus(value, new Date("2026-11-23T09:00:00Z"))
  });
  assert.match(body, /\*\*Status:\*\* Finished with excluded URL evaluations/);
  assert.match(body, /\| Excluded \(out of scope\) \| 1 \|/);
  assert.doesNotMatch(body, /still pending/);
});

test("an invalid configuration is reported as not run", () => {
  const value = audit({ terminalReason: "invalid-configuration", status: "finished", completedAt: "2026-11-22T00:20:00.000Z" });
  const body = renderAuditStatusComment({
    audit: value,
    status: summariseAuditStatus(value, new Date("2026-11-23T09:00:00Z"))
  });
  assert.match(body, /\*\*Status:\*\* Not run: invalid configuration/);
  assert.match(body, /\| Recovery \| not-applicable \|/);
});

test("engine-level execution coverage is reported separately from WCAG", () => {
  const value = audit({
    engineCoverage: {
      axe: { planned: 100, completed: 100, retryPending: 0, terminalFailures: 0, excluded: 0, unsupported: 0 },
      alfa: { planned: 100, completed: 95, retryPending: 5, terminalFailures: 0, excluded: 0, unsupported: 0 },
      accesslint: { planned: 100, completed: 80, retryPending: 15, terminalFailures: 5, excluded: 0, unsupported: 0 }
    }
  });
  const body = renderAuditStatusComment({
    audit: value,
    status: summariseAuditStatus(value, new Date("2026-11-23T09:00:00Z"))
  });
  assert.match(body, /### Engine execution/);
  assert.match(body, /\| axe \| 100 \| 100 \| 0 \| 0 \|/);
  assert.match(body, /\| alfa \| 100 \| 95 \| 5 \| 0 \|/);
  assert.match(body, /\| accesslint \| 100 \| 80 \| 15 \| 0 \|/);
  assert.match(body, /does not establish WCAG conformance/);
});

test("duplicate comments for one audit are reduced to one primary", () => {
  const id = "issue-401-2026-12-13T05:00:00.000Z";
  const marker = auditStatusMarker(id);
  const comments = [
    { id: 1, body: `intro\n${marker}\nfirst` },
    { id: 2, body: "unrelated" },
    { id: 3, body: `${marker}\nsecond` }
  ];
  const selected = selectAuditStatusComments(comments, id);
  assert.equal(selected.primary.id, 1);
  assert.deepEqual(selected.duplicates.map((comment) => comment.id), [3]);
  assert.equal(selected.marker, marker);
});

test("the status comment is found by marker, not by author or position", () => {
  const id = createAuditId(401, "2026-11-22T00:00:00Z");
  const comments = [
    { id: 1, body: "an older scan comment" },
    { id: 2, body: `${auditStatusMarker(id)}\n## Audit` },
    { id: 3, body: "another comment" }
  ];
  assert.equal(findAuditStatusComment(comments, id).id, 2);
  assert.equal(findAuditStatusComment(comments, "issue-999-2026-01-01T00:00:00.000Z"), null);
});

test("table cells cannot break the Markdown table", () => {
  const value = audit({ issueTitle: "SUNDAY: a | b\nsecond line" });
  const body = renderAuditStatusComment({
    audit: value,
    status: summariseAuditStatus(value, new Date("2026-11-23T09:00:00Z"))
  });
  assert.match(body, /a \\\| b second line/);
});
