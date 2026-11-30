/**
 * Scan-wide limits: wall-clock timeout, report/write buffer and URL cap.
 *
 * These are deliberately separate from the per-engine timeouts. The scan must
 * stop before GitHub Actions kills the job, leave enough time to write and
 * commit a large report, and cap URL count so a single report cannot approach
 * GitHub's file and Pages limits.
 *
 * @module scan-policy
 */

export const DEFAULT_SCAN_POLICY = Object.freeze({
  maxUrls: 100,
  totalScanTimeoutMs: 2 * 60 * 60 * 1000,
  timeoutBufferMs: 15 * 60 * 1000
});

export const HARD_SCAN_POLICY = Object.freeze({
  maxUrls: 500,
  totalScanTimeoutMs: 6 * 60 * 60 * 1000,
  timeoutBufferMs: 60 * 60 * 1000
});

function readInteger(value, fallback, minimum, maximum) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(Math.floor(parsed), minimum), maximum);
}

/**
 * Resolve limits from environment variables. Invalid values fall back to the
 * defaults; values outside the hard range are clamped.
 *
 * @param {Record<string, string|undefined>} env
 */
export function resolveScanPolicy(env = {}) {
  const totalScanTimeoutMs = readInteger(
    env.TOTAL_SCAN_TIMEOUT_MS,
    DEFAULT_SCAN_POLICY.totalScanTimeoutMs,
    60_000,
    HARD_SCAN_POLICY.totalScanTimeoutMs
  );
  const timeoutBufferMs = readInteger(
    env.TOTAL_SCAN_TIMEOUT_BUFFER_MS,
    DEFAULT_SCAN_POLICY.timeoutBufferMs,
    0,
    Math.max(0, totalScanTimeoutMs - 60_000)
  );
  const maxUrls = readInteger(
    env.MAX_URLS_PER_SCAN,
    DEFAULT_SCAN_POLICY.maxUrls,
    1,
    HARD_SCAN_POLICY.maxUrls
  );
  return Object.freeze({ maxUrls, totalScanTimeoutMs, timeoutBufferMs });
}

/**
 * Apply the URL cap after validation. The report still reports the full
 * accepted count; the difference is recorded as skipped by the cap.
 */
export function applyScanUrlCap(urls, maxUrls = DEFAULT_SCAN_POLICY.maxUrls) {
  const list = Array.isArray(urls) ? urls : [];
  const cap = readInteger(maxUrls, DEFAULT_SCAN_POLICY.maxUrls, 1, HARD_SCAN_POLICY.maxUrls);
  return {
    targets: list.slice(0, cap),
    skippedDueToPageCap: Math.max(0, list.length - cap)
  };
}
