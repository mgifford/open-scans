import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

function readRepoFile(relative) {
  return readFileSync(new URL(`../../${relative}`, import.meta.url), "utf8");
}

test("the branch-based Pages build excludes large report JSON", () => {
  const config = readRepoFile("_config.yml");
  assert.match(config, /^exclude:/m, "Pages build needs an exclude list");
  assert.match(config, /reports\/\*\*\/\*\.json$/m, "report.json sidecars must not be published");
  assert.match(config, /reports\/\*\*\/\*\.json\.gz$/m, "gzipped evidence must not be published");
});

test("the custom Pages deploy is the only deployment trigger and ignores state-only commits", () => {
  const workflow = readRepoFile(".github/workflows/deploy-pages.yml");
  const scheduled = readRepoFile(".github/workflows/scheduled-scan-queue.yml");
  assert.match(workflow, /^name: Deploy Reports to GitHub Pages$/m);
  assert.match(workflow, /paths:\n\s+- 'reports\/\*\*'/, "report changes must deploy");
  for (const sitePath of ["index.html", "methodology.html", "reports.html", "trends.html", "stats.json", "submit.js", "scan-context.js", "site-preferences.js", "social-preview.svg"]) {
    assert.match(workflow, new RegExp(`- '${sitePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}'`), `${sitePath} must deploy`);
  }
  assert.match(workflow, /- 'act-lab\/\*\*'/, "ACT laboratory data and page must deploy");
  assert.match(workflow, /- 'brand\/\*\*'/, "brand assets must deploy");
  const pathsBlock = /paths:\n([\s\S]*?)\n\s+workflow_dispatch:/.exec(workflow)?.[1] ?? "";
  assert.doesNotMatch(pathsBlock, /audit-state/, "per-minute audit state commits must not trigger a deployment");
  assert.match(scheduled, /workflow_run:\n\s+workflows: \["Deploy Reports to GitHub Pages"\]/);
  assert.doesNotMatch(scheduled, /pages build and deployment/, "the scheduler must not chain on the branch-based Pages build");
});


test("report-publishing workflows request the path-filtered Pages deployment", () => {
  const publishing = [
    ".github/workflows/scheduled-scan-queue.yml",
    ".github/workflows/scan-request.yml",
    ".github/workflows/scan-issue-queue.yml",
    ".github/workflows/act-lab-weekly.yml",
    ".github/workflows/performance-scan.yml",
    ".github/workflows/scan-github-pages.yml"
  ];
  for (const relative of publishing) {
    const workflow = readRepoFile(relative);
    assert.match(workflow, /actions:\s*write/, `${relative} needs actions: write to dispatch the deploy workflow`);
    assert.match(workflow, /(gh workflow run deploy-pages\.yml|workflow_id:\s*'deploy-pages\.yml')/, `${relative} must dispatch the deploy workflow`);
  }
  const selfScan = readRepoFile(".github/workflows/scan-github-pages.yml");
  assert.match(selfScan, /github\.event_name != 'workflow_run'/, "a deployment-triggered self-scan must not dispatch another deployment");
});

test("the custom Pages deploy stages a JSON-free artifact", () => {
  const workflow = readRepoFile(".github/workflows/deploy-pages.yml");
  assert.match(workflow, /mkdir -p \.pages-site/, "deploy must create a staging directory");
  assert.match(workflow, /rsync/, "deploy must stage with rsync");
  assert.match(workflow, /--exclude='reports\/\*\*\/\*\.json'/, "deploy must exclude report JSON");
  assert.match(workflow, /--exclude='reports\/\*\*\/\*\.json\.gz'/, "deploy must exclude gzipped evidence");
  assert.match(workflow, /path: '\.pages-site'/, "deploy must upload the staged directory");
  assert.doesNotMatch(workflow, /path: '\.'/, "deploy must not upload the whole repository");
});

test("the custom Pages deploy does not check out the report JSON it leaves out", () => {
  const workflow = readRepoFile(".github/workflows/deploy-pages.yml");
  const checkout = workflow.slice(workflow.indexOf("uses: actions/checkout"), workflow.indexOf("- name: Setup Pages"));
  // Cone mode ignores negated patterns, which would bring the JSON back.
  assert.match(checkout, /sparse-checkout-cone-mode: false/);
  assert.match(checkout, /sparse-checkout: \|\n\s+\/\*\n/, "everything else must still be checked out");
  const skipped = [...checkout.matchAll(/^\s+!\/(\S+)$/gm)].map((match) => match[1]);
  const unpublished = [...workflow.matchAll(/--exclude='(reports\/[^']+)'/g)].map((match) => match[1]);
  assert.deepEqual(skipped, unpublished, "only files the site leaves out may be missing from the checkout");
});
