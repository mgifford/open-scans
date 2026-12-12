import test from "node:test";
import assert from "node:assert/strict";

import { runCommand } from "../../scanner/run-scan.mjs";

test("a child that ignores SIGTERM is killed after the grace period", async () => {
  const started = Date.now();
  const result = await runCommand(
    process.execPath,
    ["-e", "process.on('SIGTERM', () => {}); setInterval(() => {}, 1000);"],
    200,
    { killGraceMs: 100 }
  );
  assert.equal(result.timedOut, true);
  assert.ok(Date.now() - started < 5000, "the command must not hang");
});

test("a normal command returns stdout without timing out", async () => {
  const result = await runCommand(process.execPath, ["-e", "process.stdout.write('ok')"], 5000);
  assert.equal(result.timedOut, false);
  assert.equal(result.stdout, "ok");
  assert.equal(result.code, 0);
});
