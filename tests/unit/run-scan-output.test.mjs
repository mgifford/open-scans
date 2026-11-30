import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { writeFileSync, mkdirSync, rmSync, existsSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));

/**
 * Test suite to verify that run-scan.mjs outputs JSON to stdout
 * and progress messages to stderr, preventing JSON parsing errors.
 */

test("run-scan.mjs outputs valid JSON to stdout", () => {
  const testDir = "/tmp/run-scan-output-test";
  const eventPath = join(testDir, "event.json");
  const outputDir = join(testDir, "output");

  try {
    // Create test directory
    mkdirSync(testDir, { recursive: true });

    // Create a minimal valid issue event payload
    const eventPayload = {
      action: "opened",
      issue: {
        number: 999,
        title: "SCAN: Test Output Format",
        body: "https://example.com/",
        html_url: "https://github.com/test/repo/issues/999",
        user: {
          login: "testuser"
        },
        created_at: "2026-02-25T00:00:00Z"
      }
    };

    writeFileSync(eventPath, JSON.stringify(eventPayload, null, 2));

    // Run the scanner
    const result = spawnSync(
      process.execPath,
      ["scanner/run-scan.mjs", eventPath, outputDir],
      {
        cwd: repoRoot,
        encoding: "utf8",
        maxBuffer: 10 * 1024 * 1024
      }
    );

    // Check that the command succeeded
    assert.equal(result.status, 0, `Scanner failed with status ${result.status}\nStderr: ${result.stderr}`);

    // Verify stdout contains valid JSON
    assert.ok(result.stdout.trim().length > 0, "stdout should not be empty");
    
    let parsedOutput;
    assert.doesNotThrow(() => {
      parsedOutput = JSON.parse(result.stdout);
    }, "stdout should contain valid JSON");

    // Verify the JSON structure
    assert.ok(parsedOutput, "Parsed output should exist");
    assert.equal(typeof parsedOutput.skipped, "boolean", "Output should have 'skipped' field");
    
    if (!parsedOutput.skipped) {
      assert.equal(typeof parsedOutput.issueNumber, "number", "Output should have 'issueNumber' field");
      assert.equal(typeof parsedOutput.scanTitle, "string", "Output should have 'scanTitle' field");
      assert.equal(typeof parsedOutput.acceptedCount, "number", "Output should have 'acceptedCount' field");
      assert.equal(parsedOutput.scanContext.browser, "chromium", "Output should include normalized scan context");
      assert.equal(typeof parsedOutput.patternInventory?.uniquePatterns, "number", "Output should include a pattern inventory summary");
      assert.ok(existsSync(join(outputDir, "patterns.csv")), "patterns.csv should be generated");
      assert.match(readFileSync(join(outputDir, "patterns.csv"), "utf8"), /"category"/);
      assert.match(readFileSync(join(outputDir, "report.md"), "utf8"), /Pattern and Container Inventory/);
      assert.match(readFileSync(join(outputDir, "report.html"), "utf8"), /Pattern and container inventory/);
      assert.equal(existsSync(join(outputDir, "accessibility-context.json")), false, "compact profile should omit the full context JSON");
      assert.equal(existsSync(join(outputDir, "accessibility-context.csv")), false, "compact profile should omit the full context CSV");
      assert.ok(existsSync(join(outputDir, "observations.json")), "observations.json should be generated");
      assert.ok(existsSync(join(outputDir, "dom-snapshots.json.gz")), "compact profile should keep compressed DOM snapshots");
      const report = JSON.parse(readFileSync(join(outputDir, "report.json"), "utf8"));
      assert.equal(report.reportProfile, "compact");
      assert.equal(report.accessibilityContext, undefined);
      assert.equal(report.patternInventory, undefined);
      assert.equal(report.changeTracking, undefined);
      assert.equal(report.domSnapshots?.artifact, "dom-snapshots.json.gz");
      assert.ok(report.results.every((result) => result.axe?.renderedHtml === undefined));
      const domSnapshots = JSON.parse(gunzipSync(readFileSync(join(outputDir, "dom-snapshots.json.gz"))).toString("utf8"));
      assert.equal(typeof domSnapshots, "object");
    }

    // Verify progress messages are in stderr, not stdout
    assert.ok(result.stderr.length > 0, "stderr should contain progress messages");
    
    // Check that stderr contains expected progress patterns
    const stderrContent = result.stderr.toLowerCase();
    const hasProgressIndicators = 
      stderrContent.includes("scanned") || 
      stderrContent.includes("scanning") ||
      stderrContent.includes("total scan time");
    
    assert.ok(hasProgressIndicators, "stderr should contain progress indicators");

    // Verify stdout does NOT contain progress messages
    const stdoutLower = result.stdout.toLowerCase();
    const hasNoProgressInStdout = 
      !stdoutLower.includes("scanned https://") &&
      !stdoutLower.includes("[1/") &&
      !stdoutLower.includes("total scan time:");
    
    assert.ok(hasNoProgressInStdout, "stdout should not contain progress messages");

  } finally {
    // Clean up test directory
    rmSync(testDir, { recursive: true, force: true });
  }
});

test("run-scan.mjs skipped scan outputs valid JSON to stdout", () => {
  const testDir = "/tmp/run-scan-output-test-skipped";
  const eventPath = join(testDir, "event.json");
  const outputDir = join(testDir, "output");

  try {
    // Create test directory
    mkdirSync(testDir, { recursive: true });

    // Create an issue event that should be skipped (no "SCAN:" prefix)
    const eventPayload = {
      action: "opened",
      issue: {
        number: 1000,
        title: "Regular Issue Without SCAN Prefix",
        body: "https://example.com/",
        html_url: "https://github.com/test/repo/issues/1000",
        user: {
          login: "testuser"
        },
        created_at: "2026-02-25T00:00:00Z"
      }
    };

    writeFileSync(eventPath, JSON.stringify(eventPayload, null, 2));

    // Run the scanner
    const result = spawnSync(
      process.execPath,
      ["scanner/run-scan.mjs", eventPath, outputDir],
      {
        cwd: repoRoot,
        encoding: "utf8",
        maxBuffer: 10 * 1024 * 1024
      }
    );

    // Check that the command succeeded (exit 0 for skipped scans with valid title check)
    assert.equal(result.status, 0, `Scanner failed with status ${result.status}\nStderr: ${result.stderr}\nStdout: ${result.stdout}`);

    // Verify stdout contains valid JSON
    let parsedOutput;
    assert.doesNotThrow(() => {
      parsedOutput = JSON.parse(result.stdout);
    }, "stdout should contain valid JSON even for skipped scans");

    // Verify the skipped response structure
    assert.equal(parsedOutput.skipped, true, "Output should indicate scan was skipped");
    assert.equal(typeof parsedOutput.reason, "string", "Output should have 'reason' field");
    assert.ok(parsedOutput.reason.includes("SCAN:"), "Reason should mention SCAN: prefix requirement");

  } finally {
    // Clean up test directory
    rmSync(testDir, { recursive: true, force: true });
  }
});
