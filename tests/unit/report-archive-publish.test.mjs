import test from "node:test";
import assert from "node:assert/strict";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";

import { createArchive, hashFiles, mergeIndex, publishArchive } from "../../scanner/report-archive-publish.mjs";
import { reportsUsedByTests, selectArchivableReports } from "../../scanner/report-archive.mjs";
import { parseArgs } from "../../scripts/publish-report-archives.mjs";

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

function setup(t) {
  const base = mkdtempSync(join(tmpdir(), "archive-publish-test-"));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const root = join(base, "issues");
  const add = (issue, stamp, files) => {
    const directory = join(root, issue, stamp);
    mkdirSync(join(directory, "extra"), { recursive: true });
    for (const [name, text] of Object.entries(files)) writeFileSync(join(directory, name), text);
    return directory;
  };
  const files = { "report.json": '{"scanTitle":"Old scan","scannedAt":"2026-01-02T00:00:00.000Z"}', "report.html": "<h1>é</h1>", "extra/a b.txt": "x" };
  const old = add("issue-7", "2026-01-02T00-00-00-000Z", files);
  for (const day of ["03", "04"]) add("issue-7", `2026-01-${day}T00-00-00-000Z`, files);
  const plan = (options = {}) =>
    selectArchivableReports({ root, now: new Date("2026-12-01"), keepLatest: 1, ...options });

  // Stands in for GitHub releases: a folder. `corrupt` changes what a reader would download.
  const remote = join(base, "remote");
  mkdirSync(remote);
  const store = {
    uploads: 0,
    corrupt: false,
    url: (tag, name) => `https://example.org/${tag}/${name}`,
    has: (tag, name) => existsSync(join(remote, name)),
    upload(tag, path) {
      this.uploads += 1;
      copyFileSync(path, join(remote, basename(path)));
    },
    async download(tag, name, path) {
      copyFileSync(join(remote, name), path);
      if (this.corrupt) writeFileSync(path, "not the archive");
    }
  };
  return { old, plan, remote, store, add };
}

test("a report is archived, downloaded and checked, and the original is untouched", async (t) => {
  const { old, plan, store } = setup(t);
  const before = await hashFiles(old);
  const candidate = plan().candidates[0];
  const entry = await publishArchive(candidate, store);

  assert.equal(entry.issue, 7);
  assert.equal(entry.title, "Old scan");
  assert.equal(entry.files, 3);
  assert.equal(entry.url, "https://example.org/reports-archive-2026/issue-7__2026-01-02T00-00-00-000Z.zip");
  assert.match(entry.sha256, /^[0-9a-f]{64}$/);
  assert.deepEqual(await hashFiles(old), before);

  // Repeating an interrupted run checks the uploaded file and does not upload again.
  assert.deepEqual(await publishArchive(candidate, store), entry);
  assert.equal(store.uploads, 1);
});

test("a damaged download is refused", async (t) => {
  const { plan, store } = setup(t);
  store.corrupt = true;
  await assert.rejects(publishArchive(plan().candidates[0], store), /changed between upload and download/);
});

test("an uploaded archive that differs from the report is refused, not replaced", async (t) => {
  const { old, plan, remote, store } = setup(t);
  const candidate = plan().candidates[0];
  createArchive(candidate, join(remote, candidate.archiveName));
  writeFileSync(join(old, "report.html"), "changed");
  writeFileSync(join(old, "new.txt"), "new");
  await assert.rejects(publishArchive(candidate, store), /does not match the report: .*new\.txt, .*report\.html/);
  assert.equal(store.uploads, 0);
});

test("link pages for archived reports and reports used by tests are not selected", (t) => {
  const { add, plan } = setup(t);
  assert.equal(plan().candidates.length, 2);
  add("issue-7", "2026-01-01T00-00-00-000Z", { "report.html": "archived" });
  assert.equal(plan().candidates.length, 2);
  const exclude = new Set(["issue-7/2026-01-02T00-00-00-000Z"]);
  assert.deepEqual(plan({ exclude }).candidates.map((c) => c.stamp), ["2026-01-03T00-00-00-000Z"]);
});

test("the reports used by unit tests are read from the workflow", () => {
  const used = reportsUsedByTests(read(".github/workflows/unit-tests.yml"));
  assert.ok(used.has("issue-401/2026-12-13T10-33-29-109Z"));
  assert.throws(() => reportsUsedByTests("nothing here"), /refusing/);
});

test("the index keeps one entry per report, newest first", () => {
  const first = mergeIndex(null, [{ issue: 1, stamp: "2026-01-01" }, { issue: 2, stamp: "2026-02-01" }]);
  const second = mergeIndex(first, [{ issue: 1, stamp: "2026-01-01", sha256: "new" }]);
  assert.deepEqual(second.reports, [{ issue: 2, stamp: "2026-02-01" }, { issue: 1, stamp: "2026-01-01", sha256: "new" }]);
});

test("uploading needs an explicit choice, a limit and a repository", () => {
  assert.equal(parseArgs(["--limit=3"]).publish, false);
  assert.throws(() => parseArgs([]), /--limit is required/);
  assert.throws(() => parseArgs(["--limit=0"]), /--limit is required/);
  assert.throws(() => parseArgs(["--limit=3", "--publish"]), /--repo/);
  assert.throws(() => parseArgs(["--limit=3", "--delete"]), /Unknown option/);
});

test("the archive workflow is manual, plans by default and does not change the repository", () => {
  const workflow = read(".github/workflows/archive-reports.yml");
  assert.match(workflow, /^on:\n {2}workflow_dispatch:/m);
  assert.doesNotMatch(workflow, /schedule:|push:|git (push|commit|rm)/);
  assert.match(workflow, /publish:[\s\S]*?default: false/);
});
