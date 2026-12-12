/**
 * Publish acknowledged checkpoint segments during a scan.
 *
 * Runs alongside `run-scan.mjs` in the worker job. Every interval it copies the
 * new *complete* lines from the local checkpoint into an immutable gzip segment
 * under the audit's `checkpoints/` directory, commits it and confirms a push to
 * the state branch. The segment file is the acknowledgement: it is durable only
 * after the push succeeds.
 *
 * This is the runner-cancellation layer, not a replacement for the local
 * checkpoint. Maximum work at risk is one checkpoint interval plus the push
 * latency (60 s + a few seconds by default).
 *
 * Usage:
 *   node scanner/publish-checkpoint.mjs --audit=<id> --attempt=<id>
 *     [--output=.scan-output] [--state=audit-state] [--branch=main]
 *     [--interval=60] [--once]
 *
 * @module publish-checkpoint
 */

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";

import { createAuditStore, manifestPath } from "./audit-state-store.mjs";
import { loadSchedulerConfig } from "./scheduler-config.mjs";
import {
  buildCheckpointSegment,
  checkpointPath,
  readPublishedOffset,
  segmentFileName,
  writePublishedOffset
} from "./scan-checkpoint.mjs";

function parseArgs(argv) {
  const args = {
    audit: null,
    attempt: null,
    output: ".scan-output",
    state: "audit-state",
    branch: null,
    interval: null,
    once: false
  };
  for (const raw of argv) {
    const [key, ...rest] = String(raw).split("=");
    const value = rest.join("=");
    if (key === "--audit") args.audit = value;
    else if (key === "--attempt") args.attempt = value;
    else if (key === "--output") args.output = value || ".scan-output";
    else if (key === "--state") args.state = value || "audit-state";
    else if (key === "--branch") args.branch = value || null;
    else if (key === "--interval") args.interval = Math.max(5, Number(value) || 60);
    else if (key === "--once") args.once = true;
  }
  return args;
}

async function sleep(ms, isStopped = () => false) {
  const deadline = Date.now() + ms;
  while (Date.now() < deadline && !isStopped()) {
    await new Promise((resolve) => setTimeout(resolve, Math.min(500, deadline - Date.now())));
  }
}

function git(args, cwd) {
  return spawnSync("git", args, { cwd, encoding: "utf8" });
}

function log(message) {
  console.error(`[checkpoint] ${message}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.audit || !args.attempt || !args.branch) {
    console.error(
      "Usage: node scanner/publish-checkpoint.mjs --audit=<id> --attempt=<id> --branch=<name> [--interval=60] [--once]"
    );
    process.exitCode = 1;
    return;
  }

  let intervalSeconds = args.interval;
  if (intervalSeconds === null) {
    try {
      intervalSeconds = loadSchedulerConfig({ env: process.env, cwd: process.cwd() })
        .config.batch.checkpointIntervalSeconds;
    } catch {
      intervalSeconds = 60;
    }
  }
  intervalSeconds = Math.max(5, Number(intervalSeconds) || 60);

  const cwd = process.cwd();
  // The worker's final commit step sets this later; the publisher runs first
  // and must be able to commit its segment.
  git(["config", "user.name", "github-actions[bot]"], cwd);
  git(["config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"], cwd);

  const store = createAuditStore(args.state);
  const manifestFile = manifestPath(args.state, args.audit);
  const auditDir = dirname(manifestFile);
  const segmentsDir = join(auditDir, "checkpoints");
  mkdirSync(segmentsDir, { recursive: true });
  const checkpointFile = checkpointPath(args.output);

  let stopped = false;
  for (const signal of ["SIGTERM", "SIGINT"]) {
    process.once(signal, () => {
      stopped = true;
    });
  }

  log(`publisher started for ${args.audit} attempt ${args.attempt} interval=${intervalSeconds}s branch=${args.branch}`);
  let offset = readPublishedOffset(args.output);
  let pending = null;

  while (!stopped) {
    const manifest = store.read(args.audit);
    if (!manifest) {
      log(`manifest ${args.audit} disappeared; stopping`);
      break;
    }
    if (manifest.completedAt) {
      log(`audit ${args.audit} is complete; stopping`);
      break;
    }
    if (!manifest.lease || manifest.lease.attemptId !== args.attempt) {
      log(`lease for ${args.audit} is no longer ${args.attempt}; stopping`);
      break;
    }

    if (!pending) {
      const segment = buildCheckpointSegment({ checkpointFile, fromOffset: offset });
      if (segment) {
        const name = segmentFileName({ attemptId: args.attempt });
        const target = join(segmentsDir, name);
        const temporary = `${target}.tmp-${process.pid}`;
        writeFileSync(temporary, segment.buffer);
        renameSync(temporary, target);
        pending = { name, target, nextOffset: segment.nextOffset, resultCount: segment.resultCount, bytes: segment.bytes };
        log(`segment ${name} results=${segment.resultCount} bytes=${segment.bytes}`);
      }
    }

    if (pending) {
      const relativeTarget = relative(cwd, pending.target);
      const add = git(["add", "--", relativeTarget], cwd);
      if (add.status !== 0) {
        log(`git add failed: ${add.stderr.trim()}`);
      }
      const commit = git(["commit", "-m", `chore(checkpoint): ${args.audit} ${pending.name} [skip ci]`], cwd);
      if (commit.status !== 0) {
        log(`git commit failed: ${commit.stderr.trim()}`);
      }

      let pushed = false;
      for (let attempt = 1; attempt <= 3 && !stopped; attempt += 1) {
        const pull = git(["pull", "--rebase", "origin", args.branch], cwd);
        if (pull.status !== 0) {
          git(["rebase", "--abort"], cwd);
          log(`pull attempt ${attempt} failed: ${pull.stderr.trim()}`);
          await sleep(attempt * 1000, () => stopped);
          continue;
        }
        // A rebase can bring a newer reservation. Do not publish stale work.
        const latest = store.read(args.audit);
        if (!latest?.lease || latest.lease.attemptId !== args.attempt) {
          log("lease changed during publish; stopping without pushing");
          stopped = true;
          break;
        }
        const push = git(["push", "origin", `HEAD:${args.branch}`], cwd);
        if (push.status === 0) {
          pushed = true;
          break;
        }
        log(`push attempt ${attempt} failed: ${push.stderr.trim()}`);
        await sleep(attempt * 1000, () => stopped);
      }

      if (pushed) {
        offset = pending.nextOffset;
        writePublishedOffset(args.output, offset);
        log(`acknowledged ${pending.name} offset=${offset}`);
        pending = null;
      } else if (stopped) {
        break;
      }
    }

    if (args.once) break;
    await sleep(intervalSeconds * 1000, () => stopped);
  }

  // Leave a pending, unpushed segment in the tree. The worker's final commit
  // step includes it with the report, so it is not lost. Do not leave a rebase
  // in progress for that step.
  for (const marker of ["rebase-merge", "rebase-apply"]) {
    if (existsSync(join(cwd, ".git", marker))) {
      git(["rebase", "--abort"], cwd);
      break;
    }
  }
  if (pending && !existsSync(pending.target)) unlinkSync(pending.target);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(`[checkpoint] failed: ${error?.stack ?? error}`);
    process.exitCode = 1;
  });
}
