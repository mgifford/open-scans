/**
 * Release a reservation whose GitHub Actions run is no longer active.
 *
 * A lease TTL alone makes a cancelled worker wait hours before the dispatcher
 * will retry it. The Actions API knows the run is finished; verify that before
 * reclaiming, and keep the lease while the run is queued or in progress. If the
 * API is unavailable, the TTL remains the fallback.
 *
 * @module lease-reconciliation
 */

export function runIdFromWorkerId(workerId) {
  const match = String(workerId ?? "").match(/^github-run-(\d+)$/);
  return match ? Number(match[1]) : null;
}

/**
 * @param {{lease?: object|null, run?: {databaseId?: number, status?: string, conclusion?: string|null}, now?: Date}} options
 * @returns {{release: boolean, reason: string}}
 */
export function shouldReleaseLease({ lease, run = null, now = new Date() }) {
  if (!lease) return { release: false, reason: "no-lease" };
  const expires = Date.parse(lease.expiresAt);
  if (Number.isFinite(expires) && expires <= now.getTime()) {
    return { release: true, reason: "lease-expired" };
  }
  const runId = runIdFromWorkerId(lease.workerId);
  if (!runId) return { release: false, reason: "unknown-worker" };
  if (!run || Number(run.databaseId) !== runId) {
    return { release: false, reason: "run-status-unavailable" };
  }
  if (run.status === "completed") {
    return { release: true, reason: `run-${run.conclusion ?? "completed"}` };
  }
  return { release: false, reason: `run-${run.status ?? "unknown"}` };
}

/**
 * Reconcile every active lease against the Actions API.
 *
 * @param {{
 *   store: ReturnType<import("./audit-state-store.mjs").createAuditStore>,
 *   audits: object[],
 *   now?: Date,
 *   repository?: string,
 *   fetchRun?: (runId: number) => object|null,
 *   log?: (line: string) => void
 * }} options
 * @returns {{released: object[], kept: object[], errors: object[]}}
 */
export function reconcileLeasesWithRuns({
  store,
  audits = [],
  now = new Date(),
  repository = process.env.GITHUB_REPOSITORY ?? "",
  fetchRun = null,
  log = console.error
} = {}) {
  const released = [];
  const kept = [];
  const errors = [];
  const cache = new Map();

  for (const audit of audits) {
    if (!audit?.lease) continue;
    const runId = runIdFromWorkerId(audit.lease.workerId);
    if (!runId) {
      kept.push({ auditId: audit.auditId, reason: "unknown-worker" });
      continue;
    }

    let run = null;
    if (cache.has(runId)) {
      run = cache.get(runId);
    } else {
      try {
        run = fetchRun ? fetchRun(runId) : null;
      } catch (error) {
        errors.push({ auditId: audit.auditId, runId, error: error.message });
      }
      cache.set(runId, run);
    }

    const decision = shouldReleaseLease({ lease: audit.lease, run, now });
    if (!decision.release) {
      kept.push({ auditId: audit.auditId, reason: decision.reason });
      continue;
    }

    try {
      store.reconcileLease(audit.auditId, { now, force: true });
      released.push({ auditId: audit.auditId, runId, reason: decision.reason });
      log(`[dispatcher] released lease for ${audit.auditId}: ${decision.reason}`);
    } catch (error) {
      errors.push({ auditId: audit.auditId, runId, error: error.message });
    }
  }

  return { released, kept, errors };
}
