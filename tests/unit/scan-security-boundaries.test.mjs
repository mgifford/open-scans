import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { fetchWithValidatedRedirects } from "../../scanner/safe-fetch.mjs";
import { installTargetNavigationGuard } from "../../scanner/browser-target-guard.mjs";
import {
  reasonForBlockedAddress,
  validateTarget,
  validateTargetWithDns,
  validateTargetsWithDns
} from "../../scanner/validate-targets.mjs";

const publicLookup = async () => [{ address: "93.184.216.34", family: 4 }];

function jobBlocks(text) {
  const blocks = {};
  let current = null;
  let inJobs = false;
  for (const line of text.split("\n")) {
    if (line === "jobs:") {
      inJobs = true;
      continue;
    }
    if (!inJobs) continue;
    const match = /^  ([A-Za-z0-9_-]+):\s*$/.exec(line);
    if (match) {
      current = match[1];
      blocks[current] = [];
    } else if (current) {
      blocks[current].push(line);
    }
  }
  return Object.fromEntries(Object.entries(blocks).map(([name, lines]) => [name, lines.join("\n")]));
}

test("literal private-address, mapped, trailing-dot and internal-name bypasses are rejected", () => {
  for (const url of [
    "http://[::ffff:127.0.0.1]/",
    "http://[::ffff:7f00:1]/",
    "http://localhost./",
    "https://admin.internal/",
    "https://100.64.0.1/",
    "https://127.1/",
    "https://service.home.arpa/"
  ]) {
    const result = validateTarget(url);
    assert.equal(result.accepted, false, url);
  }
  assert.equal(reasonForBlockedAddress("::ffff:192.168.1.5"), "private/internal IPv6 target is blocked");
  assert.equal(reasonForBlockedAddress("2606:4700:4700::1111"), null);
});

test("DNS validation rejects private, mixed and unresolved answers but accepts public addresses", async () => {
  const privateAnswer = await validateTargetWithDns("https://rebind.example/", {
    lookup: async () => [{ address: "10.0.0.7", family: 4 }]
  });
  assert.equal(privateAnswer.accepted, false);
  assert.match(privateAnswer.reason, /resolves to a blocked address/);

  const mixedAnswer = await validateTargetWithDns("https://mixed.example/", {
    lookup: async () => [
      { address: "93.184.216.34", family: 4 },
      { address: "fd00::1", family: 6 }
    ]
  });
  assert.equal(mixedAnswer.accepted, false);

  const unresolved = await validateTargetWithDns("https://unknown.example/", {
    lookup: async () => { throw new Error("ENOTFOUND"); }
  });
  assert.equal(unresolved.accepted, false);
  assert.match(unresolved.reason, /could not be resolved/);

  const publicAnswer = await validateTargetWithDns("https://public.example/", { lookup: publicLookup });
  assert.equal(publicAnswer.accepted, true);

  const many = await validateTargetsWithDns(
    ["https://public.example/", "https://rebind.example/"],
    { lookup: async (host) => [{ address: host === "rebind.example" ? "192.168.1.2" : "93.184.216.34", family: 4 }] }
  );
  assert.deepEqual(many.accepted.map((entry) => entry.normalizedUrl), ["https://public.example/"]);
  assert.deepEqual(many.rejected.map((entry) => entry.submittedUrl), ["https://rebind.example/"]);
});

test("manual redirect fetching checks each redirect hop before the next request", async () => {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url, init });
    return new Response(null, { status: 302, headers: { location: "http://127.0.0.1/admin" } });
  };
  await assert.rejects(
    fetchWithValidatedRedirects("https://public.example/start", {}, { fetchImpl, lookup: publicLookup }),
    (error) => error.code === "BLOCKED_TARGET" && /127\.0\.0\.1/.test(error.message)
  );
  assert.equal(calls.length, 1, "the blocked redirect target must never be requested");
  assert.equal(calls[0].init.redirect, "manual");
});

test("manual redirect fetching follows validated public redirects", async () => {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    if (calls.length === 1) {
      return new Response(null, { status: 302, headers: { location: "https://final.example/page" } });
    }
    return new Response("ok", { status: 200 });
  };
  const response = await fetchWithValidatedRedirects(
    "https://public.example/start",
    {},
    { fetchImpl, lookup: publicLookup }
  );
  assert.equal(response.status, 200);
  assert.deepEqual(calls, ["https://public.example/start", "https://final.example/page"]);
});

test("playwright navigation guard aborts a browser redirect to a private address", async () => {
  let handler;
  const page = {
    route: async (pattern, fn) => {
      assert.equal(pattern, "**/*");
      handler = fn;
    }
  };
  await installTargetNavigationGuard(page, {
    lookup: async () => [{ address: "10.0.0.8", family: 4 }]
  });
  let aborted = null;
  let continued = false;
  await handler({
    request: () => ({ isNavigationRequest: () => true, url: () => "https://private.example/secret" }),
    abort: async (reason) => { aborted = reason; },
    continue: async () => { continued = true; }
  });
  assert.equal(aborted, "blockedbyclient");
  assert.equal(continued, false);
});

test("scan-request separates the read-only scan job from the write-capable publisher", () => {
  const text = readFileSync(new URL("../../.github/workflows/scan-request.yml", import.meta.url), "utf8");
  assert.match(text, /^permissions: \{\}$/m);
  const blocks = jobBlocks(text);
  assert.deepEqual(Object.keys(blocks), ["scan", "publish"]);
  assert.match(blocks.scan, /contents: read/);
  assert.match(blocks.scan, /models: read/);
  assert.doesNotMatch(blocks.scan, /^\s+\w+: write$/m);
  assert.match(blocks.scan, /persist-credentials: false/);
  assert.match(blocks.scan, /name: Upload scan output/);
  assert.match(blocks.scan, /actions\/upload-artifact@[0-9a-f]{40} # v7\./);
  assert.doesNotMatch(blocks.scan, /git push|issues\.createComment|gh workflow run|Commit and push report artifacts/);

  assert.match(blocks.publish, /needs: scan/);
  assert.match(blocks.publish, /contents: write/);
  assert.match(blocks.publish, /issues: write/);
  assert.match(blocks.publish, /actions: write/);
  assert.match(blocks.publish, /name: Download scan output/);
  assert.match(blocks.publish, /actions\/download-artifact@[0-9a-f]{40} # v8\./);
  assert.match(blocks.publish, /git push origin HEAD:main/);
});

test("performance-scan separates the read-only scan job from the write-capable publisher", () => {
  const text = readFileSync(new URL("../../.github/workflows/performance-scan.yml", import.meta.url), "utf8");
  assert.match(text, /^permissions: \{\}$/m);
  const blocks = jobBlocks(text);
  assert.deepEqual(Object.keys(blocks), ["scan", "publish"]);
  assert.match(blocks.scan, /contents: read/);
  assert.match(blocks.scan, /actions: read/);
  assert.doesNotMatch(blocks.scan, /^\s+\w+: write$/m);
  assert.match(blocks.scan, /persist-credentials: false/);
  assert.match(blocks.scan, /outputs:/);
  assert.match(blocks.scan, /exit_code: \$\{\{ steps\.run\.outputs\.exit_code \}\}/);
  assert.match(blocks.scan, /name: Upload performance result files/);
  assert.doesNotMatch(blocks.scan, /git push|issues\.createComment|gh workflow run|Commit performance evidence/);

  assert.match(blocks.publish, /needs: scan/);
  assert.match(blocks.publish, /needs\.scan\.result != 'skipped'/);
  assert.match(blocks.publish, /contents: write/);
  assert.match(blocks.publish, /issues: write/);
  assert.match(blocks.publish, /actions: write/);
  assert.match(blocks.publish, /name: Download performance result files/);
  assert.match(blocks.publish, /actions\/download-artifact@[0-9a-f]{40} # v8\./);
});

test("QualWeb and Lighthouse browser launches no longer disable the Chromium sandbox", () => {
  const scan = readFileSync(new URL("../../scanner/run-scan.mjs", import.meta.url), "utf8");
  const lighthouse = readFileSync(new URL("../../scanner/performance-lighthouse.mjs", import.meta.url), "utf8");
  const workflows = [".github/workflows/scan-request.yml", ".github/workflows/performance-scan.yml"]
    .map((relative) => readFileSync(new URL(`../../${relative}`, import.meta.url), "utf8"))
    .join("\n");
  assert.doesNotMatch(scan, /--no-sandbox|--disable-setuid-sandbox/);
  assert.doesNotMatch(lighthouse, /--no-sandbox/);
  assert.doesNotMatch(workflows, /--no-sandbox|--disable-setuid-sandbox/);
});
