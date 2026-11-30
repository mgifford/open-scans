import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import {
  listReportDirectories,
  parseReportTimestamp,
  selectArchivableReports
} from "../../scanner/report-archive.mjs";

function makeReport(root, issue, stamp, bytes = 10) {
  const dir = join(root, issue, stamp);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "report.json"), "x".repeat(bytes));
  return dir;
}

test("parseReportTimestamp accepts scan directory names and rejects others", () => {
  assert.equal(parseReportTimestamp("2026-11-30T06-44-31-901Z").toISOString(), "2026-11-30T06:44:31.901Z");
  assert.equal(parseReportTimestamp("2026-11-30T06-44-31Z"), null);
  assert.equal(parseReportTimestamp("trends.json"), null);
  assert.equal(parseReportTimestamp(""), null);
});

test("selectArchivableReports keeps the newest N per issue and the age cutoff", () => {
  const root = mkdtempSync(join(tmpdir(), "open-scans-archive-"));
  try {
    makeReport(root, "issue-1", "2026-08-01T00-00-00-000Z");
    makeReport(root, "issue-1", "2026-08-02T00-00-00-000Z");
    makeReport(root, "issue-1", "2026-08-03T00-00-00-000Z");
    makeReport(root, "issue-1", "2026-08-04T00-00-00-000Z");
    makeReport(root, "issue-1", "2026-11-01T00-00-00-000Z");
    makeReport(root, "issue-2", "2026-07-01T00-00-00-000Z");
    makeReport(root, "issue-2", "2026-07-02T00-00-00-000Z");
    makeReport(root, "issue-2", "2026-07-03T00-00-00-000Z");
    makeReport(root, "issue-3", "2026-06-01T00-00-00-000Z");
    makeReport(root, "issue-4", "not-a-timestamp");

    const plan = selectArchivableReports({
      root,
      now: new Date("2026-11-30T00:00:00Z"),
      olderThanDays: 60,
      keepLatest: 2
    });

    assert.equal(plan.cutoff, "2026-10-01T00:00:00.000Z");
    assert.equal(plan.totals.directories, 9);
    assert.equal(plan.protected, 5);
    assert.equal(plan.live, 5);
    assert.equal(plan.candidates.length, 4);
    assert.deepEqual(
      plan.candidates.map((candidate) => `${candidate.issue}/${candidate.stamp}`),
      [
        "issue-2/2026-07-01T00-00-00-000Z",
        "issue-1/2026-08-01T00-00-00-000Z",
        "issue-1/2026-08-02T00-00-00-000Z",
        "issue-1/2026-08-03T00-00-00-000Z"
      ]
    );
    assert.equal(plan.totals.bytes, 90);
    assert.equal(plan.totals.candidateBytes, 40);
    assert.equal(plan.candidates[0].archiveName, "issue-2__2026-07-01T00-00-00-000Z.tar.gz");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("listReportDirectories sorts oldest first and ignores non-scan entries", () => {
  const root = mkdtempSync(join(tmpdir(), "open-scans-archive-list-"));
  try {
    makeReport(root, "issue-1", "2026-08-02T00-00-00-000Z", 5);
    makeReport(root, "issue-1", "2026-08-01T00-00-00-000Z", 7);
    mkdirSync(join(root, "issue-1", "notes"));
    writeFileSync(join(root, "issue-1", "trends.json"), "{}");
    const dirs = listReportDirectories(join(root, "issue-1"));
    assert.equal(dirs.length, 2);
    assert.equal(dirs[0].stamp, "2026-08-01T00-00-00-000Z");
    assert.equal(dirs[0].bytes, 7);
    assert.equal(dirs[1].stamp, "2026-08-02T00-00-00-000Z");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a missing root is an empty plan, not an error", () => {
  const plan = selectArchivableReports({ root: "/definitely/not/a/report/root" });
  assert.deepEqual(plan.candidates, []);
  assert.equal(plan.protected, 0);
  assert.equal(plan.live, 0);
  assert.equal(plan.totals.directories, 0);
});
