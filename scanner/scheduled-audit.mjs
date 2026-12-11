/**
 * Durable scheduled-audit identity, deadlines, recovery and fairness.
 *
 * A scheduled occurrence is a UTC instant derived from the issue title prefix
 * and the issue creation date. It is *not* "today, because the workflow finally
 * started". That distinction is the core fix for issue #401: a run that is
 * cancelled, delayed or missed must still be attributable to the occurrence it
 * was supposed to represent, and must be recoverable afterwards.
 *
 * All functions here are pure so the scheduling rules can be tested with a
 * fake clock. Durable storage lives in `scanner/audit-state-store.mjs`.
 *
 * @module scheduled-audit
 */

import { deriveScope } from "./scope.mjs";
import {
  addLocalDays,
  compareLocalDates,
  localDate,
  localToInstant,
  localWeekday,
  zonedDateKey
} from "./time-zone.mjs";
import { parseTimedPrefix, WEEKDAY_BY_PREFIX } from "./select-due-issues.mjs";

// Re-exported so callers of the scheduler do not need two imports. The prefix
// parser itself stays in select-due-issues.mjs, which the older selector uses.
export { parseTimedPrefix };

export const AUDIT_SCHEMA_VERSION = 1;
export const DAY_MS = 24 * 60 * 60 * 1000;

const QUARTER_START_MONTHS = Object.freeze([0, 3, 6, 9]);
export function startOfUtcDay(date) {
  const value = date instanceof Date ? date : new Date(date);
  return new Date(Date.UTC(value.getUTCFullYear(), value.getUTCMonth(), value.getUTCDate()));
}

function toDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Stable identifier derived from the issue and the occurrence, as required by
 * the architecture: creating the same scheduled audit twice is idempotent.
 *
 * @param {number|string} issueNumber
 * @param {string|Date} scheduledFor
 * @returns {string}
 */
export function createAuditId(issueNumber, scheduledFor) {
  const number = Number(issueNumber);
  if (!Number.isInteger(number) || number <= 0) {
    throw new TypeError(`issueNumber must be a positive integer (received ${issueNumber})`);
  }
  const date = toDate(scheduledFor);
  if (!date) throw new TypeError(`scheduledFor must be a valid date (received ${scheduledFor})`);
  return `issue-${number}-${date.toISOString()}`;
}

/**
 * A manually requested run is a deliberate new audit, not a scheduled
 * occurrence. It is still identified uniquely so its results are durable.
 *
 * @param {number|string} issueNumber
 * @param {string|Date} requestedAt
 * @returns {string}
 */
export function createManualAuditId(issueNumber, requestedAt) {
  const base = createAuditId(issueNumber, requestedAt);
  return base.replace("issue-", "manual-");
}

/**
 * The completion objective is measured from the intended occurrence.
 * A delayed dispatcher must not extend it.
 *
 * @param {string|Date} scheduledFor
 * @param {number} completionWindowHours
 * @returns {string} ISO timestamp
 */
export function deadlineFor(scheduledFor, completionWindowHours = 24) {
  const occurrence = toDate(scheduledFor);
  if (!occurrence) throw new TypeError(`scheduledFor must be a valid date (received ${scheduledFor})`);
  const hours = Number(completionWindowHours);
  if (!Number.isFinite(hours) || hours <= 0) {
    throw new TypeError(`completionWindowHours must be a positive number (received ${completionWindowHours})`);
  }
  return new Date(occurrence.getTime() + hours * 60 * 60 * 1000).toISOString();
}

function previousMonthStart(year, month) {
  const date = new Date(Date.UTC(year, month - 1, 1));
  return date;
}

function mostRecentMonthStart(now) {
  const candidate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  return candidate.getTime() <= now.getTime() ? candidate : previousMonthStart(now.getUTCFullYear(), now.getUTCMonth());
}

function mostRecentQuarterStart(now) {
  const year = now.getUTCFullYear();
  const quarterMonth = QUARTER_START_MONTHS.slice().reverse().find((month) => {
    return Date.UTC(year, month, 1) <= now.getTime();
  });
  if (quarterMonth !== undefined) return new Date(Date.UTC(year, quarterMonth, 1));
  return new Date(Date.UTC(year - 1, 9, 1));
}

function nextMonthStart(date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1));
}

function nextQuarterStart(date) {
  const month = date.getUTCMonth();
  const index = QUARTER_START_MONTHS.indexOf(month);
  if (index === -1) {
    // Not a quarter start: the next quarter start is the next Jan/Apr/Jul/Oct.
    const next = QUARTER_START_MONTHS.find((candidate) => candidate > month);
    return next === undefined
      ? new Date(Date.UTC(date.getUTCFullYear() + 1, 0, 1))
      : new Date(Date.UTC(date.getUTCFullYear(), next, 1));
  }
  return new Date(Date.UTC(date.getUTCFullYear(), month + 3, 1));
}

/**
 * The most recent occurrence at or before `now` that did not predate the issue.
 *
 * Occurrences are local midnights in `timeZone`; the returned `scheduledFor` is
 * an absolute instant. An issue created on the occurrence day is eligible for
 * that day's occurrence, because the dispatch for that day may not have run.
 *
 * @param {{title: string, createdAt: string|Date}} issue
 * @param {Date} now
 * @param {{timeZone?: string}} [options]
 * @returns {{prefix: string, scheduledFor: Date, scheduledForLocalDate: string, timeZone: string}|null}
 */
export function mostRecentOccurrence(issue, now = new Date(), { timeZone = "UTC" } = {}) {
  const prefix = parseTimedPrefix(issue?.title);
  const createdAt = toDate(issue?.createdAt);
  const at = toDate(now);
  if (!prefix || !createdAt || !at) return null;

  const createdLocal = localDate(createdAt, timeZone);
  const nowLocal = localDate(at, timeZone);
  let candidateLocal = null;

  if (prefix === "WEEKLY" || Object.hasOwn(WEEKDAY_BY_PREFIX, prefix)) {
    const targetDay = prefix === "WEEKLY" ? localWeekday(createdLocal) : WEEKDAY_BY_PREFIX[prefix];
    const diff = (localWeekday(nowLocal) - targetDay + 7) % 7;
    candidateLocal = addLocalDays(nowLocal, -diff);
  } else if (prefix === "MONTHLY") {
    candidateLocal = { year: nowLocal.year, month: nowLocal.month, day: 1 };
  } else if (prefix === "QUARTERLY") {
    const months = [1, 4, 7, 10];
    const month = [...months].reverse().find((value) => value <= nowLocal.month);
    candidateLocal = month === undefined
      ? { year: nowLocal.year - 1, month: 10, day: 1 }
      : { year: nowLocal.year, month, day: 1 };
  } else {
    return null;
  }

  if (compareLocalDates(candidateLocal, createdLocal) < 0) return null;
  const scheduledFor = localToInstant(candidateLocal, timeZone);
  return {
    prefix,
    scheduledFor,
    scheduledForLocalDate: zonedDateKey(scheduledFor, timeZone),
    timeZone
  };
}

function nextLocalDateFor(prefix, issue, at, timeZone) {
  const createdLocal = localDate(toDate(issue?.createdAt), timeZone);
  const nowLocal = localDate(at, timeZone);
  const recent = mostRecentOccurrence(issue, at, { timeZone });

  if (prefix === "WEEKLY" || Object.hasOwn(WEEKDAY_BY_PREFIX, prefix)) {
    if (recent) return addLocalDays(localDate(recent.scheduledFor, timeZone), 7);
    const targetDay = prefix === "WEEKLY" ? localWeekday(createdLocal) : WEEKDAY_BY_PREFIX[prefix];
    let candidate = addLocalDays(nowLocal, (targetDay - localWeekday(nowLocal) + 7) % 7);
    if (compareLocalDates(candidate, createdLocal) < 0) candidate = addLocalDays(candidate, 7);
    if (compareLocalDates(candidate, nowLocal) <= 0) candidate = addLocalDays(candidate, 7);
    return candidate;
  }
  if (prefix === "MONTHLY") {
    const base = recent ? localDate(recent.scheduledFor, timeZone) : nowLocal;
    let candidate = { year: base.year, month: base.month + 1, day: 1 };
    if (candidate.month > 12) candidate = { year: base.year + 1, month: 1, day: 1 };
    if (compareLocalDates(candidate, createdLocal) < 0) {
      candidate = { year: createdLocal.year, month: createdLocal.month + 1, day: 1 };
      if (candidate.month > 12) candidate = { year: createdLocal.year + 1, month: 1, day: 1 };
    }
    return candidate;
  }
  if (prefix === "QUARTERLY") {
    const base = recent ? localDate(recent.scheduledFor, timeZone) : nowLocal;
    const months = [1, 4, 7, 10];
    const next = months.find((month) => month > base.month);
    let candidate = next === undefined
      ? { year: base.year + 1, month: 1, day: 1 }
      : { year: base.year, month: next, day: 1 };
    if (compareLocalDates(candidate, createdLocal) < 0) {
      candidate = { year: createdLocal.year, month: 1, day: 1 };
    }
    return candidate;
  }
  return null;
}

/**
 * The next occurrence strictly after `now`. Used by the health dashboard to
 * list upcoming audits without inventing a due date.
 *
 * @param {{title: string, createdAt: string|Date}} issue
 * @param {Date} now
 * @param {{timeZone?: string}} [options]
 * @returns {{prefix: string, scheduledFor: Date, scheduledForLocalDate: string, timeZone: string}|null}
 */
export function nextOccurrence(issue, now = new Date(), { timeZone = "UTC" } = {}) {
  const prefix = parseTimedPrefix(issue?.title);
  const at = toDate(now);
  if (!prefix || !at) return null;
  const nextLocal = nextLocalDateFor(prefix, issue, at, timeZone);
  if (!nextLocal) return null;
  const scheduledFor = localToInstant(nextLocal, timeZone);
  return {
    prefix,
    scheduledFor,
    scheduledForLocalDate: zonedDateKey(scheduledFor, timeZone),
    timeZone
  };
}

/**
 * @param {{deadlineAt?: string, createdAt?: string}} audit
 * @param {{recoveryWindowHours?: number}} [config]
 * @returns {string|null}
 */
export function recoveryDeadlineFor(audit, { recoveryWindowHours = 6 } = {}) {
  const deadline = toDate(audit?.deadlineAt);
  const created = toDate(audit?.createdAt);
  const lastAttempt = toDate(audit?.execution?.lastAttemptAt);
  if (!deadline && !created) return null;
  // Recovery starts from the latest thing that happened. A run that was
  // cancelled yesterday must not be written off because its scheduled
  // deadline was two days ago.
  const base = Math.max(
    deadline?.getTime() ?? 0,
    created?.getTime() ?? 0,
    lastAttempt?.getTime() ?? 0
  );
  return new Date(base + Number(recoveryWindowHours) * 60 * 60 * 1000).toISOString();
}

export function isAuditOverdue(audit, now = new Date()) {
  if (!audit || audit.completedAt) return false;
  const deadline = toDate(audit.deadlineAt);
  if (!deadline) return false;
  return toDate(now).getTime() >= deadline.getTime();
}

export function isAuditComplete(audit) {
  if (!audit) return false;
  if (audit.completedAt) return true;
  return audit.execution?.coverage === "complete" && audit.status === "finished";
}

export function isLeaseActive(audit, now = new Date()) {
  const expires = toDate(audit?.lease?.expiresAt);
  if (!expires) return false;
  return expires.getTime() > toDate(now).getTime();
}

export function isRecoveryExhausted(audit, now = new Date()) {
  if (!audit || isAuditComplete(audit)) return false;
  if (audit.terminalReason === "invalid-configuration") return true;
  if (audit.terminalReason === "recovery-exhausted") return true;

  // Only failed attempts consume the retry budget. A cancelled runner, a
  // delayed dispatcher or an unavailable runner is an infrastructure event,
  // not an evaluation failure: those attempts are recovered, not retried.
  // Wall-clock time is deliberately not a cutoff. An outage longer than the
  // recovery window must not make an audit permanently unrecoverable.
  const maxAttempts = Number(audit.execution?.maxAttempts ?? 3);
  const failures = Number(audit.execution?.failures ?? 0);
  return failures >= maxAttempts;
}

/**
 * Exponential backoff with jitter. `attempt` is 1 for the first retry.
 *
 * @param {number} attempt
 * @param {{initialMs?: number, maxMs?: number, jitter?: boolean, random?: () => number}} [options]
 * @returns {number}
 */
export function retryDelayMs(attempt, {
  initialMs = 15 * 60_000,
  maxMs = 120 * 60_000,
  jitter = true,
  random = Math.random
} = {}) {
  const numericAttempt = Math.max(1, Math.floor(Number(attempt) || 1));
  const exponential = Math.min(maxMs, initialMs * 2 ** (numericAttempt - 1));
  if (!jitter) return exponential;
  const factor = 0.75 + random() * 0.25;
  return Math.floor(exponential * factor);
}

export function retryNotBefore(audit, retryConfig = {}, now = new Date()) {
  const attempts = Math.max(1, Number(audit?.execution?.failures ?? audit?.execution?.attempts ?? 1));
  const delay = retryDelayMs(attempts, {
    initialMs: Number(retryConfig.initialDelayMinutes ?? 15) * 60_000,
    maxMs: Number(retryConfig.maxDelayMinutes ?? 120) * 60_000,
    jitter: retryConfig.jitter !== false,
    random: retryConfig.random
  });
  return new Date(toDate(now).getTime() + delay).toISOString();
}

/**
 * @param {{scheduledFor: string|Date, existingAudit?: object|null, now?: Date}} options
 */
export function shouldCreateAudit({ scheduledFor, existingAudit, now = new Date() }) {
  const occurrence = toDate(scheduledFor);
  if (!occurrence) return false;
  if (occurrence.getTime() > toDate(now).getTime()) return false;
  return !existingAudit;
}

/**
 * Build the durable manifest for one occurrence.
 *
 * The manager's issue content is parsed once, by the caller, and the resolved
 * engines, browser, viewport and scope are frozen here. Later edits to the
 * issue must not silently change an audit that is already running.
 *
 * @param {{
 *   issue: {number: number, title: string, url?: string},
 *   request?: {engines?: string[], browser?: string, viewport?: object, colorScheme?: string, requestedUrls?: string[], crawlBaseUrl?: string},
 *   scheduledFor: string|Date,
 *   trigger?: "schedule"|"manual",
 *   config?: {completionWindowHours?: number},
 *   now?: Date,
 *   recovered?: boolean
 * }} options
 */
export function createAuditManifest({
  issue,
  request = {},
  scheduledFor,
  trigger = "schedule",
  config = {},
  now = new Date(),
  recovered = false
}) {
  const number = Number(issue?.number);
  const occurrence = toDate(scheduledFor);
  if (!Number.isInteger(number) || number <= 0) {
    throw new TypeError(`issue.number must be a positive integer (received ${issue?.number})`);
  }
  if (!occurrence) throw new TypeError(`scheduledFor must be a valid date (received ${scheduledFor})`);

  const auditId = trigger === "manual"
    ? createManualAuditId(number, occurrence)
    : createAuditId(number, occurrence);
  const createdAt = toDate(now).toISOString();
  const seedUrl = request.crawlBaseUrl ?? request.requestedUrls?.[0] ?? null;
  const scope = seedUrl ? deriveScope(seedUrl) : null;
  const completionWindowHours = Number(config.completionWindowHours ?? 24);
  const timeZone = config.timeZone ?? "UTC";

  return {
    schemaVersion: AUDIT_SCHEMA_VERSION,
    auditId,
    issueNumber: number,
    issueTitle: issue.title ?? "",
    issueUrl: issue.url ?? issue.html_url ?? "",
    trigger,
    scheduledFor: occurrence.toISOString(),
    scheduledForLocalDate: zonedDateKey(occurrence, timeZone),
    timeZone,
    deadlineAt: deadlineFor(occurrence, completionWindowHours),
    createdAt,
    status: "queued",
    recovered: Boolean(recovered),
    recoveredAt: recovered ? createdAt : null,
    scope: scope ?? {
      seedUrl: null,
      allowedOrigins: [],
      allowedPathPrefixes: [],
      discoveryComplete: false
    },
    configuration: {
      engines: Array.isArray(request.engines) ? [...request.engines] : [],
      browser: request.browser ?? null,
      resolvedBrowser: request.resolvedBrowser ?? null,
      viewport: request.viewport ?? null,
      colorScheme: request.colorScheme ?? null,
      // Discovered/declared URLs are frozen too: editing the issue must not
      // silently change the scope of an audit that is already running.
      requestedUrls: Array.isArray(request.requestedUrls) ? [...request.requestedUrls] : [],
      // A crawl base URL is itself evidence that discovery was requested. This
      // keeps older callers that only supplied crawlBaseUrl working.
      needsCrawl: request.needsCrawl === true || Boolean(request.crawlBaseUrl),
      crawlBaseUrl: request.crawlBaseUrl ?? null,
      crawlPageCount: request.crawlPageCount ?? null
    },
    execution: {
      unit: "url-evaluation",
      plannedEvaluations: 0,
      completedEvaluations: 0,
      failedEvaluations: 0,
      pendingEvaluations: 0,
      reusedEvaluations: 0,
      attempts: 0,
      failures: 0,
      // One initial run plus the configured retry budget.
      maxAttempts: Math.max(1, Number(config.maxRetries ?? 2) + 1),
      lastAttemptAt: null,
      notBefore: occurrence.toISOString(),
      coverage: "none"
    },
    publication: {
      status: "none",
      reportPath: null,
      publishedAt: null
    },
    lease: null,
    terminalReason: null,
    revision: 0,
    updatedAt: createdAt,
    completedAt: null
  };
}

/**
 * Independent status dimensions. An audit can be partial, overdue, and still
 * recoverable at the same time, so these are never collapsed into one field.
 *
 * @param {object} audit
 * @param {Date} [now]
 * @param {{recoveryWindowHours?: number}} [config]
 */
export function summariseAuditStatus(audit, now = new Date(), config = {}) {
  const planned = Number(audit?.execution?.plannedEvaluations ?? 0);
  const completed = Number(audit?.execution?.completedEvaluations ?? 0);
  const failed = Number(audit?.execution?.failedEvaluations ?? 0);
  const pending = Number(
    audit?.execution?.pendingEvaluations ?? Math.max(0, planned - completed - failed)
  );

  let deadline;
  if (audit?.completedAt) {
    const completedAt = toDate(audit.completedAt);
    const deadlineAt = toDate(audit.deadlineAt);
    deadline = completedAt && deadlineAt && completedAt.getTime() <= deadlineAt.getTime()
      ? "met"
      : "completed-late";
  } else if (isAuditOverdue(audit, now)) {
    deadline = "overdue";
  } else {
    deadline = "within-window";
  }

  let recovery;
  if (audit?.terminalReason === "invalid-configuration") {
    recovery = "not-applicable";
  } else if (isAuditComplete(audit)) {
    recovery = "not-needed";
  } else if (isRecoveryExhausted(audit, now)) {
    recovery = "exhausted";
  } else if (isLeaseActive(audit, now)) {
    recovery = "in-progress";
  } else {
    recovery = "pending";
  }

  return {
    lifecycle: audit?.status ?? "queued",
    coverage: audit?.execution?.coverage ?? "none",
    deadline,
    recovery,
    execution: {
      unit: audit?.execution?.unit ?? "url-evaluation",
      planned,
      completed,
      failed,
      excluded: Number(audit?.execution?.excludedEvaluations ?? 0),
      pending,
      reused: Number(audit?.execution?.reusedEvaluations ?? 0),
      percentage: planned > 0 ? Math.round((completed / planned) * 100) : 0
    }
  };
}

/**
 * Round-robin dispatch order across websites, with deadline-aware ordering
 * inside each website. Manual requests go first, then the audit whose deadline
 * is closest.
 *
 * @param {object[]} items - planner entries with `origin`, `deadlineAt`, `scheduledFor`, `manual`
 * @param {{maxJobs?: number, activeOrigins?: Map<string, number>, maxPerOrigin?: number}} [options]
 */
export function orderAuditsForDispatch(items, {
  maxJobs = 4,
  activeOrigins = new Map(),
  maxPerOrigin = 1
} = {}) {
  const byOrigin = new Map();
  for (const item of Array.isArray(items) ? items : []) {
    const origin = item.origin ?? "unknown";
    const queue = byOrigin.get(origin) ?? [];
    queue.push(item);
    byOrigin.set(origin, queue);
  }

  const compare = (a, b) => {
    if (Boolean(b.manual) !== Boolean(a.manual)) return b.manual ? 1 : -1;
    // Overdue work inside its recovery window gets capacity before work that
    // is merely approaching its deadline.
    if (Boolean(b.recoveryPriority) !== Boolean(a.recoveryPriority)) {
      return b.recoveryPriority ? 1 : -1;
    }
    const deadlineDiff = Date.parse(a.deadlineAt) - Date.parse(b.deadlineAt);
    if (deadlineDiff !== 0) return deadlineDiff;
    const scheduledDiff = Date.parse(a.scheduledFor) - Date.parse(b.scheduledFor);
    if (scheduledDiff !== 0) return scheduledDiff;
    return Number(a.issueNumber) - Number(b.issueNumber);
  };

  for (const queue of byOrigin.values()) queue.sort(compare);
  const origins = [...byOrigin.keys()].sort((a, b) => compare(byOrigin.get(a)[0], byOrigin.get(b)[0]));
  const counts = new Map(activeOrigins);
  const selected = [];

  while (selected.length < maxJobs) {
    let progressed = false;
    for (const origin of origins) {
      if (selected.length >= maxJobs) break;
      if ((counts.get(origin) ?? 0) >= maxPerOrigin) continue;
      const queue = byOrigin.get(origin);
      if (!queue || queue.length === 0) continue;
      const [item] = queue.splice(0, 1);
      selected.push(item);
      counts.set(origin, (counts.get(origin) ?? 0) + 1);
      progressed = true;
    }
    if (!progressed) break;
  }

  return selected;
}

/**
 * Plan which audits need work now.
 *
 * Policy:
 *  - newest occurrence only; never backfill a historical backlog;
 *  - no duplicate audit for the same occurrence (deterministic id);
 *  - a completed audit is not rerun until the next occurrence;
 *  - an unfinished audit is resumed, not replaced;
 *  - recovery stops after the attempt budget or the recovery window;
 *  - closed issues stop new audits but do not discard unfinished evidence.
 *
 * @param {{
 *   issues: object[],
 *   now?: Date,
 *   schedulerConfig?: object,
 *   audits?: object[],
 *   manualIssueNumber?: number|string|null,
 *   manualRequestedAt?: Date,
 *   activeOrigins?: Map<string, number>
 * }} options
 * @returns {{due: object[], skipped: object[]}}
 */
export function planScheduledIssues({
  issues = [],
  now = new Date(),
  schedulerConfig = {},
  audits = [],
  manualIssueNumber = null,
  manualRequestedAt = now
} = {}) {
  const at = toDate(now);
  const maxJobsPerDispatch = Number(schedulerConfig.maxJobsPerDispatch ?? 4);
  const maxWorkers = Number(schedulerConfig.maxConcurrentWorkers ?? 2);
  const perOrigin = Number(schedulerConfig.maxConcurrentWorkersPerOrigin ?? 1);
  const recoveryWindowHours = Number(schedulerConfig.recoveryWindowHours ?? 6);
  const timeZone = schedulerConfig.timeZone ?? "UTC";
  const open = (issues ?? []).filter((issue) => issue && !issue.pull_request);
  const auditById = new Map((audits ?? []).map((audit) => [audit.auditId, audit]));
  const due = [];
  const skipped = [];

  const activeLeases = (audits ?? []).filter((audit) => isLeaseActive(audit, at));
  const activeOrigins = new Map();
  for (const audit of activeLeases) {
    const origin = audit.scope?.allowedOrigins?.[0] ?? "unknown";
    activeOrigins.set(origin, (activeOrigins.get(origin) ?? 0) + 1);
  }
  const availableCapacity = Math.max(0, maxWorkers - activeLeases.length);

  // One issue may have at most one unfinished audit. This stops a manual and a
  // scheduled dispatch from scanning the same website concurrently, and makes a
  // retried request resume the existing audit instead of creating a twin.
  const unfinishedByIssue = new Map();
  for (const audit of audits ?? []) {
    if (isAuditComplete(audit)) continue;
    if (audit.terminalReason === "invalid-configuration") continue;
    if (isRecoveryExhausted(audit, at)) continue;
    const number = Number(audit.issueNumber);
    const list = unfinishedByIssue.get(number) ?? [];
    list.push(audit);
    unfinishedByIssue.set(number, list);
  }
  for (const list of unfinishedByIssue.values()) {
    list.sort((a, b) => Date.parse(b.scheduledFor) - Date.parse(a.scheduledFor));
  }

  function entryFor(audit, issue, reason, { manual = false } = {}) {
    return {
      issueNumber: Number(audit.issueNumber),
      issue,
      auditId: audit.auditId,
      mode: "resume",
      trigger: manual ? "manual" : audit.trigger ?? "schedule",
      triggerType: parseTimedPrefix(issue.title) ?? "MANUAL",
      scheduledFor: audit.scheduledFor,
      deadlineAt: audit.deadlineAt,
      origin: audit.scope?.allowedOrigins?.[0] ?? originForIssue(issue),
      manual,
      reason,
      timeZone: audit.timeZone ?? timeZone,
      scheduledForLocalDate: audit.scheduledForLocalDate ?? zonedDateKey(audit.scheduledFor, audit.timeZone ?? timeZone),
      recoveryPriority: isRecoveryPriority(audit, at, recoveryWindowHours)
    };
  }

  const manual = manualIssueNumber !== null && manualIssueNumber !== undefined && manualIssueNumber !== "";
  if (manual) {
    const number = Number(manualIssueNumber);
    if (!Number.isInteger(number) || number <= 0) {
      throw new Error(`Invalid issue number: ${manualIssueNumber}`);
    }
    const issue = open.find((candidate) => Number(candidate.number) === number);
    if (!issue) {
      throw new Error(`Issue #${number} is not open and cannot be manually dispatched.`);
    }
    const prefix = parseTimedPrefix(issue.title);
    if (!prefix) {
      throw new Error(
        `Issue #${number} does not have a timed prefix (WEEKLY, MONTHLY, QUARTERLY, or a weekday).`
      );
    }

    const unfinished = unfinishedByIssue.get(number) ?? [];
    const resumable = unfinished.filter((audit) => !isLeaseActive(audit, at));
    if (unfinished.length > 0 && resumable.length === 0) {
      skipped.push({ issueNumber: number, reason: "lease-active" });
    } else if (resumable.length > 0) {
      due.push(entryFor(resumable[0], issue, "manual-request-resume", { manual: true }));
    } else {
      const requestedAt = toDate(manualRequestedAt);
      const auditId = createManualAuditId(number, requestedAt);
      due.push({
        issueNumber: number,
        issue,
        auditId,
        mode: "create",
        trigger: "manual",
        triggerType: prefix,
        scheduledFor: requestedAt.toISOString(),
        scheduledForLocalDate: zonedDateKey(requestedAt, timeZone),
        timeZone,
        deadlineAt: deadlineFor(requestedAt, Number(schedulerConfig.completionWindowHours ?? 24)),
        origin: originForIssue(issue),
        manual: true,
        reason: "manual request",
        recoveryPriority: false
      });
    }
    return {
      due,
      skipped,
      capacity: { maxWorkers, active: activeLeases.length, available: availableCapacity }
    };
  }

  for (const issue of open) {
    const number = Number(issue.number);
    const occurrence = mostRecentOccurrence(issue, at, { timeZone });
    if (!occurrence) {
      skipped.push({ issueNumber: number, reason: "no-occurrence-yet" });
      continue;
    }
    const auditId = createAuditId(number, occurrence.scheduledFor);
    const existing = auditById.get(auditId);
    const origin = originForIssue(issue);
    const base = {
      issueNumber: number,
      issue,
      auditId,
      triggerType: occurrence.prefix,
      scheduledFor: occurrence.scheduledFor.toISOString(),
      scheduledForLocalDate: existing?.scheduledForLocalDate ?? occurrence.scheduledForLocalDate,
      timeZone,
      deadlineAt: existing?.deadlineAt ?? deadlineFor(
        occurrence.scheduledFor,
        Number(schedulerConfig.completionWindowHours ?? 24)
      ),
      origin,
      manual: false
    };

    if (issue.state === "closed" && !existing) {
      skipped.push({ issueNumber: number, reason: "issue-closed" });
      continue;
    }

    if (!existing) {
      // Another occurrence of this issue is still unfinished. Resume it rather
      // than starting a second audit for the same website.
      const unfinished = (unfinishedByIssue.get(number) ?? []).filter(
        (audit) => audit.auditId !== auditId
      );
      if (unfinished.length > 0) {
        const candidate = unfinished[0];
        if (isLeaseActive(candidate, at)) {
          skipped.push({ issueNumber: number, reason: "lease-active" });
        } else if (isBackingOff(candidate, at)) {
          skipped.push({ issueNumber: number, reason: "retry-backoff" });
        } else {
          due.push(entryFor(candidate, issue, "unfinished-audit-for-issue"));
        }
        continue;
      }

      if (schedulerConfig.recoverMissedAudits === false) {
        const graceMs = Number(schedulerConfig.dispatchIntervalMinutes ?? 60) * 60_000;
        if (at.getTime() > occurrence.scheduledFor.getTime() + graceMs) {
          skipped.push({ issueNumber: number, reason: "missed-recovery-disabled" });
          continue;
        }
      }
      due.push({
        ...base,
        mode: "create",
        trigger: "schedule",
        reason: at.getTime() > occurrence.scheduledFor.getTime() + 60_000
          ? "recovered-missed-occurrence"
          : "due",
        recoveryPriority: false
      });
      continue;
    }

    if (existing.terminalReason === "invalid-configuration") {
      skipped.push({ issueNumber: number, reason: "invalid-configuration" });
      continue;
    }
    if (isAuditComplete(existing)) {
      // An older occurrence may still be unfinished; preserve and resume that
      // evidence instead of ignoring it because today's occurrence is done.
      const unfinished = (unfinishedByIssue.get(number) ?? []).filter(
        (audit) => audit.auditId !== auditId
      );
      if (unfinished.length > 0 && !isLeaseActive(unfinished[0], at) && !isBackingOff(unfinished[0], at)) {
        due.push(entryFor(unfinished[0], issue, "unfinished-audit-for-issue"));
      } else {
        skipped.push({ issueNumber: number, reason: "occurrence-complete" });
      }
      continue;
    }
    if (isLeaseActive(existing, at)) {
      skipped.push({ issueNumber: number, reason: "lease-active" });
      continue;
    }
    if (isRecoveryExhausted(existing, at)) {
      skipped.push({ issueNumber: number, reason: "recovery-exhausted" });
      continue;
    }
    if (isBackingOff(existing, at)) {
      skipped.push({ issueNumber: number, reason: "retry-backoff" });
      continue;
    }

    due.push(entryFor(existing, issue, "resume-unfinished-audit"));
  }

  return {
    due: orderAuditsForDispatch(due, {
      maxJobs: Math.min(maxJobsPerDispatch, availableCapacity),
      activeOrigins,
      maxPerOrigin: perOrigin
    }),
    skipped,
    capacity: { maxWorkers, active: activeLeases.length, available: availableCapacity }
  };
}

function isBackingOff(audit, now) {
  const notBefore = toDate(audit?.execution?.notBefore);
  return Boolean(notBefore && notBefore.getTime() > now.getTime());
}

/**
 * The recovery window is capacity reserved for overdue work, not a cutoff.
 * An audit outside it is still eligible; it is only ordered later.
 */
export function isRecoveryPriority(audit, now = new Date(), recoveryWindowHours = 6) {
  if (!audit || audit.completedAt) return false;
  const deadline = toDate(audit.deadlineAt);
  if (!deadline) return false;
  const horizon = deadline.getTime() + Number(recoveryWindowHours) * 60 * 60 * 1000;
  return now.getTime() > deadline.getTime() && now.getTime() <= horizon;
}

function originForIssue(issue) {
  const body = String(issue?.body ?? "");
  const match = body.match(/https?:\/\/[^\s)>\]]+/);
  if (!match) return "unknown";
  try {
    return new URL(match[0]).origin;
  } catch {
    return "unknown";
  }
}
