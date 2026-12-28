/**
 * Capture bounded stylesheet response bodies already delivered by the current
 * Playwright navigation. This module never requests a resource. The caller
 * starts it before navigation and uses the captured bytes only after CSSOM
 * access to that sheet was denied.
 */

export const USER_PREFERENCE_STYLE_SOURCE_LIMITS = Object.freeze({
  maxStyleSourceSheets: 32,
  maxStyleSourceBytesPerSheet: 60000,
  maxStyleSourceTotalBytes: 480000,
  styleSourceCaptureTimeoutMs: 5000
});

function limitMessage(name) {
  return `Style source fallback stopped at ${name}; uninspected stylesheet material is unknown.`;
}

/**
 * @param {import("playwright").Page} page
 * @param {{limits?: Partial<typeof USER_PREFERENCE_STYLE_SOURCE_LIMITS>}} [options]
 */
export function startUserPreferenceStyleSourceCapture(page, { limits = {} } = {}) {
  const caps = { ...USER_PREFERENCE_STYLE_SOURCE_LIMITS, ...limits };
  const documents = [];
  const issues = [];
  const pending = [];
  const seen = new Set();
  const reachedLimits = new Set();
  const stats = {
    stylesheetResponsesSeen: 0,
    captureAttempts: 0,
    capturedDocuments: 0,
    skippedDocuments: 0,
    capturedBytes: 0
  };
  let finished = false;
  let stopListening = false;

  const addLimitIssue = (name) => {
    if (reachedLimits.has(name)) return;
    reachedLimits.add(name);
    issues.push(limitMessage(name));
  };

  async function capture(response, url) {
    stats.captureAttempts += 1;
    try {
      const headers = response.headers?.() ?? {};
      const declaredLength = Number(headers["content-length"]);
      if (Number.isFinite(declaredLength) && declaredLength > caps.maxStyleSourceBytesPerSheet) {
        stats.skippedDocuments += 1;
        issues.push(`A stylesheet response was skipped because its declared length exceeded ${caps.maxStyleSourceBytesPerSheet} bytes.`);
        return;
      }
      const text = await response.text();
      const bytes = Buffer.byteLength(text, "utf8");
      if (bytes > caps.maxStyleSourceBytesPerSheet) {
        stats.skippedDocuments += 1;
        addLimitIssue("maxStyleSourceBytesPerSheet");
        return;
      }
      if (stats.capturedBytes + bytes > caps.maxStyleSourceTotalBytes) {
        stats.skippedDocuments += 1;
        addLimitIssue("maxStyleSourceTotalBytes");
        return;
      }
      stats.capturedBytes += bytes;
      stats.capturedDocuments += 1;
      documents.push({ url, text });
    } catch (error) {
      stats.skippedDocuments += 1;
      issues.push(`A stylesheet response body could not be captured: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  const onResponse = (response) => {
    if (stopListening || finished) return;
    try {
      const request = response.request?.();
      if (request?.resourceType?.() !== "stylesheet") return;
      const url = response.url?.();
      if (!url || !/^https?:/i.test(url) || seen.has(url)) return;
      stats.stylesheetResponsesSeen += 1;
      seen.add(url);
      if (seen.size > caps.maxStyleSourceSheets) {
        addLimitIssue("maxStyleSourceSheets");
        return;
      }
      pending.push(capture(response, url));
    } catch (error) {
      issues.push(`A stylesheet response could not be considered: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  page.on("response", onResponse);

  return {
    async finish() {
      if (!finished) {
        finished = true;
        let timer;
        const timeout = new Promise((resolve) => {
          timer = setTimeout(() => resolve("timeout"), caps.styleSourceCaptureTimeoutMs);
        });
        const outcome = await Promise.race([Promise.allSettled(pending), timeout]);
        clearTimeout(timer);
        if (outcome === "timeout") {
          issues.push("Style source capture timed out; late stylesheet bodies were not used.");
        }
        stopListening = true;
        try { page.removeListener?.("response", onResponse); } catch { /* ignore */ }
      }
      return {
        documents: [...documents],
        issues: [...issues],
        stats: { ...stats }
      };
    }
  };
}
