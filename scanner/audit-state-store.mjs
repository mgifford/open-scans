/**
 * Durable audit-state storage on the filesystem.
 *
 * The scheduled workflow commits `audit-state/` to the repository. That is the
 * smallest durable store that survives a cancelled runner, a killed process
 * and a missed cron trigger without adding an external database, queue or
 * hosting dependency. Git is the coordination mechanism between workflow
 * jobs; this module provides idempotent writes, atomic replacement and a
 * revision guard inside one checkout.
 *
 * Layout (illustrative, one directory per audit):
 *
 *   audit-state/issue-401/issue-401-2026-12-13T00-00-00-000Z/
 *     manifest.json
 *
 * Audit identifiers contain `:` and `.`, which are legal on POSIX but awkward
 * in URLs and on Windows checkouts. The directory name replaces those two
 * characters with `-`; the manifest keeps the canonical `auditId`.
 *
 * @module audit-state-store
 */

import {
  closeSync,
  existsSync,
  fsyncSync,
  mkdirSync,
  openSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeSync
} from "node:fs";
import { dirname, join } from "node:path";
import {
  AUDIT_SCHEMA_VERSION,
  isAuditComplete,
  isRecoveryExhausted,
  retryNotBefore,
  summariseAuditStatus
} from "./scheduled-audit.mjs";

export const AUDIT_STATE_DIR = "audit-state";
export const MANIFEST_FILE = "manifest.json";
const AUDIT_ID_RE = /^(?:issue|manual)-\d+-\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;
const LOCK_STALE_MS = 120_000;
const LOCK_TIMEOUT_MS = 10_000;
const LOCK_RETRY_MS = 50;

export class AuditStateError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuditStateError";
  }
}

export class AuditStateConflictError extends AuditStateError {
  constructor(message) {
    super(message);
    this.name = "AuditStateConflictError";
  }
}

/**
 * Node allows a synchronous sleep on the main thread. The alternative is
 * making the whole store async for a lock that is held for milliseconds.
 */
function sleepSync(ms) {
  const waitArray = new Int32Array(new SharedArrayBuffer(4));
  Atomics.wait(waitArray, 0, 0, ms);
}

export function auditStateDirName(auditId) {
  return String(auditId).replace(/[:.]/g, "-");
}

export function assertAuditId(auditId) {
  if (typeof auditId !== "string" || !AUDIT_ID_RE.test(auditId)) {
    throw new AuditStateError(`Invalid audit id: ${JSON.stringify(auditId)}`);
  }
  return auditId;
}

export function auditDirectory(root, auditId) {
  assertAuditId(auditId);
  const issueNumber = auditId.split("-")[1];
  return join(root, `issue-${issueNumber}`, auditStateDirName(auditId));
}

export function manifestPath(root, auditId) {
  return join(auditDirectory(root, auditId), MANIFEST_FILE);
}

function writeJsonAtomic(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  const temporary = `${path}.tmp-${process.pid}-${Date.now()}`;
  const fd = openSync(temporary, "w");
  try {
    writeSync(fd, `${JSON.stringify(value, null, 2)}\n`, null, "utf8");
    fsyncSync(fd);
  } finally {
    closeSync(fd);
  }
  renameSync(temporary, path);
}

export function validateManifest(manifest) {
  const problems = [];
  if (!manifest || typeof manifest !== "object") {
    return ["manifest must be an object"];
  }
  if (manifest.schemaVersion !== AUDIT_SCHEMA_VERSION) {
    problems.push(`schemaVersion must be ${AUDIT_SCHEMA_VERSION}`);
  }
  try {
    assertAuditId(manifest.auditId);
  } catch (error) {
    problems.push(error.message);
  }
  if (!Number.isInteger(Number(manifest.issueNumber)) || Number(manifest.issueNumber) <= 0) {
    problems.push("issueNumber must be a positive integer");
  }
  for (const field of ["scheduledFor", "deadlineAt", "createdAt", "updatedAt"]) {
    if (Number.isNaN(Date.parse(manifest[field]))) {
      problems.push(`${field} must be an ISO timestamp`);
    }
  }
  if (!Number.isInteger(manifest.revision) || manifest.revision < 0) {
    problems.push("revision must be a non-negative integer");
  }
  if (manifest.auditId && manifest.issueNumber) {
    const expectedPrefix = auditStateDirName(manifest.auditId).split("-").slice(0, 2).join("-");
    if (expectedPrefix !== `issue-${manifest.issueNumber}` && expectedPrefix !== `manual-${manifest.issueNumber}`) {
      problems.push("auditId does not match issueNumber");
    }
  }
  return problems;
}

function readManifestFile(path) {
  const text = readFileSync(path, "utf8");
  const manifest = JSON.parse(text);
  const problems = validateManifest(manifest);
  if (problems.length > 0) {
    throw new AuditStateError(`${path}: ${problems.join("; ")}`);
  }
  return manifest;
}

/**
 * A directory-based mutex. `mkdir` fails atomically when the directory exists,
 * which is enough for the single-checkout case. A lock older than
 * `LOCK_STALE_MS` is treated as abandoned (for example a SIGKILLed runner).
 */
function withLock(directory, fn) {
  mkdirSync(dirname(directory), { recursive: true });
  // A sibling lock avoids creating an empty audit directory just to take the
  // lock, and survives `rm -rf` of the audit directory during pruning.
  const lockDirectory = `${directory}.lock`;
  const started = Date.now();
  let acquired = false;

  while (!acquired) {
    try {
      mkdirSync(lockDirectory);
      acquired = true;
    } catch (error) {
      if (error?.code !== "EEXIST") throw error;
      try {
        const age = Date.now() - statSync(lockDirectory).mtimeMs;
        if (age > LOCK_STALE_MS) {
          rmSync(lockDirectory, { recursive: true, force: true });
          continue;
        }
      } catch {
        // The lock disappeared between the two calls; retry immediately.
        continue;
      }
      if (Date.now() - started > LOCK_TIMEOUT_MS) {
        throw new AuditStateError(`Timed out waiting for the audit state lock at ${lockDirectory}`);
      }
      sleepSync(LOCK_RETRY_MS);
    }
  }

  try {
    return fn();
  } finally {
    rmSync(lockDirectory, { recursive: true, force: true });
  }
}

/**
 * @param {string} root - directory that contains one directory per issue and audit
 */
export function createAuditStore(root) {
  const resolvedRoot = root;

  function read(auditId) {
    const path = manifestPath(resolvedRoot, auditId);
    if (!existsSync(path)) return null;
    return readManifestFile(path);
  }

  function list() {
    if (!existsSync(resolvedRoot)) return { audits: [], problems: [] };
    const audits = [];
    const problems = [];
    let entries = [];
    try {
      entries = readdirSync(resolvedRoot, { recursive: true, withFileTypes: true });
    } catch (error) {
      return { audits, problems: [{ path: resolvedRoot, error: error.message }] };
    }
    for (const entry of entries) {
      if (!entry.isFile() || entry.name !== MANIFEST_FILE) continue;
      const path = join(entry.parentPath ?? entry.path ?? resolvedRoot, entry.name);
      try {
        audits.push(readManifestFile(path));
      } catch (error) {
        problems.push({ path, error: error.message });
      }
    }
    audits.sort((a, b) => String(a.scheduledFor).localeCompare(String(b.scheduledFor)));
    return { audits, problems };
  }

  /**
   * Idempotent creation. Returns the existing manifest untouched when the same
   * scheduled audit already exists.
   */
  function createIfAbsent(manifest) {
    const problems = validateManifest(manifest);
    if (problems.length > 0) {
      throw new AuditStateError(`Refusing to write an invalid manifest: ${problems.join("; ")}`);
    }
    const directory = auditDirectory(resolvedRoot, manifest.auditId);
    return withLock(directory, () => {
      const path = join(directory, MANIFEST_FILE);
      if (existsSync(path)) {
        return { created: false, manifest: readManifestFile(path) };
      }
      writeJsonAtomic(path, { ...manifest, revision: 0 });
      return { created: true, manifest: readManifestFile(path) };
    });
  }

  /**
   * Revision-guarded update. Identity fields cannot change; callers that need a
   * different occurrence create a different audit.
   */
  function update(auditId, updater, { expectedRevision = null, now = new Date() } = {}) {
    const directory = auditDirectory(resolvedRoot, auditId);
    return withLock(directory, () => {
      const path = join(directory, MANIFEST_FILE);
      if (!existsSync(path)) {
        throw new AuditStateError(`No audit manifest for ${auditId}`);
      }
      const current = readManifestFile(path);
      if (expectedRevision !== null && current.revision !== expectedRevision) {
        throw new AuditStateConflictError(
          `Audit ${auditId} changed since it was read (expected revision ${expectedRevision}, found ${current.revision})`
        );
      }
      const next = updater(structuredClone(current)) ?? structuredClone(current);
      for (const field of ["auditId", "issueNumber", "scheduledFor"]) {
        if (String(next[field]) !== String(current[field])) {
          throw new AuditStateError(`Update must not change ${field} for ${auditId}`);
        }
      }
      next.revision = current.revision + 1;
      next.updatedAt = (now instanceof Date ? now : new Date(now)).toISOString();
      const problems = validateManifest(next);
      if (problems.length > 0) {
        throw new AuditStateError(`Refusing to write an invalid manifest: ${problems.join("; ")}`);
      }
      writeJsonAtomic(path, next);
      return next;
    });
  }

  /**
   * Reserve an execution attempt. The dispatcher performs this before it
   * starts a worker, so two workers cannot intentionally run the same batch.
   */
  function reserve(auditId, {
    attemptId,
    workerId,
    ttlMs = 90 * 60_000,
    now = new Date()
  } = {}) {
    if (!attemptId || !workerId) {
      throw new AuditStateError("reserve() needs attemptId and workerId");
    }
    return update(auditId, (manifest) => {
      const at = now instanceof Date ? now : new Date(now);
      if (isAuditComplete(manifest)) {
        throw new AuditStateConflictError(`Audit ${auditId} is already complete`);
      }
      if (manifest.lease?.expiresAt && Date.parse(manifest.lease.expiresAt) > at.getTime()) {
        // Re-running the same dispatch (for example "re-run failed jobs") must
        // be idempotent; a different worker must not steal the lease.
        if (manifest.lease.attemptId === attemptId) return manifest;
        throw new AuditStateConflictError(
          `Audit ${auditId} already has an active lease until ${manifest.lease.expiresAt}`
        );
      }
      if (isRecoveryExhausted(manifest, at)) {
        throw new AuditStateConflictError(`Audit ${auditId} has exhausted its recovery budget`);
      }
      manifest.status = "running";
      manifest.execution.attempts = Number(manifest.execution.attempts ?? 0) + 1;
      manifest.execution.lastAttemptAt = at.toISOString();
      manifest.execution.notBefore = at.toISOString();
      manifest.lease = {
        attemptId,
        workerId,
        acquiredAt: at.toISOString(),
        expiresAt: new Date(at.getTime() + Number(ttlMs)).toISOString()
      };
      return manifest;
    }, { now });
  }

  /**
   * Record the outcome of an attempt.
   *
   * A stale attempt cannot overwrite a newer successful result: the revision
   * guard and the lease check both refuse the write.
   */
  function finalize(auditId, {
    attemptId,
    plannedEvaluations = 0,
    completedEvaluations = 0,
    failedEvaluations = 0,
    excludedEvaluations = 0,
    reusedEvaluations = 0,
    reportPath = null,
    published = false,
    checkpointRef = null,
    clearCheckpoint = false,
    engineCoverage = null,
    engineVersions = null,
    engineVersionsObserved = null,
    expectedRevision = null,
    now = new Date(),
    retryConfig = {}
  } = {}) {
    return update(auditId, (manifest) => {
      const at = now instanceof Date ? now : new Date(now);
      if (manifest.lease && manifest.lease.attemptId !== attemptId) {
        throw new AuditStateConflictError(
          `Attempt ${attemptId} no longer holds the lease for ${auditId} (held by ${manifest.lease.attemptId})`
        );
      }
      if (isAuditComplete(manifest)) return manifest;

      const planned = Math.max(Number(plannedEvaluations) || 0, Number(manifest.execution.plannedEvaluations) || 0);
      const completed = Math.min(planned, Math.max(0, Number(completedEvaluations) || 0));
      const failed = Math.min(planned - completed, Math.max(0, Number(failedEvaluations) || 0));
      // Excluded evaluations are terminal and are not counted as successful
      // coverage. They must not be retried (for example an out-of-scope
      // redirect) and they must not silently shrink the denominator.
      const excluded = Math.min(planned - completed - failed, Math.max(0, Number(excludedEvaluations) || 0));
      const pending = Math.max(0, planned - completed - failed - excluded);

      manifest.execution.plannedEvaluations = planned;
      manifest.execution.completedEvaluations = completed;
      manifest.execution.failedEvaluations = failed;
      manifest.execution.excludedEvaluations = excluded;
      manifest.execution.pendingEvaluations = pending;
      manifest.execution.reusedEvaluations = Math.max(0, Number(reusedEvaluations) || 0);
      manifest.execution.coverage = planned === 0
        ? "none"
        : completed === planned
          ? "complete"
          : completed > 0 || excluded > 0
            ? "partial"
            : "none";
      manifest.publication = {
        status: published ? (manifest.execution.coverage === "complete" ? "complete" : "partial") : "none",
        reportPath: reportPath ?? manifest.publication?.reportPath ?? null,
        publishedAt: published ? at.toISOString() : manifest.publication?.publishedAt ?? null
      };
      if (engineCoverage) manifest.engineCoverage = engineCoverage;
      if (engineVersions) manifest.engineVersions = engineVersions;
      if (engineVersionsObserved) manifest.engineVersionsObserved = engineVersionsObserved;
      if (clearCheckpoint) manifest.checkpointRef = null;
      else if (checkpointRef) manifest.checkpointRef = checkpointRef;
      manifest.lease = null;

      // Coverage complete is not the same as the audit being finished. If the
      // report was not published, the audit stays queued so publication is
      // retried from checkpoints without rescanning the pages.
      // Nothing is left to schedule, nothing failed, and the report is out.
      // A partial coverage figure here is real: some evaluations were excluded.
      if (pending === 0 && failed === 0 && planned > 0 && published) {
        manifest.status = "finished";
        manifest.completedAt = at.toISOString();
        manifest.terminalReason = null;
        return manifest;
      }

      manifest.execution.failures = Number(manifest.execution.failures ?? 0) + 1;
      manifest.status = "queued";
      manifest.execution.notBefore = retryNotBefore(manifest, retryConfig, at);
      const status = summariseAuditStatus(manifest, at);
      manifest.terminalReason = status.recovery === "exhausted" ? "recovery-exhausted" : manifest.terminalReason ?? null;
      return manifest;
    }, { expectedRevision, now });
  }

  /**
   * Clear an expired lease left behind by a cancelled or killed worker.
   * Returns the reconciled manifest, or null when nothing needed changing.
   */
  function reconcileLease(auditId, { now = new Date(), force = false } = {}) {
    const current = read(auditId);
    if (!current || !current.lease) return null;
    const at = now instanceof Date ? now : new Date(now);
    // `force` is for a verified completed/cancelled run, where the lease is
    // still unexpired but no worker can legitimately hold it any more.
    if (!force && Date.parse(current.lease.expiresAt) > at.getTime()) return null;
    return update(auditId, (manifest) => {
      manifest.lease = null;
      if (manifest.status === "running") manifest.status = "queued";
      manifest.execution.notBefore = at.toISOString();
      return manifest;
    }, { expectedRevision: current.revision, now });
  }

  /**
   * Remove terminal audits older than `maxAgeDays`. Non-terminal audits are
   * never pruned: an overdue audit must stay visible.
   */
  function prune({ maxAgeDays = 400, now = new Date() } = {}) {
    const at = now instanceof Date ? now : new Date(now);
    const cutoff = at.getTime() - Number(maxAgeDays) * 24 * 60 * 60 * 1000;
    const removed = [];
    for (const audit of list().audits) {
      const finished = isAuditComplete(audit) ||
        audit.terminalReason === "invalid-configuration" ||
        audit.terminalReason === "recovery-exhausted";
      if (!finished) continue;
      const timestamp = Date.parse(audit.completedAt ?? audit.updatedAt);
      if (!Number.isFinite(timestamp) || timestamp >= cutoff) continue;
      const directory = auditDirectory(resolvedRoot, audit.auditId);
      rmSync(directory, { recursive: true, force: true });
      removed.push(audit.auditId);
      try {
        const parent = dirname(directory);
        if (readdirSync(parent).length === 0) rmSync(parent, { recursive: true, force: true });
      } catch {
        // A concurrent writer may recreate the directory; pruning is best effort.
      }
    }
    return removed;
  }

  return {
    root: resolvedRoot,
    read,
    list,
    createIfAbsent,
    update,
    reserve,
    finalize,
    reconcileLease,
    prune
  };
}
