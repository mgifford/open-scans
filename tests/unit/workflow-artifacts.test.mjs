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
    assert.match(workflow, /earl\.jsonld/, "optional earl.jsonld must be copied when generated");
    assert.match(workflow, /earl-coverage\.json/, "optional earl-coverage.json must be copied when generated");
    assert.match(workflow, /earl-evidence\.json/, "optional earl-evidence.json must be copied when generated");
    assert.match(workflow, /technology-observations\.json/, "optional technology-observations.json must be copied when generated");
    assert.match(workflow, /screen-reader-transcript\.txt/, "optional screen-reader-transcript.txt must be copied when generated");
  });
}

test("GitHub Pages scans persist optional EARL artifacts only when present", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scan-github-pages.yml", import.meta.url), "utf8");
  assert.match(workflow, /earl\.jsonld/);
  assert.match(workflow, /earl-coverage\.json/);
  assert.match(workflow, /earl-evidence\.json/);
  assert.match(workflow, /existsSync\(`\.scan-output\/\$\{earlFile\}`\)/);
});

test("GitHub Pages scans persist optional technology observations only when present", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scan-github-pages.yml", import.meta.url), "utf8");
  assert.match(workflow, /technology-observations\.json/);
  assert.match(workflow, /existsSync\('\.scan-output\/technology-observations\.json'\)/);
});

test("ACT laboratory summarises from report.json, not run-scan stdout", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/act-lab-weekly.yml", import.meta.url), "utf8");
  assert.match(workflow, /summarise\.mjs[\s\S]{0,400}report\.json/, "summarise must read report.json");
  assert.doesNotMatch(workflow, /summarise\.mjs[\s\S]{0,200}meta\.json/, "summarise must not read the stdout summary");
});

test("browser installs follow the scanner parser, not a duplicate regex", () => {
  const request = readFileSync(new URL("../../.github/workflows/scan-request.yml", import.meta.url), "utf8");
  assert.match(request, /browsersToInstall/, "scan-request must use the shared browser helper");
  assert.doesNotMatch(request, /const bodyMatch = body\.match/, "no inline browser guessing");

  // The scheduled worker does not re-parse the issue for a browser: it installs
  // the browser frozen into the audit manifest by the dispatcher.
  const scheduled = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  assert.match(scheduled, /RESOLVED_BROWSER: \$\{\{ matrix\.audit\.resolvedBrowser \}\}/);
  assert.match(scheduled, /npx playwright install --with-deps "\$RESOLVED_BROWSER"/);
});

test("lazy browser installs are time-bounded", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  assert.match(
    workflow,
    /PLAYWRIGHT_DOWNLOAD_CONNECTION_TIMEOUT=120000 timeout 20m npx playwright install/,
    "the per-issue install must be bounded like the top-level install"
  );
});

test("the scheduler dispatches bounded, recoverable worker jobs hourly", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  assert.match(workflow, /cron: "15 \* \* \* \*"/, "the dispatcher must run hourly");
  assert.match(workflow, /cron: "45 \* \* \* \*"/, "a second hourly attempt survives a skipped slot");
  assert.match(workflow, /issue_number:/, "manual dispatch must accept an issue number");
  assert.match(workflow, /node scanner\/plan-audits\.mjs/, "due-issue selection must use the tested planner");
  assert.match(workflow, /group: open-scans-dispatcher/, "dispatchers must serialise against each other");
  assert.doesNotMatch(workflow, /^concurrency:/m, "a workflow-level group would let a long scan block dispatch");
  assert.match(workflow, /strategy:/, "due audits must run as a matrix");
  assert.match(workflow, /matrix:\s*\n\s*audit: \$\{\{ fromJson\(needs\.prepare\.outputs\.matrix\) \}\}/);
  assert.match(workflow, /group: open-scans-audit-\$\{\{ matrix\.audit\.auditId \}\}/, "one worker per audit");
  assert.match(
    workflow,
    /max-parallel: \$\{\{ fromJSON\(needs\.prepare\.outputs\.max_workers\) \}\}/,
    "max-parallel must be converted to a number; a string needs output fails job creation"
  );
  assert.doesNotMatch(
    workflow,
    /max-parallel: \$\{\{ needs\.prepare\.outputs\.max_workers/,
    "a string-typed max-parallel silently prevents the scan job from starting"
  );
  assert.match(workflow, /fail-fast: false/, "one failed audit must not skip the rest");
  assert.match(workflow, /timeout-minutes: 150/, "each audit job needs its own ceiling");
  assert.match(
    workflow,
    /timeout --signal=TERM --kill-after=45s 95m/,
    "the scan invocation needs a hard wrapper below the job ceiling"
  );
  assert.match(workflow, /--resume/, "an interrupted scan must resume from checkpoints");
  assert.match(
    workflow,
    /node scanner\/publish-checkpoint\.mjs[\s\S]{0,300}--interval|node scanner\/publish-checkpoint\.mjs[\s\S]{0,300}--branch/,
    "the worker must publish acknowledged checkpoints during the scan"
  );
  assert.match(workflow, /trap stop_checkpointer EXIT/, "the publisher must be stopped before the final commit");
  assert.match(workflow, /actions\/upload-artifact@[0-9a-f]{40} # v\d+/, "evidence must be uploaded even when the scan fails");
  assert.match(workflow, /renderAuditStatusComment/, "the issue comment body comes from the tested renderer");
  assert.match(workflow, /updateComment/, "an existing audit comment must be updated in place");
  assert.match(workflow, /listComments/, "the marker search must paginate existing comments");
  assert.match(workflow, /scanner\/audit-worker\.mjs prepare/);
  assert.match(workflow, /scanner\/audit-worker\.mjs finalize/);
});


test("the worker lease outlives the worker job ceiling", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  const config = JSON.parse(readFileSync(new URL("../../scheduler.config.json", import.meta.url), "utf8"));
  const jobTimeout = /timeout-minutes: (\d+)/.exec(workflow);
  assert.ok(jobTimeout, "the scan job needs a timeout");
  assert.ok(
    config.scheduler.leaseTtlMinutes > Number(jobTimeout[1]),
    "a lease shorter than the job ceiling lets a slow worker lose its reservation"
  );
});

test("timed issue edits reach the dispatcher and Node 26 is the CI runtime", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  assert.match(workflow, /issues:\n\s+types: \[opened, edited, reopened\]/, "editing a timed issue must dispatch");
  assert.match(workflow, /chore\(scheduler\): plan audits for run .*\[skip ci\]/);
  assert.match(workflow, /workflow_run:\n\s+workflows: \["Deploy Reports to GitHub Pages"\]/, "a published report must chain the next dispatch through the path-filtered Pages workflow");
  assert.doesNotMatch(workflow, /workflows: \["pages build and deployment"\]/, "the branch-based Pages build runs on every checkpoint push and must not be the trigger");
  assert.match(workflow, /github\.event\.workflow_run\.conclusion == 'success'/);
  assert.match(workflow, /node-version: 26/);
  assert.doesNotMatch(workflow, /node-version: (20|24)/);

  const root = new URL("../../", import.meta.url);
  assert.equal(readFileSync(new URL(".nvmrc", root), "utf8").trim(), "26");
  const pkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
  assert.equal(pkg.engines.node, ">=26");
});

test("the scheduled issue template documents every supported cadence", () => {
  const template = readFileSync(new URL("../../.github/ISSUE_TEMPLATE/scheduled-scan.yml", import.meta.url), "utf8");
  assert.match(template, /title: "WEEKLY: "/);
  assert.match(template, /`MONTHLY:`/);
  assert.match(template, /`QUARTERLY:`/);
  assert.match(template, /`MONDAY:` … `SUNDAY:`/);
  assert.match(template, /America\/Toronto/);
  assert.match(template, /mgifford\.github\.io\/open-scans\/reports\.html/);
});

test("the audit comment step does not shadow its comment file path", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scheduled-scan-queue.yml", import.meta.url), "utf8");
  assert.doesNotMatch(workflow, /const path = '\.tmp\/audit-comment\.md'/);
  assert.match(workflow, /const commentPath = '\.tmp\/audit-comment\.md'/);
  assert.match(workflow, /selectAuditStatusComments\(comments, process\.env\.AUDIT_ID\)/);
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

test("trend analysis looks for opted-in issues before it checks out the repository", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/scan-trend-analysis.yml", import.meta.url), "utf8");
  const select = workflow.indexOf("- name: Determine issues to analyse");
  assert.ok(select > 0);
  for (const step of ["Checkout repository", "Setup Node", "Install dependencies"]) {
    const start = workflow.indexOf(`- name: ${step}`);
    assert.ok(start > select, `${step} must follow issue selection`);
    assert.match(
      workflow.slice(start).split("\n")[1],
      /if: steps\.select-issues\.outputs\.issue_numbers != '\[\]'/,
      `${step} must be skipped when no issue opted in`
    );
  }
});

test("jobs that do not read published reports leave them out of the checkout", () => {
  for (const file of ["bdd-acceptance-tests.yml", "scheduled-scan-queue.yml", "screen-reader-pilot.yml", "unit-tests.yml"]) {
    const workflow = readFileSync(new URL(`../../.github/workflows/${file}`, import.meta.url), "utf8");
    const firstCheckout = workflow.slice(workflow.indexOf("uses: actions/checkout"), workflow.indexOf("- name: Setup Node"));
    assert.match(firstCheckout, /\/\*\n\s+!\/reports\/\n/, `${file} must exclude reports/`);
    // Cone mode ignores negated patterns, which would bring reports/ back.
    assert.match(firstCheckout, /sparse-checkout-cone-mode: false/);
  }
});
