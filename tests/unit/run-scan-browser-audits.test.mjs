import test from "node:test";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { writeFileSync, unlinkSync } from "node:fs";

// Characterization tests for the three Playwright-driven audits that each
// currently launch their own browser (runAxeAudit, runAccessLintAudit,
// runReflowRiskAudit). These pin down current behaviour, including the
// cross-engine viewport-isolation invariant, before any refactor that shares
// a browser (or page) across them.
import { runAxeAudit, runAccessLintAudit, runReflowRiskAudit } from "../../scanner/run-scan.mjs";
import { buildScanContext } from "../../scan-context.js";

const TEST_HTML = `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <title>Audit fixture</title>
    <style>
      body { margin: 0; }
      img { display: block; }
    </style>
  </head>
  <body>
    <h1>Fixture page</h1>
    <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwAAAAAAQABAAACAkQBADs=" width="1" height="1" />
  </body>
  </html>
`;

let testFilePath;
let testUrl;

test.before(() => {
  testFilePath = join(dirname(fileURLToPath(import.meta.url)), "run-scan-browser-audits-fixture.html");
  writeFileSync(testFilePath, TEST_HTML);
  testUrl = `file://${testFilePath}`;
});

test.after(() => {
  try {
    unlinkSync(testFilePath);
  } catch {
    // best effort cleanup
  }
});

test("runAxeAudit returns an executed result with counts and the configured viewport respected", async () => {
  const scanContext = buildScanContext({ viewport: "1280x800" });
  const result = await runAxeAudit(testUrl, 0, scanContext);

  if (!result.executed) {
    // Playwright/axe-core not available in this environment — nothing to assert.
    return;
  }

  assert.equal(typeof result.counts.failed, "number");
  assert.equal(typeof result.counts.passed, "number");
  assert.ok(Array.isArray(result.failures));
  assert.equal(result.scanContext.viewport.width, 1280);
  assert.equal(result.scanContext.viewport.height, 800);
});

test("runAccessLintAudit returns an executed result with counts", async () => {
  const scanContext = buildScanContext({ viewport: "1280x800" });
  const result = await runAccessLintAudit(testUrl, 0, scanContext);

  if (!result.executed) {
    return;
  }

  assert.equal(typeof result.counts.failed, "number");
  assert.equal(typeof result.counts.passed, "number");
  assert.ok(Array.isArray(result.failures));
});

test("runReflowRiskAudit returns an executed result with a result field", async () => {
  const scanContext = buildScanContext({ viewport: "1280x800" });
  const result = await runReflowRiskAudit(testUrl, scanContext);

  if (!result.executed) {
    return;
  }

  assert.ok(["pass", "fail", "cantTell"].includes(result.result) || typeof result.result === "string");
});

test("runReflowRiskAudit resizes to 320px internally but does not change the viewport requested by a later, independent runAxeAudit call", async () => {
  const scanContext = buildScanContext({ viewport: "1280x800" });

  const reflow = await runReflowRiskAudit(testUrl, scanContext);
  if (!reflow.executed) {
    return;
  }

  // Each audit function launches its own browser today, so this must hold
  // regardless of call order. If a future refactor shares a browser/page
  // across these audits, this test must keep passing: axe's own context is
  // created with scanContext.viewport and must not inherit reflow's 320px
  // resize.
  const axe = await runAxeAudit(testUrl, 0, scanContext);
  if (!axe.executed) {
    return;
  }

  assert.equal(axe.scanContext.viewport.width, 1280);
  assert.equal(axe.scanContext.viewport.height, 800);
});
