/**
 * Settle a promise with a bounded wait.
 *
 * Used for best-effort browser cleanup: the scan result is already written, so
 * a stuck `close()` must not keep the process alive until the job timeout.
 * The original promise is not cancelled; callers that need a hard stop should
 * schedule their own process exit when `timedOut` is true.
 *
 * @template T
 * @param {Promise<T>} promise
 * @param {number} timeoutMs
 * @returns {Promise<{timedOut: boolean, value: T|undefined}>}
 */
export function withTimeout(promise, timeoutMs) {
  const ms = Number(timeoutMs);
  if (!Number.isFinite(ms) || ms < 0) {
    throw new TypeError("timeoutMs must be a non-negative number");
  }

  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      resolve({ timedOut: true, value: undefined });
    }, ms);

    Promise.resolve(promise).then(
      (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve({ timedOut: false, value });
      },
      (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

/**
 * Let the process end by itself, but no later than `graceMs` from now.
 *
 * Call this when all output is written. The timer is unreferenced, so a process
 * with nothing open still ends at once. If something was left open, such as a
 * browser, it is named on stderr and the process exits anyway instead of
 * running until the workflow's time limit.
 *
 * @param {number} [graceMs]
 */
export function exitAfterGrace(graceMs = 5000) {
  setTimeout(() => {
    const open = process.getActiveResourcesInfo().join(", ");
    console.error(`[exit] Scan finished; exiting with background work still open: ${open}`);
    process.exit();
  }, graceMs).unref();
}
