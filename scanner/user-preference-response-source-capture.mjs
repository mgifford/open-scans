/**
 * Capture bounded stylesheet and script response bodies already delivered by
 * the current Playwright navigation. This module never requests a resource.
 * Stylesheet bodies are used only after CSSOM access to that sheet was denied.
 * Script bodies are only inspected as static source text; capturing them is
 * not execution or runtime proof.
 */

export const USER_PREFERENCE_STYLE_SOURCE_LIMITS = Object.freeze({
  maxStyleSourceSheets: 32,
  maxStyleSourceBytesPerSheet: 60000,
  maxStyleSourceTotalBytes: 480000,
  styleSourceCaptureTimeoutMs: 5000
});

export const USER_PREFERENCE_SCRIPT_SOURCE_LIMITS = Object.freeze({
  maxScriptSourceResponses: 32,
  maxScriptSourceBytesPerScript: 60000,
  maxScriptSourceTotalBytes: 480000,
  scriptSourceCaptureTimeoutMs: 5000
});

function startResponseSourceCapture(page, {
  resourceType,
  sourceLabel,
  documentNoun,
  seenStatKey,
  maxCountKey,
  maxBytesKey,
  maxTotalKey,
  timeoutKey,
  defaultLimits,
  overrides
}) {
  const caps = { ...defaultLimits, ...overrides };
  const maxCount = caps[maxCountKey];
  const maxBytes = caps[maxBytesKey];
  const maxTotalBytes = caps[maxTotalKey];
  const timeoutMs = caps[timeoutKey];
  const documents = [];
  const issues = [];
  const pending = [];
  const seen = new Set();
  const reachedLimits = new Set();
  const stats = {
    [seenStatKey]: 0,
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
    issues.push(`${sourceLabel} stopped at ${name}; uninspected ${documentNoun} material is unknown.`);
  };

  async function capture(response, url) {
    stats.captureAttempts += 1;
    try {
      const headers = response.headers?.() ?? {};
      const declaredLength = Number(headers["content-length"]);
      if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
        stats.skippedDocuments += 1;
        issues.push(`A ${documentNoun} response was skipped because its declared length exceeded ${maxBytes} bytes.`);
        return;
      }
      const text = await response.text();
      const bytes = Buffer.byteLength(text, "utf8");
      if (bytes > maxBytes) {
        stats.skippedDocuments += 1;
        addLimitIssue(maxBytesKey);
        return;
      }
      if (stats.capturedBytes + bytes > maxTotalBytes) {
        stats.skippedDocuments += 1;
        addLimitIssue(maxTotalKey);
        return;
      }
      stats.capturedBytes += bytes;
      stats.capturedDocuments += 1;
      documents.push({ url, text });
    } catch (error) {
      stats.skippedDocuments += 1;
      issues.push(`A ${documentNoun} response body could not be captured: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  const onResponse = (response) => {
    if (stopListening || finished) return;
    try {
      const request = response.request?.();
      if (request?.resourceType?.() !== resourceType) return;
      const url = response.url?.();
      if (!url || !/^https?:/i.test(url) || seen.has(url)) return;
      stats[seenStatKey] += 1;
      seen.add(url);
      if (seen.size > maxCount) {
        addLimitIssue(maxCountKey);
        return;
      }
      pending.push(capture(response, url));
    } catch (error) {
      issues.push(`A ${documentNoun} response could not be considered: ${error instanceof Error ? error.message : String(error)}`);
    }
  };

  page.on("response", onResponse);

  return {
    async finish() {
      if (!finished) {
        finished = true;
        let timer;
        const timeout = new Promise((resolve) => {
          timer = setTimeout(() => resolve("timeout"), timeoutMs);
        });
        const outcome = await Promise.race([Promise.allSettled(pending), timeout]);
        clearTimeout(timer);
        if (outcome === "timeout") {
          issues.push(`${sourceLabel} timed out; late ${documentNoun} bodies were not used.`);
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

/**
 * @param {import("playwright").Page} page
 * @param {{limits?: Partial<typeof USER_PREFERENCE_STYLE_SOURCE_LIMITS>}} [options]
 */
export function startUserPreferenceStyleSourceCapture(page, { limits = {} } = {}) {
  return startResponseSourceCapture(page, {
    resourceType: "stylesheet",
    sourceLabel: "Style source fallback",
    documentNoun: "stylesheet",
    seenStatKey: "stylesheetResponsesSeen",
    maxCountKey: "maxStyleSourceSheets",
    maxBytesKey: "maxStyleSourceBytesPerSheet",
    maxTotalKey: "maxStyleSourceTotalBytes",
    timeoutKey: "styleSourceCaptureTimeoutMs",
    defaultLimits: USER_PREFERENCE_STYLE_SOURCE_LIMITS,
    overrides: limits
  });
}

/**
 * @param {import("playwright").Page} page
 * @param {{limits?: Partial<typeof USER_PREFERENCE_SCRIPT_SOURCE_LIMITS>}} [options]
 */
export function startUserPreferenceScriptSourceCapture(page, { limits = {} } = {}) {
  return startResponseSourceCapture(page, {
    resourceType: "script",
    sourceLabel: "Script source capture",
    documentNoun: "script",
    seenStatKey: "scriptResponsesSeen",
    maxCountKey: "maxScriptSourceResponses",
    maxBytesKey: "maxScriptSourceBytesPerScript",
    maxTotalKey: "maxScriptSourceTotalBytes",
    timeoutKey: "scriptSourceCaptureTimeoutMs",
    defaultLimits: USER_PREFERENCE_SCRIPT_SOURCE_LIMITS,
    overrides: limits
  });
}
