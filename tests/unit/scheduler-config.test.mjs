import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

import {
  DEFAULT_SCHEDULER_CONFIG,
  SchedulerConfigError,
  cloneSchedulerConfig,
  formatSchedulerConfigSummary,
  loadSchedulerConfig,
  schedulerBudgetErrors,
  validateSchedulerConfig
} from "../../scanner/scheduler-config.mjs";

function withDirectory(fn) {
  const directory = mkdtempSync(join(tmpdir(), "open-scans-config-"));
  try {
    return fn(directory);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

test("the built-in defaults are valid", () => {
  assert.deepEqual(validateSchedulerConfig(cloneSchedulerConfig()), { ok: true, errors: [] });
});

test("loadSchedulerConfig falls back to defaults when no file exists", () => {
  withDirectory((directory) => {
    const loaded = loadSchedulerConfig({ env: {}, cwd: directory });
    assert.equal(loaded.sourcePath, null);
    assert.equal(loaded.config.scheduler.completionWindowHours, 24);
    assert.deepEqual(loaded.warnings, []);
  });
});

test("loadSchedulerConfig merges a partial file over the defaults", () => {
  withDirectory((directory) => {
    writeFileSync(
      join(directory, "scheduler.config.json"),
      JSON.stringify({ scheduler: { completionWindowHours: 12 } }),
      "utf8"
    );
    const loaded = loadSchedulerConfig({ env: {}, cwd: directory });
    assert.equal(loaded.config.scheduler.completionWindowHours, 12);
    assert.equal(loaded.config.scheduler.dispatchIntervalMinutes, 60);
    assert.equal(loaded.config.batch.defaultUrlCount, 10);
    assert.match(loaded.sourcePath, /scheduler\.config\.json$/);
  });
});

test("the scheduling time zone must be a valid IANA zone", () => {
  const config = cloneSchedulerConfig();
  assert.equal(config.scheduler.timeZone, "America/Toronto");
  config.scheduler.timeZone = "Eastern Standard Time";
  const result = validateSchedulerConfig(config);
  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /scheduler\.timeZone must be a valid IANA time zone/);
});

test("unknown settings are rejected with the full path", () => {
  const config = cloneSchedulerConfig();
  config.scheduler.dispatchIntevalMinutes = 30;
  const result = validateSchedulerConfig(config);
  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /scheduler\.dispatchIntevalMinutes/);
});

test("invalid types and ranges are reported together", () => {
  const config = cloneSchedulerConfig();
  config.scheduler.completionWindowHours = 0;
  config.scheduler.maxConcurrentWorkers = -2;
  config.batch.defaultUrlCount = 50;
  config.batch.maxUrlCount = 20;
  config.retry.initialDelayMinutes = 300;
  config.retry.maxDelayMinutes = 60;
  config.scheduler.enabled = "yes";

  const result = validateSchedulerConfig(config);
  const text = result.errors.join("\n");
  assert.match(text, /scheduler\.completionWindowHours must be >= 1/);
  assert.match(text, /scheduler\.maxConcurrentWorkers must be >= 1/);
  assert.match(text, /batch\.defaultUrlCount \(50\) must not exceed batch\.maxUrlCount \(20\)/);
  assert.match(text, /retry\.initialDelayMinutes \(300\) must not exceed retry\.maxDelayMinutes \(60\)/);
  assert.match(text, /scheduler\.enabled must be true or false/);
});

test("per-origin concurrency cannot exceed global concurrency", () => {
  const config = cloneSchedulerConfig();
  config.scheduler.maxConcurrentWorkers = 1;
  config.scheduler.maxConcurrentWorkersPerOrigin = 2;
  const result = validateSchedulerConfig(config);
  assert.equal(result.ok, false);
  assert.match(result.errors.join("\n"), /must not exceed scheduler\.maxConcurrentWorkers/);
});

test("invalid JSON and a missing explicit config file fail actionably", () => {
  withDirectory((directory) => {
    writeFileSync(join(directory, "scheduler.config.json"), "{ nope", "utf8");
    assert.throws(
      () => loadSchedulerConfig({ env: {}, cwd: directory }),
      (error) => error instanceof SchedulerConfigError && /not valid JSON/.test(error.message)
    );

    assert.throws(
      () => loadSchedulerConfig({ env: { OPEN_SCANS_SCHEDULER_CONFIG: join(directory, "missing.json") }, cwd: directory }),
      (error) => error instanceof SchedulerConfigError && /cannot read OPEN_SCANS_SCHEDULER_CONFIG/.test(error.message)
    );
  });
});

test("documented environment overrides are applied and validated", () => {
  withDirectory((directory) => {
    const loaded = loadSchedulerConfig({
      env: {
        OPEN_SCANS_COMPLETION_WINDOW_HOURS: "36",
        OPEN_SCANS_MAX_JOBS_PER_DISPATCH: "2",
        OPEN_SCANS_SCHEDULER_ENABLED: "0"
      },
      cwd: directory
    });
    assert.equal(loaded.config.scheduler.completionWindowHours, 36);
    assert.equal(loaded.config.scheduler.maxJobsPerDispatch, 2);
    assert.equal(loaded.config.scheduler.enabled, false);

    assert.throws(
      () => loadSchedulerConfig({ env: { OPEN_SCANS_COMPLETION_WINDOW_HOURS: "soon" }, cwd: directory }),
      (error) => error instanceof SchedulerConfigError && /must be a whole number/.test(error.message)
    );
  });
});

test("schedulerBudgetErrors catches a batch budget larger than the scanner wall clock", () => {
  const config = cloneSchedulerConfig();
  config.batch.maxDurationMinutes = 30;
  assert.deepEqual(
    schedulerBudgetErrors(config, { totalScanTimeoutMs: 2 * 60 * 60_000, timeoutBufferMs: 15 * 60_000 }),
    []
  );

  config.batch.maxDurationMinutes = 120;
  const errors = schedulerBudgetErrors(config, {
    totalScanTimeoutMs: 2 * 60 * 60_000,
    timeoutBufferMs: 15 * 60_000
  });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /exceeds|plus the 15-minute write buffer/);
});

test("the config summary names the effective values", () => {
  const summary = formatSchedulerConfigSummary({
    config: DEFAULT_SCHEDULER_CONFIG,
    sourcePath: "scheduler.config.json"
  });
  assert.match(summary, /completionWindow=24h/);
  assert.match(summary, /batchUrls=1\.\.20 \(default 10\)/);
  assert.match(summary, /maxJobs=4/);
});
