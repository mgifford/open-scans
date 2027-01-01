#!/usr/bin/env node
/**
 * Session wrap-up state collector.
 *
 * This does not commit, push, or edit documentation. It gathers the facts a
 * session needs to finish cleanly and prints a checklist plus a handoff
 * skeleton, so the human or agent can make an informed decision.
 *
 * Usage:
 *   node scripts/session-wrap-up.mjs                      # human-readable
 *   node scripts/session-wrap-up.mjs --json               # machine-readable
 *   node scripts/session-wrap-up.mjs --preflight          # silent when clean, exit 1 when local work remains
 *   node scripts/session-wrap-up.mjs --preflight --json   # machine-readable preflight
 */
import { execFileSync, spawnSync } from "node:child_process";

function runResult(command, args = []) {
  const result = spawnSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  return {
    ok: result.status === 0,
    stdout: (result.stdout ?? "").trim(),
    stderr: (result.stderr ?? "").trim(),
    status: result.status
  };
}

function run(command, args = []) {
  return runResult(command, args).stdout;
}

function hasCommand(command) {
  try {
    execFileSync("command", ["-v", command], { shell: true, stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function git(args) {
  return run("git", args);
}

export function collectWrapUpState({ now = new Date() } = {}) {
  const branch = git(["branch", "--show-current"]) || "(detached)";
  const status = git(["status", "--porcelain"]);
  const uncommitted = status ? status.split("\n").filter(Boolean) : [];

  const aheadBehind = git(["rev-list", "--left-right", "--count", "origin/main...HEAD"]).split(/\s+/);
  const behind = Number(aheadBehind[0] ?? 0);
  const ahead = Number(aheadBehind[1] ?? 0);

  const stashes = git(["stash", "list"])
    .split("\n")
    .filter(Boolean);

  const lastCommit = git(["log", "-1", "--pretty=%h %s"]) || null;

  let openPrs = [];
  if (hasCommand("gh")) {
    const prJson = run("gh", ["pr", "list", "--state", "open", "--json", "number,title,headRefName", "--limit", "20"]);
    if (prJson.startsWith("[")) {
      try {
        openPrs = JSON.parse(prJson).map((pr) => ({ number: pr.number, title: pr.title, branch: pr.headRefName }));
      } catch {
        openPrs = [];
      }
    }
  }

  return {
    generatedAt: now.toISOString(),
    branch,
    lastCommit,
    uncommittedFiles: uncommitted,
    commitsAheadOfMain: ahead,
    commitsBehindMain: behind,
    stashes,
    openPullRequests: openPrs,
    clean: uncommitted.length === 0
  };
}

export function formatWrapUp(state) {
  const lines = [];
  lines.push(`# Session wrap-up — ${state.generatedAt}`);
  lines.push("");
  lines.push(`- Branch: ${state.branch}`);
  lines.push(`- Last commit: ${state.lastCommit ?? "(none)"}`);
  lines.push(`- Ahead of origin/main: ${state.commitsAheadOfMain}; behind: ${state.commitsBehindMain}`);
  lines.push(`- Uncommitted changes: ${state.uncommittedFiles.length}`);
  for (const file of state.uncommittedFiles.slice(0, 40)) lines.push(`  - ${file}`);
  if (state.uncommittedFiles.length > 40) lines.push(`  - … ${state.uncommittedFiles.length - 40} more`);
  lines.push(`- Stashes: ${state.stashes.length}`);
  lines.push(`- Open pull requests: ${state.openPullRequests.length}`);
  for (const pr of state.openPullRequests) lines.push(`  - #${pr.number} ${pr.title} (${pr.branch})`);
  lines.push("");
  lines.push("## Finish checklist");
  lines.push("");
  for (const item of [
    "Stop starting new work; finish the current small step.",
    "Run npm run lint and the relevant tests; record the exact result.",
    "Commit in small, logically separate commits with descriptive messages.",
    "Push the branch and open or update a pull request; never force-push main.",
    "Update docs/AI-SESSION-HANDOFF.md with state, verified/unverified work and next steps.",
    "Update docs/AI-USAGE-HISTORY.md only for substantive milestones, not per-session notes.",
    "Leave the working tree clean; report branch, PR and CI links."
  ]) {
    lines.push(`- [ ] ${item}`);
  }
  lines.push("");
  lines.push("## Handoff skeleton");
  lines.push("");
  lines.push("```markdown");
  lines.push(`**Last updated:** ${state.generatedAt.slice(0, 10)}`);
  lines.push(`**Checkpoint:** ${state.lastCommit ?? "(no commit yet)"}`);
  lines.push("");
  lines.push("### What changed");
  lines.push("- …");
  lines.push("");
  lines.push("### Verified");
  lines.push("- … (tests/commands actually run, with results)");
  lines.push("");
  lines.push("### Unverified or known gaps");
  lines.push("- …");
  lines.push("");
  lines.push("### Next safe step");
  lines.push("- …");
  lines.push("```");
  lines.push("");
  lines.push("See docs/SESSION-WRAP-UP.md for the portable protocol.");
  return lines.join("\n");
}

function gitRefExists(ref) {
  return runResult("git", ["rev-parse", "--verify", "--quiet", ref]).ok;
}

/**
 * True when every path changed on this branch has the same content on
 * origin/main. A squash-merged branch (different commit, same files) is
 * therefore finished, not unpushed work.
 */
function branchContentMatchesMain() {
  const head = run("git", ["rev-parse", "HEAD"]);
  const mergeBase = head ? run("git", ["merge-base", "origin/main", head]) : "";
  if (!head || !mergeBase) return false;
  if (mergeBase === head) return true;
  const paths = run("git", ["diff", "--name-only", mergeBase, head]).split("\n").filter(Boolean);
  if (paths.length === 0) return true;
  const main = run("git", ["rev-parse", "origin/main"]);
  for (const path of paths) {
    const headBlob = run("git", ["rev-parse", "--verify", "--quiet", `${head}:${path}`]);
    const mainBlob = run("git", ["rev-parse", "--verify", "--quiet", `${main}:${path}`]);
    if (headBlob !== mainBlob) return false;
  }
  return true;
}

/**
 * Cheap, deterministic local gate for starting an on-demand wrap-up session.
 * It performs no network or pull-request calls and only reports local work
 * that has not reached a remote: uncommitted files, stashes, or unpushed
 * commits. Pushed branches with an open pull request are already on GitHub.
 */
export function collectWrapUpPreflight({ now = new Date() } = {}) {
  const generatedAt = now.toISOString();
  const inside = runResult("git", ["rev-parse", "--is-inside-work-tree"]);
  if (!inside.ok || inside.stdout !== "true") {
    return {
      generatedAt,
      branch: "(unknown)",
      needsAttention: true,
      reasons: ["not inside a git working tree"],
      uncommittedFiles: [],
      stashes: []
    };
  }

  const branch = run("git", ["branch", "--show-current"]) || "(detached)";
  const status = run("git", ["status", "--porcelain"]);
  const uncommittedFiles = status ? status.split("\n").filter(Boolean) : [];
  const stashes = run("git", ["stash", "list"]).split("\n").filter(Boolean);
  const reasons = [];
  if (uncommittedFiles.length > 0) reasons.push(`${uncommittedFiles.length} uncommitted file(s)`);
  if (stashes.length > 0) reasons.push(`${stashes.length} stash(es)`);

  if (!gitRefExists("origin/main")) {
    reasons.push("origin/main is unavailable; fetch before relying on this check");
  } else if (branch === "main") {
    const ahead = Number(run("git", ["rev-list", "--count", "origin/main..HEAD"]) || 0);
    if (ahead > 0) reasons.push(`${ahead} local commit(s) ahead of origin/main`);
  } else {
    const upstream = run("git", ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]);
    if (upstream && gitRefExists(upstream)) {
      const unpushed = Number(run("git", ["rev-list", "--count", `${upstream}..HEAD`]) || 0);
      if (unpushed > 0) reasons.push(`${unpushed} local commit(s) not pushed to ${upstream}`);
    } else if (!branchContentMatchesMain()) {
      const local = Number(run("git", ["rev-list", "--count", "origin/main..HEAD"]) || 0);
      reasons.push(local > 0
        ? `${local} local commit(s) are not on origin/main or a pushed branch`
        : "branch changes are not on origin/main or a pushed branch");
    }
  }

  return {
    generatedAt,
    branch,
    needsAttention: reasons.length > 0,
    reasons,
    uncommittedFiles,
    stashes
  };
}

export function formatWrapUpPreflight(state) {
  const lines = [];
  lines.push(`# Session wrap-up preflight — ${state.generatedAt}`);
  lines.push("");
  lines.push(`Branch: ${state.branch}`);
  lines.push("Local work needs wrap-up:");
  for (const reason of state.reasons) lines.push(`- ${reason}`);
  lines.push("");
  lines.push("Run `npm run wrap-up`, then follow docs/SESSION-WRAP-UP.md.");
  return lines.join("\n");
}

const isMain = import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  if (process.argv.includes("--preflight")) {
    const state = collectWrapUpPreflight();
    if (process.argv.includes("--json")) {
      process.stdout.write(JSON.stringify(state, null, 2) + "\n");
    } else if (state.needsAttention) {
      process.stdout.write(formatWrapUpPreflight(state) + "\n");
    }
    process.exitCode = state.needsAttention ? 1 : 0;
  } else {
    const state = collectWrapUpState();
    if (process.argv.includes("--json")) {
      process.stdout.write(JSON.stringify(state, null, 2) + "\n");
    } else {
      process.stdout.write(formatWrapUp(state) + "\n");
    }
  }
}
