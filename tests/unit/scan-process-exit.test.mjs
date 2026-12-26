import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { retryOnNavigationError, runCommand } from "../../scanner/run-scan.mjs";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));

function run(args, env = {}) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(process.execPath, args, {
      cwd: repoRoot,
      env: { ...process.env, ...env },
      timeout: 60_000
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => (stdout += chunk));
    child.stderr.on("data", (chunk) => (stderr += chunk));
    child.on("close", (code, signal) =>
      resolve({ code, signal, stdout, stderr, ms: Date.now() - started })
    );
  });
}

// #546: a page that never finishes must not keep the scan process alive.
test("the scan exits after its report when a page never finishes and leaves a child process", async () => {
  const dir = mkdtempSync(join(tmpdir(), "scan-exit-"));
  try {
    const eventPath = join(dir, "event.json");
    writeFileSync(eventPath, JSON.stringify({
      action: "opened",
      issue: {
        number: 999,
        title: "SCAN: Page that never finishes",
        body: "https://example.com/",
        html_url: "https://github.com/test/repo/issues/999",
        user: { login: "testuser" },
        created_at: "2026-02-25T00:00:00Z"
      }
    }));
    // Stands in for a page scan that hangs and leaves a browser behind. No network is used:
    // the crawler gets one page, and every later request for it never finishes.
    const preload = join(dir, "hang.mjs");
    writeFileSync(preload, `
      import { spawn } from "node:child_process";
      let crawled = false;
      globalThis.fetch = async (url) => {
        if (new URL(url).pathname !== "/") return new Response("", { status: 404 });
        if (!crawled) {
          crawled = true;
          return new Response("<title>Page</title>", { headers: { "content-type": "text/html" } });
        }
        const child = spawn(process.execPath, ["-e", "setTimeout(() => {}, 90000)"], { stdio: "ignore" });
        process.on("exit", () => child.kill());
        return new Promise(() => {});
      };
    `);

    const result = await run(
      ["--import", preload, "scanner/run-scan.mjs", eventPath, join(dir, "output")],
      { PER_URL_TIMEOUT_MS: "300" }
    );

    assert.equal(result.signal, null, "the process must exit by itself");
    assert.equal(result.code, 0, result.stderr);
    assert.doesNotThrow(() => JSON.parse(result.stdout), `stdout must be complete JSON\n${result.stderr}`);
    assert.match(result.stderr, /URL scan exceeded 0\.3s timeout/);
    assert.match(result.stderr, /Scan finished; exiting with background work still open: .*ProcessWrap/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("exitAfterGrace does not delay a process with nothing open", async () => {
  const result = await run([
    "--input-type=module",
    "-e",
    'import { exitAfterGrace } from "./scanner/with-timeout.mjs"; process.exitCode = 3; exitAfterGrace(20000);'
  ]);
  assert.equal(result.code, 3);
  assert.equal(result.stderr, "");
  assert.ok(result.ms < 15_000, `took ${result.ms}ms`);
});

test("retryOnNavigationError stops retrying once the scan was abandoned", async () => {
  const controller = new AbortController();
  let calls = 0;
  await assert.rejects(
    retryOnNavigationError(async () => {
      calls += 1;
      controller.abort();
      throw new Error("Protocol error: Target closed");
    }, 2, 1, controller.signal),
    /Target closed/
  );
  assert.equal(calls, 1);
});

test("runCommand stops its child process when the scan is abandoned", async () => {
  const controller = new AbortController();
  const started = Date.now();
  const pending = runCommand(process.execPath, ["-e", "setTimeout(() => {}, 30000)"], 30_000, {
    signal: controller.signal
  });
  controller.abort();
  const result = await pending;
  assert.equal(result.timedOut, true);
  assert.ok(Date.now() - started < 15_000);
});
