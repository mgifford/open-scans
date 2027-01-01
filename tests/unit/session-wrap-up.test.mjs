import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  collectWrapUpPreflight,
  collectWrapUpState,
  formatWrapUp,
  formatWrapUpPreflight
} from "../../scripts/session-wrap-up.mjs";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));
const scriptPath = fileURLToPath(new URL("../../scripts/session-wrap-up.mjs", import.meta.url));

function syntheticState(overrides = {}) {
  return {
    generatedAt: "2026-11-20T21:00:00.000Z",
    branch: "feat/example",
    lastCommit: "abc1234 A commit",
    uncommittedFiles: [],
    commitsAheadOfMain: 1,
    commitsBehindMain: 0,
    stashes: [],
    openPullRequests: [{ number: 7, title: "Example", branch: "feat/example" }],
    clean: true,
    ...overrides
  };
}

test("wrap-up report states branch, changes and pull requests", () => {
  const text = formatWrapUp(syntheticState());
  assert.match(text, /Branch: feat\/example/);
  assert.match(text, /Ahead of origin\/main: 1/);
  assert.match(text, /Open pull requests: 1/);
  assert.match(text, /#7 Example/);
});

test("wrap-up report lists uncommitted files and a finish checklist", () => {
  const text = formatWrapUp(syntheticState({ uncommittedFiles: ["M scanner/run-scan.mjs"], clean: false }));
  assert.match(text, /Uncommitted changes: 1/);
  assert.match(text, /M scanner\/run-scan\.mjs/);
  assert.match(text, /Finish checklist/);
  assert.match(text, /Never force-push main|never force-push main/);
  assert.match(text, /Handoff skeleton/);
  assert.match(text, /\*\*Last updated:\*\* 2026-11-20/);
});

test("state collection is read-only and returns the documented shape", () => {
  const state = collectWrapUpState();
  assert.equal(typeof state.branch, "string");
  assert.ok(Array.isArray(state.uncommittedFiles));
  assert.ok(Array.isArray(state.stashes));
  assert.ok(Array.isArray(state.openPullRequests));
  assert.equal(typeof state.commitsAheadOfMain, "number");
});

test("the CLI emits parseable JSON", () => {
  const run = spawnSync(process.execPath, [scriptPath, "--json"], {
    cwd: repoRoot,
    encoding: "utf8"
  });
  assert.equal(run.status, 0, run.stderr);
  const parsed = JSON.parse(run.stdout);
  assert.ok(Array.isArray(parsed.uncommittedFiles));
  assert.equal(typeof parsed.generatedAt, "string");
});

test("preflight report names the local work that needs wrap-up", () => {
  const text = formatWrapUpPreflight({
    generatedAt: "2027-01-01T21:00:00.000Z",
    branch: "feat/example",
    needsAttention: true,
    reasons: ["2 uncommitted file(s)", "1 stash(es)"]
  });
  assert.match(text, /Branch: feat\/example/);
  assert.match(text, /2 uncommitted file\(s\)/);
  assert.match(text, /1 stash\(es\)/);
  assert.match(text, /npm run wrap-up/);
});

function git(cwd, ...args) {
  const run = spawnSync("git", args, { cwd, encoding: "utf8" });
  assert.equal(run.status, 0, `git ${args.join(" ")} failed: ${run.stderr}`);
  return run.stdout.trim();
}

function initRepo(t) {
  const cwd = mkdtempSync(join(tmpdir(), "wrap-up-preflight-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  git(cwd, "init", "-q", "-b", "main");
  git(cwd, "config", "user.name", "Wrap Up Test");
  git(cwd, "config", "user.email", "wrap-up@example.invalid");
  git(cwd, "remote", "add", "origin", "https://example.invalid/open-scans.git");
  writeFileSync(join(cwd, "a.txt"), "base\n");
  git(cwd, "add", "a.txt");
  git(cwd, "commit", "-q", "-m", "base");
  git(cwd, "update-ref", "refs/remotes/origin/main", "HEAD");
  return cwd;
}

function preflight(cwd, ...extra) {
  return spawnSync(process.execPath, [scriptPath, "--preflight", ...extra], {
    cwd,
    encoding: "utf8"
  });
}

test("preflight is silent on a clean branch with nothing unpushed", (t) => {
  const cwd = initRepo(t);
  const run = preflight(cwd);
  assert.equal(run.status, 0, run.stderr);
  assert.equal(run.stdout, "");
});

test("preflight reports uncommitted files and exits 1", (t) => {
  const cwd = initRepo(t);
  writeFileSync(join(cwd, "a.txt"), "edited\n");
  const run = preflight(cwd);
  assert.equal(run.status, 1, run.stderr);
  assert.match(run.stdout, /Branch: main/);
  assert.match(run.stdout, /1 uncommitted file\(s\)/);
});

test("preflight reports a stash even when the working tree is clean", (t) => {
  const cwd = initRepo(t);
  writeFileSync(join(cwd, "a.txt"), "stashed\n");
  git(cwd, "stash", "push", "-q", "-m", "example");
  const run = preflight(cwd);
  assert.equal(run.status, 1, run.stderr);
  assert.match(run.stdout, /1 stash\(es\)/);
});

test("preflight reports a local branch whose commit is not pushed or in main", (t) => {
  const cwd = initRepo(t);
  git(cwd, "switch", "-q", "-c", "feat/local-only");
  writeFileSync(join(cwd, "a.txt"), "feature\n");
  git(cwd, "commit", "-q", "-am", "feature change");
  const run = preflight(cwd);
  assert.equal(run.status, 1, run.stderr);
  assert.match(run.stdout, /Branch: feat\/local-only/);
  assert.match(run.stdout, /not on origin\/main or a pushed branch/);
});

test("preflight stays silent once the branch is pushed, even if main has not merged it", (t) => {
  const cwd = initRepo(t);
  git(cwd, "switch", "-q", "-c", "feat/pushed");
  writeFileSync(join(cwd, "a.txt"), "feature\n");
  git(cwd, "commit", "-q", "-am", "feature change");
  git(cwd, "update-ref", "refs/remotes/origin/feat/pushed", "HEAD");
  git(cwd, "config", "branch.feat/pushed.remote", "origin");
  git(cwd, "config", "branch.feat/pushed.merge", "refs/heads/feat/pushed");
  const run = preflight(cwd, "--json");
  assert.equal(run.status, 0, run.stderr);
  const parsed = JSON.parse(run.stdout);
  assert.equal(parsed.needsAttention, false);
  assert.deepEqual(parsed.reasons, []);
});

test("preflight treats a squash-merged branch with no upstream as finished", (t) => {
  const cwd = initRepo(t);
  git(cwd, "switch", "-q", "-c", "feat/squashed");
  writeFileSync(join(cwd, "a.txt"), "feature\n");
  git(cwd, "commit", "-q", "-am", "feature change");
  git(cwd, "switch", "-q", "main");
  writeFileSync(join(cwd, "a.txt"), "feature\n");
  git(cwd, "commit", "-q", "-am", "squash merge of feature");
  git(cwd, "update-ref", "refs/remotes/origin/main", "HEAD");
  git(cwd, "switch", "-q", "feat/squashed");
  const run = preflight(cwd, "--json");
  assert.equal(run.status, 0, run.stderr);
  const parsed = JSON.parse(run.stdout);
  assert.equal(parsed.needsAttention, false);
  assert.equal(typeof parsed.generatedAt, "string");
});

test("collectWrapUpPreflight returns the documented shape outside git", () => {
  const cwd = mkdtempSync(join(tmpdir(), "wrap-up-preflight-nogit-"));
  try {
    const run = preflight(cwd);
    assert.equal(run.status, 1, run.stderr);
    assert.match(run.stdout, /not inside a git working tree/);
    const state = collectWrapUpPreflight();
    assert.equal(typeof state.needsAttention, "boolean");
    assert.ok(Array.isArray(state.reasons));
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
