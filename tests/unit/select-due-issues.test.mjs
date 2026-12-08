import test from "node:test";
import assert from "node:assert/strict";

import { parseTimedPrefix, isDueToday, selectDueIssues } from "../../scanner/select-due-issues.mjs";

const SUNDAY = new Date("2026-12-13T00:15:00Z");
const MONDAY = new Date("2026-12-14T00:15:00Z");
const FIRST_OF_DECEMBER = new Date("2026-12-01T00:15:00Z");
const FIRST_OF_JANUARY = new Date("2027-01-01T00:15:00Z");

function issue(number, title, createdAt = "2026-11-19T10:59:41Z") {
  return {
    number,
    title,
    body: `https://example.com/${number}`,
    url: `https://github.com/mgifford/open-scans/issues/${number}`,
    createdAt,
    author: { login: "mgifford" }
  };
}

test("parseTimedPrefix accepts the documented forms", () => {
  assert.equal(parseTimedPrefix("SUNDAY: ALL Complete audit"), "SUNDAY");
  assert.equal(parseTimedPrefix("#SUNDAY: complete audit"), "SUNDAY");
  assert.equal(parseTimedPrefix("  sunday: complete audit"), "SUNDAY");
  assert.equal(parseTimedPrefix("MONDAYS: LocalGov"), "MONDAYS");
  assert.equal(parseTimedPrefix("WEEKLY: London"), "WEEKLY");
  assert.equal(parseTimedPrefix("SCAN: example.gov"), null);
  assert.equal(parseTimedPrefix(""), null);
});

test("isDueToday matches weekday, monthly, and quarterly prefixes", () => {
  assert.equal(isDueToday("SUNDAY", issue(1, "SUNDAY: x"), SUNDAY), true);
  assert.equal(isDueToday("SUNDAY", issue(1, "SUNDAY: x"), MONDAY), false);
  assert.equal(isDueToday("MONDAY", issue(2, "MONDAY: x"), MONDAY), true);
  assert.equal(isDueToday("MONDAY", issue(2, "MONDAY: x"), SUNDAY), false);
  assert.equal(isDueToday("MONTHLY", issue(3, "MONTHLY: x"), FIRST_OF_DECEMBER), true);
  assert.equal(isDueToday("MONTHLY", issue(3, "MONTHLY: x"), SUNDAY), false);
  assert.equal(isDueToday("QUARTERLY", issue(4, "QUARTERLY: x"), FIRST_OF_JANUARY), true);
  assert.equal(isDueToday("QUARTERLY", issue(4, "QUARTERLY: x"), FIRST_OF_DECEMBER), false);
});

test("WEEKLY runs on the weekday the issue was created", () => {
  const createdSunday = issue(5, "WEEKLY: London", "2026-12-06T00:15:00Z");
  const createdSaturday = issue(6, "WEEKLY: London", "2026-12-05T00:15:00Z");
  assert.equal(isDueToday("WEEKLY", createdSunday, SUNDAY), true);
  assert.equal(isDueToday("WEEKLY", createdSaturday, SUNDAY), false);
});

test("selectDueIssues returns only the issues due today", () => {
  const issues = [
    issue(401, "SUNDAY: ALL Complete audit - Report a Goose"),
    issue(38, "MONDAY: LocalGov Drupal"),
    issue(68, "WEEKLY: London DARKMODE", "2026-12-05T00:15:00Z"),
    issue(50, "WEEKLY: Sunday report", "2026-12-06T00:15:00Z"),
    issue(1, "SCAN: example.gov")
  ];

  assert.deepEqual(
    selectDueIssues({ issues, now: SUNDAY }).map((item) => item.number),
    [401, 50]
  );
  assert.deepEqual(
    selectDueIssues({ issues, now: MONDAY }).map((item) => item.number),
    [38]
  );
});

test("a manual issue number overrides the day match", () => {
  const issues = [
    issue(401, "SUNDAY: ALL Complete audit - Report a Goose"),
    issue(38, "MONDAY: LocalGov Drupal")
  ];

  assert.deepEqual(
    selectDueIssues({ issues, now: MONDAY, manualIssueNumber: 401 }).map((item) => item.number),
    [401]
  );
  assert.equal(selectDueIssues({ issues, now: SUNDAY, manualIssueNumber: "38" })[0].triggerType, "MONDAY");
});

test("a manual issue number must be open and timed", () => {
  const issues = [issue(1, "SCAN: example.gov")];
  assert.throws(
    () => selectDueIssues({ issues, now: SUNDAY, manualIssueNumber: 999 }),
    /not open or does not have a timed prefix/
  );
  assert.throws(
    () => selectDueIssues({ issues, now: SUNDAY, manualIssueNumber: 1 }),
    /not open or does not have a timed prefix/
  );
  assert.throws(
    () => selectDueIssues({ issues, now: SUNDAY, manualIssueNumber: 0 }),
    /Invalid issue number/
  );
});

test("closed or pull-request entries are ignored", () => {
  const issues = [
    issue(401, "SUNDAY: ALL Complete audit - Report a Goose"),
    { ...issue(402, "SUNDAY: pull request"), pull_request: {} }
  ];
  assert.deepEqual(
    selectDueIssues({ issues, now: SUNDAY }).map((item) => item.number),
    [401]
  );
});
