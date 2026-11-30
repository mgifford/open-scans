import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  DEFAULT_SCAN_POLICY,
  HARD_SCAN_POLICY,
  applyScanUrlCap,
  resolveScanPolicy
} from "../../scanner/scan-policy.mjs";

test("scan policy defaults to 2 hours, a 15-minute buffer and 100 URLs", () => {
  assert.deepEqual(resolveScanPolicy({}), {
    maxUrls: 100,
    totalScanTimeoutMs: 2 * 60 * 60 * 1000,
    timeoutBufferMs: 15 * 60 * 1000
  });
  assert.equal(DEFAULT_SCAN_POLICY.maxUrls, 100);
  assert.equal(HARD_SCAN_POLICY.maxUrls, 500);
});

test("scan policy reads environment overrides", () => {
  assert.deepEqual(
    resolveScanPolicy({
      TOTAL_SCAN_TIMEOUT_MS: "3600000",
      TOTAL_SCAN_TIMEOUT_BUFFER_MS: "600000",
      MAX_URLS_PER_SCAN: "50"
    }),
    { maxUrls: 50, totalScanTimeoutMs: 3600000, timeoutBufferMs: 600000 }
  );
});

test("scan policy clamps out-of-range and invalid values", () => {
  assert.equal(resolveScanPolicy({ MAX_URLS_PER_SCAN: "9999" }).maxUrls, 500);
  assert.equal(resolveScanPolicy({ MAX_URLS_PER_SCAN: "0" }).maxUrls, 1);
  assert.equal(resolveScanPolicy({ MAX_URLS_PER_SCAN: "nope" }).maxUrls, 100);
  assert.equal(resolveScanPolicy({ TOTAL_SCAN_TIMEOUT_MS: "1" }).totalScanTimeoutMs, 60000);
  assert.equal(resolveScanPolicy({ TOTAL_SCAN_TIMEOUT_MS: "999999999" }).totalScanTimeoutMs, HARD_SCAN_POLICY.totalScanTimeoutMs);
});

test("timeout buffer can never consume the whole scan budget", () => {
  const policy = resolveScanPolicy({
    TOTAL_SCAN_TIMEOUT_MS: "120000",
    TOTAL_SCAN_TIMEOUT_BUFFER_MS: "999999"
  });
  assert.equal(policy.timeoutBufferMs, 60000);
  assert.ok(policy.timeoutBufferMs < policy.totalScanTimeoutMs);
});

test("the URL cap keeps the accepted count visible and records the shortfall", () => {
  const urls = Array.from({ length: 150 }, (_, index) => `https://example.com/${index}`);
  const capped = applyScanUrlCap(urls, 100);
  assert.equal(capped.targets.length, 100);
  assert.equal(capped.targets[0], "https://example.com/0");
  assert.equal(capped.skippedDueToPageCap, 50);

  const under = applyScanUrlCap(urls.slice(0, 50), 100);
  assert.equal(under.targets.length, 50);
  assert.equal(under.skippedDueToPageCap, 0);
  assert.deepEqual(applyScanUrlCap(null, 100), { targets: [], skippedDueToPageCap: 0 });
});

test("run-scan applies the URL cap and the timeout buffer", () => {
  const source = readFileSync(new URL("../../scanner/run-scan.mjs", import.meta.url), "utf8");
  assert.match(source, /applyScanUrlCap\(acceptedTargets, SCAN_POLICY\.maxUrls\)/);
  assert.match(source, /SCAN_POLICY\.timeoutBufferMs/);
  assert.match(source, /skippedDueToPageCap/);
});
