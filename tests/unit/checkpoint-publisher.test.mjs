import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";

import { createAuditStore } from "../../scanner/audit-state-store.mjs";
import { createAuditManifest } from "../../scanner/scheduled-audit.mjs";
import { appendResult, writeCheckpointHeader } from "../../scanner/scan-checkpoint.mjs";

const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));

function git(cwd, args) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

function setupRepository(root) {
  const origin = join(root, "origin.git");
  git(root, ["init", "--bare", "-b", "main", origin]);
  const work = join(root, "work");
  git(root, ["clone", origin, work]);
  git(work, ["config", "user.name", "Open Scans Test"]);
  git(work, ["config", "user.email", "test@example.invalid"]);
  writeFileSync(join(work, "README.md"), "fixture\n", "utf8");
  git(work, ["add", "README.md"]);
  git(work, ["commit", "-m", "fixture"]);
  git(work, ["push", "origin", "HEAD:main"]);
  return { origin, work };
}

function createAudit(work, attemptId) {
  const store = createAuditStore(join(work, "audit-state"));
  const manifest = createAuditManifest({
    issue: { number: 401, title: "FRIDAY: fixture", url: "https://github.com/mgifford/open-scans/issues/401" },
    request: {
      engines: ["axe"],
      browser: "chromium",
      requestedUrls: ["https://example.com/"],
      crawlBaseUrl: "https://example.com/"
    },
    scheduledFor: "2026-12-10T22:00:00Z",
    trigger: "manual",
    config: { completionWindowHours: 24, maxRetries: 2 },
    now: new Date("2026-12-10T22:00:00Z")
  });
  store.createIfAbsent(manifest);
  store.reserve(manifest.auditId, {
    attemptId,
    workerId: "test-run",
    ttlMs: 180 * 60_000,
    now: new Date("2026-12-10T22:00:00Z")
  });
  return { store, auditId: manifest.auditId };
}

function addLocalResults(work) {
  writeCheckpointHeader(join(work, ".scan-output"), {
    issueNumber: 401,
    auditId: null,
    targets: ["https://example.com/", "https://example.com/b"]
  });
  appendResult(join(work, ".scan-output"), {
    submittedUrl: "https://example.com/",
    normalizedUrl: "https://example.com/",
    error: null
  }, { normalizedUrl: "https://example.com/" });
  appendResult(join(work, ".scan-output"), {
    submittedUrl: "https://example.com/b",
    normalizedUrl: "https://example.com/b",
    error: null
  }, { normalizedUrl: "https://example.com/b" });
}

test("an acknowledged segment is pushed, survives a fresh clone and is restored", () => {
  const root = mkdtempSync(join(tmpdir(), "open-scans-publisher-"));
  try {
    const { origin, work } = setupRepository(root);
    const { auditId } = createAudit(work, "attempt-1");
    // The dispatcher commits the reservation before a worker starts; mirror
    // that here so the publisher's segment has a manifest to attach to.
    git(work, ["add", "audit-state"]);
    git(work, ["commit", "-m", "reserve audit"]);
    git(work, ["push", "origin", "HEAD:main"]);
    addLocalResults(work);

    execFileSync(process.execPath, [
      join(REPO_ROOT, "scanner", "publish-checkpoint.mjs"),
      `--audit=${auditId}`,
      "--attempt=attempt-1",
      "--output=.scan-output",
      "--state=audit-state",
      "--branch=main",
      "--once"
    ], { cwd: work, encoding: "utf8", env: { ...process.env, GITHUB_OUTPUT: "" } });

    const segmentPath = git(work, ["ls-tree", "-r", "--name-only", "origin/main", "audit-state"]);
    assert.match(segmentPath, /checkpoints\/segment-.*\.ndjson\.gz/);
    // A checkpoint commit must not trigger Pages/CI for every 60-second segment.
    assert.match(git(work, ["log", "-1", "--format=%s", "origin/main"]), /\[skip ci\]/);

    const restored = join(root, "restored");
    git(root, ["clone", origin, restored]);
    git(restored, ["config", "user.name", "Open Scans Test"]);
    git(restored, ["config", "user.email", "test@example.invalid"]);

    execFileSync(process.execPath, [
      join(REPO_ROOT, "scanner", "audit-worker.mjs"),
      "prepare",
      `--audit=${auditId}`,
      "--attempt=attempt-1",
      "--state=audit-state",
      "--output=.scan-output",
      "--event=.tmp/event.json"
    ], { cwd: restored, encoding: "utf8", env: { ...process.env, GITHUB_OUTPUT: "" } });

    const checkpoint = readFileSync(join(restored, ".scan-output", "checkpoints", "results.ndjson"), "utf8");
    assert.match(checkpoint, /"type":"header"/);
    assert.match(checkpoint, /example\.com\//);
    assert.match(checkpoint, /example\.com\/b/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("a stale attempt does not publish a segment", () => {
  const root = mkdtempSync(join(tmpdir(), "open-scans-publisher-"));
  try {
    const { origin, work } = setupRepository(root);
    const { auditId } = createAudit(work, "attempt-1");
    // The dispatcher commits the reservation before a worker starts; mirror
    // that here so the publisher's segment has a manifest to attach to.
    git(work, ["add", "audit-state"]);
    git(work, ["commit", "-m", "reserve audit"]);
    git(work, ["push", "origin", "HEAD:main"]);
    addLocalResults(work);

    execFileSync(process.execPath, [
      join(REPO_ROOT, "scanner", "publish-checkpoint.mjs"),
      `--audit=${auditId}`,
      "--attempt=attempt-2",
      "--output=.scan-output",
      "--state=audit-state",
      "--branch=main",
      "--once"
    ], { cwd: work, encoding: "utf8", env: { ...process.env, GITHUB_OUTPUT: "" } });

    const tree = git(work, ["ls-tree", "-r", "--name-only", "origin/main", "audit-state"]);
    assert.doesNotMatch(tree, /segment-/);
    assert.ok(existsSync(join(work, "audit-state")));
    const log = git(origin, ["log", "--oneline", "main"]);
    assert.match(log, /reserve audit/);
    assert.doesNotMatch(log, /checkpoint/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
