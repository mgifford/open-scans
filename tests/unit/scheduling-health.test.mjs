import test from "node:test";
import assert from "node:assert/strict";

import { renderSchedulingHealthMarkdown } from "../../scanner/scheduling-health.mjs";

const OUTSTANDING = [
  {
    auditId: "issue-401-2026-11-22T00:00:00.000Z",
    issueNumber: 401,
    origin: "https://mgifford.github.io",
    scheduledFor: "2026-11-22T00:00:00.000Z",
    deadlineAt: "2026-11-23T00:00:00.000Z",
    lifecycle: "running",
    coverage: "partial",
    deadline: "overdue",
    recovery: "pending",
    execution: { planned: 100, completed: 82, failed: 5, pending: 13, percentage: 82 }
  },
  {
    auditId: "issue-38-2026-11-23T00:00:00.000Z",
    issueNumber: 38,
    origin: "https://www.toronto.ca",
    scheduledFor: "2026-11-23T00:00:00.000Z",
    deadlineAt: "2026-11-24T00:00:00.000Z",
    lifecycle: "queued",
    coverage: "none",
    deadline: "within-window",
    recovery: "pending",
    execution: { planned: 0, completed: 0, failed: 0, pending: 0, percentage: 0 }
  }
];

test("an empty plan says so instead of rendering an empty table", () => {
  const markdown = renderSchedulingHealthMarkdown({
    audits: 0,
    outstanding: [],
    dispatched: [],
    skipped: []
  }, { repository: "mgifford/open-scans" });
  assert.match(markdown, /## Scheduling health/);
  assert.match(markdown, /No outstanding audits/);
  assert.doesNotMatch(markdown, /\| Issue \|/);
});

test("outstanding audits render as an accessible text table", () => {
  const markdown = renderSchedulingHealthMarkdown({
    generatedAt: "2026-11-23T09:00:00Z",
    audits: 7,
    outstanding: OUTSTANDING,
    dispatched: [{ auditId: OUTSTANDING[0].auditId }],
    skipped: [{ issueNumber: 999, reason: "retry-backoff" }],
    recovered: [{ action: "created", auditId: OUTSTANDING[0].auditId, reason: "recovered-missed-occurrence" }]
  }, { repository: "mgifford/open-scans", runUrl: "https://github.com/mgifford/open-scans/actions/runs/1" });

  assert.match(markdown, /Known audits: 7\. Outstanding: 2\. Dispatched this run: 1\. Skipped: 1\./);
  assert.match(markdown, /\| Issue \| Website \| Scheduled \(UTC\) \| Deadline \(UTC\) \| Lifecycle \| Coverage \| Deadline \| Recovery \| Audit \|/);
  assert.match(markdown, /\[#401\]\(https:\/\/github\.com\/mgifford\/open-scans\/issues\/401\)/);
  assert.match(markdown, /82% \(82\/100\)/);
  assert.match(markdown, /\| overdue \| pending \|/);
  assert.match(markdown, /Issue #999: retry-backoff/);
  assert.match(markdown, /recovered-missed-occurrence/);
  assert.match(markdown, /does not establish WCAG conformance/);
});

test("scheduled and deadline columns use the configured zone", () => {
  const markdown = renderSchedulingHealthMarkdown({
    audits: 1,
    outstanding: [OUTSTANDING[0]]
  }, { repository: "mgifford/open-scans", timeZone: "America/Toronto" });
  assert.match(markdown, /Scheduled \(America\/Toronto\)/);
  assert.match(markdown, /Nov 21, 2026, 7:00 p\.m\. EST/);
});

test("a pipe in a website value cannot break the table", () => {
  const markdown = renderSchedulingHealthMarkdown({
    audits: 1,
    outstanding: [{ ...OUTSTANDING[0], origin: "https://example.com/a|b" }]
  }, { repository: "mgifford/open-scans" });
  assert.match(markdown, /a\\\|b/);
});

test("long lists are truncated with a counted note", () => {
  const many = Array.from({ length: 5 }, (_, index) => ({
    ...OUTSTANDING[0],
    auditId: `issue-${index}-2026-11-22T00:00:00.000Z`,
    issueNumber: index
  }));
  const markdown = renderSchedulingHealthMarkdown({ audits: 5, outstanding: many }, { maxRows: 2 });
  assert.match(markdown, /3 more outstanding audit\(s\) are not shown\./);
});
