import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const WORKFLOWS = [
  "../../.github/workflows/scan-request.yml",
  "../../.github/workflows/scan-issue-queue.yml",
  "../../.github/workflows/scheduled-scan-queue.yml"
];

/**
 * The normalized evidence artifacts are only useful if the scan workflows
 * persist them. They were generated but silently dropped until this guard.
 */
for (const relative of WORKFLOWS) {
  test(`${relative} persists observations.json and correlation.json`, () => {
    const workflow = readFileSync(new URL(relative, import.meta.url), "utf8");
    assert.match(workflow, /observations\.json/, "observations.json must be copied into the report directory");
    assert.match(workflow, /correlation\.json/, "correlation.json must be copied into the report directory");
    assert.match(workflow, /act-coverage\.json/, "act-coverage.json must be copied into the report directory");
  });
}

test("ACT laboratory summarises from report.json, not run-scan stdout", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/act-lab-weekly.yml", import.meta.url), "utf8");
  assert.match(workflow, /summarise\.mjs[\s\S]{0,400}report\.json/, "summarise must read report.json");
  assert.doesNotMatch(workflow, /summarise\.mjs[\s\S]{0,200}meta\.json/, "summarise must not read the stdout summary");
});

test("browser installs follow the scanner parser, not a duplicate regex", () => {
  for (const relative of [
    "../../.github/workflows/scan-request.yml",
    "../../.github/workflows/scheduled-scan-queue.yml"
  ]) {
    const workflow = readFileSync(new URL(relative, import.meta.url), "utf8");
    assert.match(workflow, /browsersToInstall/, `${relative} must use the shared browser helper`);
    assert.doesNotMatch(
      workflow,
      /const bodyMatch = body\.match/,
      `${relative} must not guess the browser with an inline regex`
    );
  }
});

test("lazy browser installs are time-bounded", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  assert.match(
    workflow,
    /PLAYWRIGHT_DOWNLOAD_CONNECTION_TIMEOUT=120000 timeout 20m npx playwright install/,
    "the per-issue install must be bounded like the top-level install"
  );
});

test("the scheduled queue runs one time-bounded job per due issue", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  assert.match(workflow, /issue_number:/, "manual dispatch must accept an issue number");
  assert.match(workflow, /selectDueIssues/, "due-issue selection must use the tested module");
  assert.match(workflow, /strategy:/, "due issues must run as a matrix");
  assert.match(workflow, /matrix:\s*\n\s*issue: \$\{\{ fromJson\(needs\.prepare\.outputs\.matrix\) \}\}/);
  assert.match(workflow, /max-parallel: 1/, "matrix jobs must not race their commits");
  assert.match(workflow, /fail-fast: false/, "one failed issue must not skip the rest");
  assert.match(workflow, /timeout-minutes: 150/, "each issue job needs its own ceiling");
  assert.match(
    workflow,
    /timeout --signal=TERM --kill-after=30s 130m node scanner\/run-scan\.mjs/,
    "the scan invocation needs a hard wrapper"
  );
});


test("browser installs cannot hang the queue indefinitely", () => {
  const fs = readFileSync;
  const workflows = [
    "../../.github/workflows/act-lab-weekly.yml",
    "../../.github/workflows/bdd-acceptance-tests.yml",
    "../../.github/workflows/performance-scan.yml",
    "../../.github/workflows/scan-github-pages.yml",
    "../../.github/workflows/scan-issue-queue.yml",
    "../../.github/workflows/scan-request.yml",
    "../../.github/workflows/scheduled-scan-queue.yml"
  ];
  for (const relative of workflows) {
    const workflow = fs(new URL(relative, import.meta.url), "utf8");
    const install = /Install Chromium[\s\S]{0,300}?timeout-minutes: (\d+)/.exec(workflow);
    assert.ok(install, `${relative} needs an install timeout`);
    const minutes = Number(install[1]);
    assert.ok(
      minutes >= 1 && minutes <= 30,
      `${relative} needs a bounded install timeout, got ${minutes}`
    );
    assert.match(workflow, /PLAYWRIGHT_DOWNLOAD_CONNECTION_TIMEOUT/, `${relative} needs a download timeout`);
  }
});
