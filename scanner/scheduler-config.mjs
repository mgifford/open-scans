/**
 * Central scheduling configuration.
 *
 * The scheduled-scan workflow used to encode its limits in three places: the
 * cron expression and job timeouts in YAML, `TOTAL_SCAN_TIMEOUT_MS` in the
 * workflow environment, and defaults inside `scanner/scan-policy.mjs`. That
 * makes a contradictory configuration (a 30-minute batch inside a 20-minute
 * job, a recovery window shorter than the retry delay) impossible to detect
 * before a scan starts.
 *
 * This module is the single source for the *scheduling* settings added by the
 * resilient-scheduling work. Scanner runtime timeouts stay in
 * `scanner/scan-policy.mjs` and are validated against the batch budget by
 * `schedulerBudgetErrors()` so the two cannot drift apart silently.
 *
 * Defaults are proposed values, not measured optima. See
 * `docs/SCHEDULING-ARCHITECTURE.md`.
 *
 * @module scheduler-config
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DEFAULT_TIME_ZONE, isValidTimeZone } from "./time-zone.mjs";

export const SCHEDULER_CONFIG_FILE = "scheduler.config.json";

/**
 * Every default here is deliberately conservative: one audit per website at a
 * time, a completion objective measured from the scheduled occurrence, and
 * retries that back off instead of hammering a failing target.
 */
export const DEFAULT_SCHEDULER_CONFIG = Object.freeze({
  scheduler: Object.freeze({
    enabled: true,
    // Occurrences are local midnights in this zone. GitHub cron stays UTC.
    timeZone: DEFAULT_TIME_ZONE,
    dispatchIntervalMinutes: 60,
    completionWindowHours: 24,
    recoveryWindowHours: 6,
    maxConcurrentWorkers: 2,
    maxConcurrentWorkersPerOrigin: 1,
    maxJobsPerDispatch: 4,
    recoverMissedAudits: true,
    // Must exceed the worker job ceiling (150 minutes) so a slow setup cannot
    // let an active worker lose its reservation.
    leaseTtlMinutes: 180,
    // Manifests are small JSON files, but they are committed to the repository.
    // Prune terminal audits older than this during dispatch.
    maxAuditStateAgeDays: 400
  }),
  batch: Object.freeze({
    defaultUrlCount: 10,
    minUrlCount: 1,
    maxUrlCount: 20,
    maxDurationMinutes: 30,
    checkpointIntervalSeconds: 60,
    maxRetries: 2
  }),
  retry: Object.freeze({
    initialDelayMinutes: 15,
    maxDelayMinutes: 120,
    jitter: true
  }),
  execution: Object.freeze({
    allowCompatibleEngineGrouping: true,
    reuseBrowserSessions: true,
    retryFailedEnginesIndependently: true,
    recordContentFingerprints: true
  })
});

const SECTION_KEYS = Object.freeze({
  scheduler: Object.keys(DEFAULT_SCHEDULER_CONFIG.scheduler),
  batch: Object.keys(DEFAULT_SCHEDULER_CONFIG.batch),
  retry: Object.keys(DEFAULT_SCHEDULER_CONFIG.retry),
  execution: Object.keys(DEFAULT_SCHEDULER_CONFIG.execution)
});

const BOOLEAN_SETTINGS = new Set([
  "scheduler.enabled",
  "scheduler.recoverMissedAudits",
  "retry.jitter",
  "execution.allowCompatibleEngineGrouping",
  "execution.reuseBrowserSessions",
  "execution.retryFailedEnginesIndependently",
  "execution.recordContentFingerprints"
]);

const ENV_OVERRIDES = Object.freeze({
  OPEN_SCANS_SCHEDULER_ENABLED: "scheduler.enabled",
  OPEN_SCANS_TIME_ZONE: "scheduler.timeZone",
  OPEN_SCANS_DISPATCH_INTERVAL_MINUTES: "scheduler.dispatchIntervalMinutes",
  OPEN_SCANS_COMPLETION_WINDOW_HOURS: "scheduler.completionWindowHours",
  OPEN_SCANS_RECOVERY_WINDOW_HOURS: "scheduler.recoveryWindowHours",
  OPEN_SCANS_MAX_CONCURRENT_WORKERS: "scheduler.maxConcurrentWorkers",
  OPEN_SCANS_MAX_JOBS_PER_DISPATCH: "scheduler.maxJobsPerDispatch",
  OPEN_SCANS_RECOVER_MISSED_AUDITS: "scheduler.recoverMissedAudits"
});

export class SchedulerConfigError extends Error {
  constructor(errors) {
    const list = Array.isArray(errors) ? errors : [String(errors)];
    super(`Invalid scheduler configuration:\n- ${list.join("\n- ")}`);
    this.name = "SchedulerConfigError";
    this.errors = list;
  }
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function cloneSchedulerConfig(config = DEFAULT_SCHEDULER_CONFIG) {
  return structuredClone(config);
}

function readInteger(value) {
  if (typeof value === "number") return Number.isInteger(value) ? value : null;
  if (typeof value === "string" && /^-?\d+$/.test(value.trim())) {
    return Number(value.trim());
  }
  return null;
}

function readBoolean(value) {
  if (typeof value === "boolean") return value;
  if (value === "true" || value === "1") return true;
  if (value === "false" || value === "0") return false;
  return null;
}

function describe(value) {
  return typeof value === "string" ? JSON.stringify(value) : String(value);
}

/**
 * Validate a merged configuration object. Returns every problem at once so a
 * maintainer can fix one file instead of one error per workflow run.
 *
 * @param {object} config
 * @returns {{ok: boolean, errors: string[]}}
 */
export function validateSchedulerConfig(config) {
  const errors = [];

  if (!isPlainObject(config)) {
    return { ok: false, errors: ["configuration must be a JSON object"] };
  }

  for (const section of Object.keys(SECTION_KEYS)) {
    if (!isPlainObject(config[section])) {
      errors.push(`missing object section "${section}"`);
    }
  }
  for (const section of Object.keys(config)) {
    if (!Object.hasOwn(SECTION_KEYS, section)) {
      errors.push(`unknown section "${section}"`);
    }
  }
  if (errors.length > 0) return { ok: false, errors };

  for (const [section, keys] of Object.entries(SECTION_KEYS)) {
    for (const key of Object.keys(config[section])) {
      if (!keys.includes(key)) {
        errors.push(`unknown setting "${section}.${key}"`);
      }
    }
  }

  function checkNumber(path, { min, max, integer = true } = {}) {
    const raw = config[path.split(".")[0]][path.split(".")[1]];
    const value = integer ? readInteger(raw) : Number(raw);
    if (!Number.isFinite(value)) {
      errors.push(`${path} must be a finite number (received ${describe(raw)})`);
      return null;
    }
    if (integer && !Number.isInteger(value)) {
      errors.push(`${path} must be a whole number (received ${describe(raw)})`);
      return null;
    }
    if (min !== undefined && value < min) {
      errors.push(`${path} must be >= ${min} (received ${describe(raw)})`);
    }
    if (max !== undefined && value > max) {
      errors.push(`${path} must be <= ${max} (received ${describe(raw)})`);
    }
    return value;
  }

  function checkBoolean(path) {
    const raw = config[path.split(".")[0]][path.split(".")[1]];
    if (readBoolean(raw) === null) {
      errors.push(`${path} must be true or false (received ${describe(raw)})`);
    }
  }

  for (const path of BOOLEAN_SETTINGS) checkBoolean(path);

  if (typeof config.scheduler.timeZone !== "string" || !isValidTimeZone(config.scheduler.timeZone)) {
    errors.push(
      `scheduler.timeZone must be a valid IANA time zone such as America/Toronto (received ${describe(config.scheduler.timeZone)})`
    );
  }
  checkNumber("scheduler.dispatchIntervalMinutes", { min: 5, max: 1440 });
  checkNumber("scheduler.completionWindowHours", { min: 1, max: 168 });
  checkNumber("scheduler.recoveryWindowHours", { min: 0, max: 168 });
  checkNumber("scheduler.maxConcurrentWorkers", { min: 1, max: 20 });
  checkNumber("scheduler.maxConcurrentWorkersPerOrigin", { min: 1, max: 20 });
  checkNumber("scheduler.maxJobsPerDispatch", { min: 1, max: 50 });
  checkNumber("scheduler.maxAuditStateAgeDays", { min: 7, max: 3650 });
  checkNumber("scheduler.leaseTtlMinutes", { min: 30, max: 1440 });

  const defaultUrlCount = checkNumber("batch.defaultUrlCount", { min: 1, max: 500 });
  const minUrlCount = checkNumber("batch.minUrlCount", { min: 1, max: 500 });
  const maxUrlCount = checkNumber("batch.maxUrlCount", { min: 1, max: 500 });
  checkNumber("batch.maxDurationMinutes", { min: 1, max: 360 });
  checkNumber("batch.checkpointIntervalSeconds", { min: 5, max: 3600 });
  checkNumber("batch.maxRetries", { min: 0, max: 10 });

  const initialDelay = checkNumber("retry.initialDelayMinutes", { min: 1, max: 1440 });
  const maxDelay = checkNumber("retry.maxDelayMinutes", { min: 1, max: 2880 });

  if (minUrlCount !== null && defaultUrlCount !== null && minUrlCount > defaultUrlCount) {
    errors.push(
      `batch.minUrlCount (${minUrlCount}) must not exceed batch.defaultUrlCount (${defaultUrlCount})`
    );
  }
  if (defaultUrlCount !== null && maxUrlCount !== null && defaultUrlCount > maxUrlCount) {
    errors.push(
      `batch.defaultUrlCount (${defaultUrlCount}) must not exceed batch.maxUrlCount (${maxUrlCount})`
    );
  }
  if (initialDelay !== null && maxDelay !== null && initialDelay > maxDelay) {
    errors.push(
      `retry.initialDelayMinutes (${initialDelay}) must not exceed retry.maxDelayMinutes (${maxDelay})`
    );
  }

  const perOrigin = readInteger(config.scheduler.maxConcurrentWorkersPerOrigin);
  const workers = readInteger(config.scheduler.maxConcurrentWorkers);
  if (perOrigin !== null && workers !== null && perOrigin > workers) {
    errors.push(
      `scheduler.maxConcurrentWorkersPerOrigin (${perOrigin}) must not exceed scheduler.maxConcurrentWorkers (${workers})`
    );
  }

  return { ok: errors.length === 0, errors };
}

export function assertValidSchedulerConfig(config) {
  const result = validateSchedulerConfig(config);
  if (!result.ok) throw new SchedulerConfigError(result.errors);
  return config;
}

/**
 * The batch budget and the scanner's wall-clock budget must agree. A batch that
 * claims to finish in 30 minutes while the scanner stops starting URLs after 15
 * would silently under-deliver every batch.
 *
 * @param {object} config - validated scheduler configuration
 * @param {{totalScanTimeoutMs: number, timeoutBufferMs: number}} scanPolicy
 * @returns {string[]}
 */
export function schedulerBudgetErrors(config, scanPolicy) {
  const errors = [];
  const total = Number(scanPolicy?.totalScanTimeoutMs);
  const buffer = Number(scanPolicy?.timeoutBufferMs);
  const batchMs = Number(config?.batch?.maxDurationMinutes) * 60_000;
  if (!Number.isFinite(total) || !Number.isFinite(buffer)) {
    errors.push("scan policy must provide numeric totalScanTimeoutMs and timeoutBufferMs");
    return errors;
  }
  if (batchMs > total) {
    errors.push(
      `batch.maxDurationMinutes (${config.batch.maxDurationMinutes}) exceeds the scanner wall clock (${total / 60_000} minutes)`
    );
  }
  if (buffer >= total) {
    errors.push("the scanner timeout buffer must be shorter than the total scan timeout");
  }
  if (batchMs + buffer > total) {
    errors.push(
      `batch.maxDurationMinutes (${config.batch.maxDurationMinutes}) plus the ${buffer / 60_000}-minute write buffer exceeds the ${total / 60_000}-minute scanner wall clock`
    );
  }
  return errors;
}

function deepMerge(base, override, prefix = "", warnings = []) {
  const result = Array.isArray(base) ? [...base] : { ...base };
  for (const [key, value] of Object.entries(override ?? {})) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isPlainObject(value) && isPlainObject(base?.[key])) {
      result[key] = deepMerge(base[key], value, path, warnings);
    } else {
      result[key] = value;
    }
  }
  return result;
}

function setPath(target, path, value) {
  const [section, key] = path.split(".");
  target[section][key] = value;
}

/**
 * Load the scheduler configuration.
 *
 * Precedence: built-in defaults < JSON file < documented environment
 * overrides. An explicitly requested config file (env
 * `OPEN_SCANS_SCHEDULER_CONFIG`) that cannot be read is a hard error; the
 * default repo file may be absent.
 *
 * @param {{env?: Record<string,string|undefined>, cwd?: string, readFile?: typeof readFileSync}} [options]
 * @returns {{config: object, warnings: string[], sourcePath: string|null}}
 */
export function loadSchedulerConfig({
  env = process.env,
  cwd = process.cwd(),
  readFile = readFileSync
} = {}) {
  const explicitPath = String(env.OPEN_SCANS_SCHEDULER_CONFIG ?? "").trim();
  const configPath = explicitPath || join(cwd, SCHEDULER_CONFIG_FILE);
  const warnings = [];
  let fileConfig = {};

  let text = null;
  try {
    text = readFile(configPath, "utf8");
  } catch (error) {
    if (explicitPath) {
      throw new SchedulerConfigError([
        `cannot read OPEN_SCANS_SCHEDULER_CONFIG=${explicitPath}: ${error.message}`
      ]);
    }
    if (error?.code !== "ENOENT") {
      throw new SchedulerConfigError([`cannot read ${configPath}: ${error.message}`]);
    }
  }

  if (text !== null) {
    try {
      fileConfig = JSON.parse(text);
    } catch (error) {
      throw new SchedulerConfigError([`${configPath} is not valid JSON: ${error.message}`]);
    }
    if (!isPlainObject(fileConfig)) {
      throw new SchedulerConfigError([`${configPath} must contain a JSON object`]);
    }
  }

  const merged = deepMerge(cloneSchedulerConfig(), fileConfig, "", warnings);

  for (const [envKey, path] of Object.entries(ENV_OVERRIDES)) {
    const raw = env[envKey];
    if (raw === undefined || raw === "") continue;
    const value = BOOLEAN_SETTINGS.has(path) ? readBoolean(String(raw).trim()) : readInteger(raw);
    if (value === null) {
      const expected = BOOLEAN_SETTINGS.has(path) ? "true or false" : "a whole number";
      throw new SchedulerConfigError([
        `${envKey}=${describe(raw)} must be ${expected}`
      ]);
    }
    setPath(merged, path, value);
  }

  assertValidSchedulerConfig(merged);
  return { config: merged, warnings, sourcePath: text === null ? null : configPath };
}

/**
 * Explain the effective values in one place. Used by the dispatcher log so an
 * operator can see which file and overrides produced the behaviour.
 */
export function formatSchedulerConfigSummary({ config, sourcePath }) {
  const s = config.scheduler;
  const b = config.batch;
  return [
    `config=${sourcePath ?? "built-in defaults"}`,
    `enabled=${s.enabled}`,
    `tz=${s.timeZone}`,
    `dispatch=${s.dispatchIntervalMinutes}m`,
    `completionWindow=${s.completionWindowHours}h`,
    `recoveryWindow=${s.recoveryWindowHours}h`,
    `workers=${s.maxConcurrentWorkers}`,
    `perOrigin=${s.maxConcurrentWorkersPerOrigin}`,
    `maxJobs=${s.maxJobsPerDispatch}`,
    `lease=${s.leaseTtlMinutes}m`,
    `batchUrls=${b.minUrlCount}..${b.maxUrlCount} (default ${b.defaultUrlCount})`,
    `batchMinutes=${b.maxDurationMinutes}`,
    `maxRetries=${b.maxRetries}`
  ].join(" ");
}
