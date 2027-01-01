import { mkdirSync, readFileSync, writeFileSync, appendFileSync, renameSync, existsSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { parseScanIssue } from "./parse-issue.mjs";
import { buildScanContext, formatViewportSummary, formatViewportToken } from "../scan-context.js";
import { validateTargetsWithDns } from "./validate-targets.mjs";
import { fetchWithValidatedRedirects } from "./safe-fetch.mjs";
import { installTargetNavigationGuard } from "./browser-target-guard.mjs";
import { formatAlfaRule } from "./alfa-rule-metadata.mjs";
import { parseAlfaEarl } from "./alfa-earl.mjs";
import { getRuleMetadata, ROLES, SEVERITY, formatWcagFromTags, wcagScUrl } from "./rule-metadata.mjs";
import { generateInteractiveHtml, isReliableResult } from "./interactive-report.mjs";
import {
  describeContrastPreference,
  detectContrastPreference,
  measureTextBelowAaa,
  renderContrastPreferenceMarkdown,
  summarizeContrastPreference,
  watchContrastPreference
} from "./contrast-preference.mjs";
import { applyScanUrlCap, resolveScanPolicy } from "./scan-policy.mjs";
import { collectActConsensusOverlaps, SUPPORTED_ENGINES, getEngineVersionInfo, computeActOutcomes, getActRuleConsistency } from "./act-mapping.mjs";
import { crawlSiteForUrls } from "./crawl-urls.mjs";
import { generateRemediationSuggestions, formatRemediationMarkdown } from "./ai-remediation.mjs";
import { loadScanHistory, analyseTrends } from "./analyse-trends.mjs";
import { runReflowRisk } from "./reflow-risk.mjs";
import { runSemantica11yAudit, createSemantica11yBaseError } from "./semantica11y-audit.mjs";
import { exitAfterGrace, withTimeout } from "./with-timeout.mjs";
import { isUrlInScope } from "./scope.mjs";
import { computeA11yPatternFingerprint, computeA11yOccurrenceFingerprint } from "./fingerprint-core.mjs";
import { redactStringsDeep } from "./redact-secrets.mjs";
import { getEngineExecution, formatEngineExecution } from "./engine-execution.mjs";
import { buildObservationArtifact, classifyLocator, getInstalledAxeCoreVersion, getInstalledEngineVersions, isSpecificLocator } from "./observations.mjs";
import { collectFindingFingerprints } from "./finding-keys.mjs";
import { EQUAL_ACCESS_FAILURE_POLICY, groupReviewItems } from "./failure-policy.mjs";
import { buildReportSummary, formatEngineInventory } from "./report-summary.mjs";
import { correlateObservations } from "./correlation.mjs";
import { buildActCoverage, renderActCoverageMarkdown } from "./act-coverage.mjs";
import { summarizeEvidence } from "./evidence-model.mjs";
import { applyReviews, loadReviewDecisions } from "./reviews.mjs";
import { buildRemediationGroups } from "./remediation-priority.mjs";
import { renderEvidenceSummaryMarkdown, renderFindingVolumeMarkdown } from "./report-evidence.mjs";
import { loadCatalogue } from "./assessment/catalogue.mjs";
import { buildAssessmentCoverage, buildReportIdentity, formatAssessmentCoverageMarkdown } from "./assessment/coverage.mjs";
import { maybeRunAssistedCollectors, resolveScanArgs } from "./assessment/collectors/capture.mjs";
import { renderCorrelationMarkdown } from "./correlation-report.mjs";
import { compareRuns, findPreviousCorrelationPath, renderHistoryMarkdown } from "./history-compare.mjs";
import { buildPatternInventory, patternInventoryToCsv } from "./pattern-inventory.mjs";
import { buildAccessibilityContext, accessibilityContextToCsv } from "./accessibility-context.mjs";
import { runSa11yAudit } from "./sa11y.mjs";
import { resolvePlaywrightExecutable } from "./playwright-executable.mjs";
import { writeScreenReaderTranscript } from "./screen-reader-transcript.mjs";
import { buildReportProfile, serializeDomSnapshots } from "./report-profile.mjs";
import {
  EARL_EXPLICIT_OUTCOMES,
  buildCaptureMapFromResults,
  buildEarlExport,
  collectExplicitOutcomes,
  writeEarlArtifacts
} from "./earl-export.mjs";
import {
  buildTechnologyObservationArtifact,
  writeTechnologyObservationArtifact
} from "./technology-observation.mjs";
import {
  USER_PREFERENCE_PAGE_EVIDENCE,
  buildUserPreferenceEvidenceCollection,
  collectUserPreferenceEvidenceFromPage,
  partitionUserPreferenceEvidenceResults,
  writeUserPreferenceEvidenceCollection
} from "./user-preference-passive.mjs";
import {
  startUserPreferenceScriptSourceCapture,
  startUserPreferenceStyleSourceCapture
} from "./user-preference-response-source-capture.mjs";
import {
  buildUserPreferenceEvidenceReportSummary,
  renderUserPreferenceEvidenceMarkdown
} from "./user-preference-report.mjs";
import {
  appendResult,
  checkpointPath,
  loadReusableResults,
  markCheckpointFinished,
  writeCheckpointHeader
} from "./scan-checkpoint.mjs";
import { createPhaseDiagnostics } from "./scan-diagnostics.mjs";
import {
  PAGE_INDICATOR_KEYS,
  buildEvaluationEnvelopes,
  configurationHashFor,
  mergeEngineResults,
  planEngineRetry,
  requestedEngineKeys
} from "./engine-retry.mjs";

const alfaCliPath = fileURLToPath(new URL("../node_modules/@siteimprove/alfa-cli/bin/alfa.js", import.meta.url));
const accessLintIifePath = fileURLToPath(new URL("../node_modules/@accesslint/core/dist/index.iife.js", import.meta.url));
const SCANNER_ORDER = ["axe", "alfa", "equalAccess", "accesslint", "sa11y", "qualweb"];

/**
 * Determine which scanners should run based on the engines specification
 * @param {string[]} engines - Array of engine names (e.g., ["axe", "alfa"] or ["all"])
 * @returns {Object} Object with boolean flags for each scanner
 */
export function determineScannersToRun(engines) {
  // With no engine information at all, keep the historical four-engine
  // behaviour so existing scheduled scans do not silently grow. An explicit
  // "all" (the issue template's ALL option) includes Sa11y.
  if (!engines || engines.length === 0) {
    return {
      runAxe: true,
      runAlfa: true,
      runEqualAccess: true,
      runAccesslint: true,
      runSa11y: false,
      runQualWeb: false
    };
  }

  if (engines.includes("all")) {
    return {
      runAxe: true,
      runAlfa: true,
      runEqualAccess: true,
      runAccesslint: true,
      runSa11y: true,
      runQualWeb: false
    };
  }

  // Map engine names to scanner flags. QualWeb was removed from the supported
  // engine set because the upstream package chain has recurring audit issues.
  // axe always runs regardless of what was specified.
  return {
    runAxe: true,
    runAlfa: engines.includes("alfa"),
    runEqualAccess: engines.includes("equalaccess"),
    runAccesslint: engines.includes("accesslint"),
    runSa11y: engines.includes("sa11y"),
    runQualWeb: false
  };
}


// Maximum number of net::ERR_ABORTED errors (per-URL) before stopping the scan early.
// Configurable via ERR_ABORTED_THRESHOLD env var. Default is 5.
const ERR_ABORTED_THRESHOLD = parseInt(process.env.ERR_ABORTED_THRESHOLD || "5", 10);

// URL count above which a scan gets a soft warning suggesting it be split into
// multiple issues. Does not reject or truncate anything — six engines now run
// per URL (axe, alfa, equalAccess, accesslint, qualweb, semantica11y), so large
// lists are the main way a scan approaches TOTAL_SCAN_TIMEOUT_MS.
// Configurable via LARGE_SCAN_URL_WARNING_THRESHOLD env var. Default is 150.
const LARGE_SCAN_URL_WARNING_THRESHOLD = parseInt(process.env.LARGE_SCAN_URL_WARNING_THRESHOLD || "150", 10);

// Scan-wide limits. The wall-clock limit and URL cap are separate from the
// per-engine timeouts; see scanner/scan-policy.mjs.
const SCAN_POLICY = resolveScanPolicy(process.env);

// Timeout configuration (in milliseconds)
// These can be adjusted via environment variables for flexibility
const TIMEOUTS = {
  // Maximum time for initial HTTP fetch (default: 30s)
  FETCH_TIMEOUT: parseInt(process.env.FETCH_TIMEOUT_MS || "30000", 10),

  // Maximum time for a single URL scan including fetch and all audits (default: 60s)
  PER_URL_TIMEOUT: parseInt(process.env.PER_URL_TIMEOUT_MS || "60000", 10),

  // Maximum total time for the entire scan. The scanner stops starting new
  // URLs earlier by SCAN_POLICY.timeoutBufferMs.
  TOTAL_SCAN_TIMEOUT: SCAN_POLICY.totalScanTimeoutMs,

  // ALFA CLI page load timeout (default: 30s)
  ALFA_PAGE_TIMEOUT: parseInt(process.env.ALFA_PAGE_TIMEOUT_MS || "30000", 10),

  // ALFA command execution timeout (default: 3 minutes)
  ALFA_COMMAND_TIMEOUT: parseInt(process.env.ALFA_COMMAND_TIMEOUT_MS || "180000", 10),

  // Playwright/Puppeteer page navigation timeout (default: 30s)
  BROWSER_NAV_TIMEOUT: parseInt(process.env.BROWSER_NAV_TIMEOUT_MS || process.env.PLAYWRIGHT_NAV_TIMEOUT_MS || "30000", 10),

  // Playwright browser launch timeout (default: 30s)
  PLAYWRIGHT_LAUNCH_TIMEOUT: parseInt(process.env.PLAYWRIGHT_LAUNCH_TIMEOUT_MS || "30000", 10),

  // Maximum time to wait for network to become idle after page load (default: 10s)
  // This is a best-effort wait: if the page never reaches network idle (e.g. due to
  // analytics polling or WebSockets), the scan proceeds after this timeout.
  NETWORK_IDLE_TIMEOUT: parseInt(process.env.NETWORK_IDLE_TIMEOUT_MS || "10000", 10)
};

const PAGE_LOAD_DELAY_CAP_MS = parseInt(process.env.PAGE_LOAD_DELAY_MAX_MS || "10000", 10);

function getPlaywrightBrowserType(pw, browserName = "chromium") {
  const browserType = pw?.[browserName] ?? pw?.chromium;
  if (!browserType?.launch) {
    throw new Error(`Playwright browser '${browserName}' is not available`);
  }
  return browserType;
}

function getRequestedColorScheme(scanContext) {
  return scanContext?.colorScheme === "dark" ? "dark" : "light";
}

function getModesToRun(scanContext, darkSupported) {
  if (scanContext?.colorScheme === "dark") return ["dark"];
  if (scanContext?.colorScheme === "light") return ["light"];
  return darkSupported ? ["light", "dark"] : ["light"];
}

export function computeAdaptivePageLoadDelayMs(recentPageNavigationMs, fallbackMs) {
  const recent = recentPageNavigationMs
    .filter((value) => Number.isFinite(value) && value > 0)
    .slice(-10);

  if (recent.length === 0) {
    return fallbackMs;
  }

  const average = recent.reduce((sum, value) => sum + value, 0) / recent.length;
  return Math.min(
    PAGE_LOAD_DELAY_CAP_MS,
    Math.max(fallbackMs, Math.round(average + 1000))
  );
}

// Lazy-load Playwright and axe-core to avoid errors when not installed
let playwright = null;
let axePlaywright = null;
let axeCoreVersion = null;
let equalAccessChecker = null;
let qualWebCore = null;
let qualWebActRules = null;

async function loadAxeDependencies() {
  if (!playwright) {
    try {
      playwright = await import("playwright");
      axePlaywright = await import("@axe-core/playwright");

      // Read the copy that @axe-core/playwright actually loads. It may be
      // nested because another dependency pins a different axe-core version.
      axeCoreVersion = getInstalledAxeCoreVersion() || "4.11";
    } catch (error) {
      console.warn("Playwright/axe-core not available:", error.message);
    }
  }
  return { playwright, axePlaywright, axeCoreVersion };
}

async function loadEqualAccessChecker() {
  if (!equalAccessChecker) {
    try {
      const module = await import("accessibility-checker");
      equalAccessChecker = module.default ?? module;
    } catch {
      equalAccessChecker = null;
    }
  }
  return equalAccessChecker;
}

async function loadQualWeb() {
  if (!qualWebCore) {
    try {
      // QualWeb only exports CommonJS, so we need to use createRequire
      const require = createRequire(import.meta.url);
      const { QualWeb } = require("@qualweb/core");
      const { ACTRules } = require("@qualweb/act-rules");
      qualWebCore = QualWeb;
      qualWebActRules = ACTRules;
    } catch (error) {
      console.error("QualWeb not available:", error.message);
      qualWebCore = null;
      qualWebActRules = null;
    }
  }
  return { qualWebCore, qualWebActRules };
}

// Maximum number of failures to show per rule in detailed report
const MAX_FAILURES_PER_RULE = 5;

/**
 * Create an AbortSignal that times out after the specified duration
 * @param {number} timeoutMs - Timeout in milliseconds
 * @returns {AbortSignal}
 */
function createTimeoutSignal(timeoutMs) {
  const controller = new AbortController();
  // An unfinished request keeps the process alive by itself; this timer must not.
  setTimeout(() => controller.abort(), timeoutMs).unref();
  return controller.signal;
}

export function runCommand(command, args, timeoutMs = 120000, { killGraceMs = 5000, signal = null } = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      stdio: ["ignore", "pipe", "pipe"]
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;
    let killTimer = null;

    const finish = (result) => {
      clearTimeout(timer);
      if (killTimer) clearTimeout(killTimer);
      signal?.removeEventListener("abort", stop);
      resolve(result);
    };

    const stop = () => {
      if (timedOut) return;
      timedOut = true;
      child.kill("SIGTERM");
      // A stuck browser/ALFA child can ignore SIGTERM. Without a hard kill the
      // promise never settles and the scan keeps the job alive to its wrapper
      // timeout (observed as exit 124 after 95 minutes).
      killTimer = setTimeout(() => {
        try {
          child.kill("SIGKILL");
        } catch {
          // already gone
        }
      }, killGraceMs);
    };

    const timer = setTimeout(stop, timeoutMs);
    if (signal?.aborted) stop();
    else signal?.addEventListener("abort", stop, { once: true });

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("close", (code) => {
      finish({ code, stdout, stderr, timedOut });
    });

    child.on("error", (error) => {
      finish({
        code: 1,
        stdout,
        stderr: `${stderr}\n${error instanceof Error ? error.message : String(error)}`,
        timedOut: false
      });
    });
  });
}

export function normalizeRuleReference(rule) {
  // EARL carries the rule as a URI string; other engines pass objects.
  if (typeof rule === "string") {
    return rule.trim() === "" ? "unknown-rule" : rule;
  }
  if (!rule || typeof rule !== "object") {
    return "unknown-rule";
  }

  return (
    rule.uri ||
    rule.id ||
    rule.identifier ||
    rule.name ||
    rule.requirement?.uri ||
    "unknown-rule"
  );
}

/**
 * Check if a scan result contains net::ERR_ABORTED errors from any scanner.
 * These errors indicate Chrome aborted the navigation (e.g., PDFs, binary content).
 * @param {object} result - The scan result object from scanOneUrl
 * @returns {boolean} True if any scanner result contains an ERR_ABORTED error
 */
export function hasErrAbortedError(result) {
  if (!result) return false;
  if (result.error && String(result.error).includes("ERR_ABORTED")) return true;
  for (const scanner of ["axe", "alfa", "equalAccess", "accesslint", "qualweb"]) {
    if (result[scanner]?.error && String(result[scanner].error).includes("ERR_ABORTED")) return true;
  }
  return false;
}

/**
 * Check if an error is related to page navigation or execution context issues
 * @param {Error} error - The error to check
 * @returns {boolean} True if the error is navigation-related
 */
function isNavigationError(error) {
  if (!error) return false;
  const message = error.message || String(error);
  return (
    message.includes("Execution context was destroyed") ||
    message.includes("Protocol error") ||
    message.includes("Target closed") ||
    message.includes("Session closed") ||
    message.includes("Navigation timeout")
  );
}

/**
 * Retry a function if it fails with navigation-related errors
 * @param {Function} fn - Async function to retry
 * @param {number} maxRetries - Maximum number of retries (default: 2)
 * @param {number} baseDelay - Base delay in ms for exponential backoff (default: 1000)
 * @param {AbortSignal|null} signal - Stops further retries once aborted
 * @returns {Promise} Result from the function
 */
export async function retryOnNavigationError(fn, maxRetries = 2, baseDelay = 1000, signal = null) {
  let lastError = null;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      
      // Only retry on navigation-related errors
      if (!isNavigationError(error)) {
        throw error;
      }
      
      // Don't retry if we've exhausted attempts, or nobody is waiting any more
      if (attempt === maxRetries || signal?.aborted) {
        break;
      }
      
      // Exponential backoff: wait before retrying
      const delay = baseDelay * Math.pow(2, attempt);
      console.error(`Navigation error detected, retrying in ${delay}ms (retry ${attempt + 1} of ${maxRetries})...`);
      await new Promise(resolve => setTimeout(resolve, delay));
      if (signal?.aborted) break;
    }
  }
  
  // All retries exhausted, throw the last error
  throw lastError;
}

function createScannerBaseError(errorMessage = null) {
  return {
    executed: false,
    error: errorMessage,
    counts: {
      passed: 0,
      failed: 0,
      cantTell: 0,
      inapplicable: 0
    },
    failedRules: [],
    passedRules: [],
    failures: [],
    outcomeCount: 0,
    uniqueFailedCount: 0,
    duplicateFailedCount: 0
  };
}

// Reflow risk (WCAG 1.4.10) is a single page-level indicator, not a rule-based
// engine, so it does not share axe/alfa/etc.'s counts/failedRules shape.
function createReflowRiskBaseError(errorMessage = null) {
  return {
    executed: false,
    result: null,
    description: null,
    overflowAmountPx: null,
    helpUrl: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
    error: errorMessage
  };
}

function normalizeFindingLocator(value) {
  const text = String(value ?? "").trim();
  return text ? text.replace(/\s+/g, " ").toLowerCase() : "(no-locator)";
}

function escapeHtmlAttribute(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;");
}

function injectBaseHref(html, baseUrl) {
  if (!html) return html;
  if (/<base\b/i.test(html)) return html;

  const baseTag = `<base href="${escapeHtmlAttribute(baseUrl)}">`;
  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(/<head\b([^>]*)>/i, `<head$1>${baseTag}`);
  }

  return `${baseTag}\n${html}`;
}

function isDownloadNavigationAbort(error) {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return message.includes("Download is starting")
    || message.includes("net::ERR_ABORTED")
    || message.includes("ERR_ABORTED");
}

/** Matches WCAG SC number tags (3+ digits) such as wcag143, wcag1411. Excludes level tags like wcag2aa. */
const WCAG_SC_TAG_RE = /^wcag\d{3,}$/;

/**
 * Format a date string as a human-readable date in YYYY-MM-DD (ISO 8601 calendar) format.
 * Uses 'en-CA' locale for consistent YYYY-MM-DD output across platforms.
 * @param {string} isoDate - ISO 8601 date string
 * @returns {string}
 */
export function formatFirstSeenDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-CA");
}

const CORROBORATION_SCANNER_LABELS = {
  axe: "axe",
  alfa: "ALFA",
  equalAccess: "Equal Access",
  accesslint: "AccessLint",
  qualweb: "QualWeb",
  semantica11y: "Semantica11y"
};

/**
 * Format a `corroboratedBy` array (set by computeLocatorCorroboration) as a
 * markdown line calling out that independent tools flagged the same element.
 * Returns null when there's nothing to corroborate.
 *
 * @param {string[]|undefined} corroboratedBy
 * @returns {string|null}
 */
function formatCorroborationLine(corroboratedBy) {
  if (!corroboratedBy || corroboratedBy.length === 0) return null;
  const labels = corroboratedBy.map((name) => CORROBORATION_SCANNER_LABELS[name] || name);
  return `- ⚠️ **Corroborated by ${labels.join(", ")}** — flagged on the same element by ${labels.length + 1} independent tools, a stronger signal that this is a real issue rather than a false positive.`;
}

function normalizeRuleKey(failure) {
  // Only keep WCAG SC number tags (e.g. wcag143, wcag1411) — strip level tags like wcag2a, wcag21aa.
  // SC tags have 3+ digits after "wcag"; level tags end with letters.
  const wcagSc = Array.isArray(failure.wcagSc)
    ? failure.wcagSc
        .filter(tag => Boolean(tag) && WCAG_SC_TAG_RE.test(String(tag)))
        .map(entry => String(entry).trim().toLowerCase())
        .sort()
        .join("+")
    : String(failure.wcagSc ?? "").trim().toLowerCase();

  const actRule = String(failure.actRuleId ?? "").trim().toLowerCase();
  const rule = String(failure.rule ?? "").trim().toLowerCase();
  const message = String(failure.message ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .slice(0, 120);

  const colorScheme = failure.colorScheme || "light";

  if (actRule) {
    return `act:${actRule}|${colorScheme}`;
  }
  if (wcagSc) {
    return `wcag:${wcagSc}|${colorScheme}`;
  }
  if (rule) {
    return `rule:${rule}|${colorScheme}`;
  }
  return `msg:${message || "unknown"}|${colorScheme}`;
}

/**
 * Flag repeated observations *within one engine*.
 *
 * This is deliberately conservative. A locator string is evidence, not
 * identity: class-based XPath such as `/a[@class="govuk-link"]` matches many
 * elements, and a missing locator identifies nothing. Only a specific locator
 * (an id, or an indexed path) plus the same rule, the same HTML evidence and
 * the same test context can prove that one engine reported the same node
 * twice.
 *
 * Cross-engine equivalence is NOT decided here. It needs resolved targets and
 * compatible rule semantics, and lives in the correlation layer. Previously
 * this function also merged findings across engines through a key built from
 * the URL, a normalized locator and a rule key that fell back from ACT rule to
 * WCAG criterion to native rule. That collapsed distinct elements that shared
 * an XPath, merged unrelated rules that shared a WCAG criterion, and labelled
 * 105 independent ALFA observations as duplicates of each other.
 *
 * @param {object} result - Single per-URL scan result
 */
function addDuplicateMetadata(result) {
  let duplicateCount = 0;

  for (const scannerName of SCANNER_ORDER) {
    const scanner = result[scannerName];
    if (!scanner || !Array.isArray(scanner.failures)) {
      continue;
    }

    const seen = new Map();

    for (const failure of scanner.failures) {
      const { nativeLocator, locatorType } = classifyLocator(failure);
      const htmlEvidence = typeof failure.html === "string" ? failure.html : null;
      const specific = isSpecificLocator(locatorType, nativeLocator);

      failure.isDuplicate = false;
      failure.duplicateOf = null;
      failure.repeatOf = null;

      if (!specific) {
        // Ambiguous or absent locator: cannot prove a repeat. Keep separate.
        continue;
      }

      const key = [failure.rule ?? "unknown", nativeLocator, htmlEvidence ?? ""].join("|");
      if (seen.has(key)) {
        failure.isDuplicate = true;
        failure.duplicateOf = scannerName;
        failure.repeatOf = seen.get(key);
        duplicateCount += 1;
      } else {
        seen.set(key, `${scannerName}:${failure.fingerprint ?? nativeLocator}`);
      }
    }

    scanner.duplicateFailedCount = scanner.failures.filter((entry) => entry.isDuplicate).length;
    scanner.uniqueFailedCount = scanner.failures.length - scanner.duplicateFailedCount;
  }

  result.duplicateFindingCount = duplicateCount;
}

/**
 * Compute a stable fingerprint for a single finding.
 * The fingerprint is a 12-character hex prefix of SHA-256(url|locator|ruleKey).
 * This enables cross-scan "first identified" tracking.
 *
 * @param {string} url       - Final URL of the scanned page
 * @param {string} locator   - Normalized XPath / CSS selector / HTML snippet
 * @param {string} ruleKey   - Normalized rule key from normalizeRuleKey()
 * @returns {string}
 */
export function computeFindingFingerprint(url, locator, ruleKey) {
  return createHash("sha256").update(`${url}|${locator}|${ruleKey}`).digest("hex").slice(0, 12);
}

/** Prefix used for human-readable A11Y identifiers (instance and pattern IDs). */
export const A11Y_ID_PREFIX = "A11Y";

/**
 * Format a raw hex hash as a human-readable A11Y identifier.
 * Result format: `A11Y-xxxxxxxx` (8 hex characters).
 *
 * @param {string} hexHash - Hex digest string (at least 8 characters)
 * @returns {string}
 */
export function formatA11yId(hexHash) {
  return `${A11Y_ID_PREFIX}-${hexHash.slice(0, 8)}`;
}

/**
 * Compute a stable cross-page pattern ID for a finding.
 * Unlike the finding fingerprint, this ID does NOT include the page URL, so
 * the same component defect on multiple pages shares a single pattern ID.
 *
 * Format: `A11Y-xxxxxxxx` (prefix + 8-character hex SHA-256 prefix of
 * locator|ruleKey).
 *
 * @param {string} locator     - Normalized XPath / CSS selector / HTML snippet
 * @param {string} ruleKey     - Normalized rule key from normalizeRuleKey()
 * @returns {string}
 */
export function computePatternId(locator, ruleKey) {
  return formatA11yId(
    createHash("sha256").update(`${locator}|${ruleKey}`).digest("hex")
  );
}

/**
 * Compute per-page WCAG-SC-level cross-engine overlap.
 *
 * For each non-axe engine, counts how many of its unique failures share at
 * least one WCAG SC with any unique axe failure on the same page.  This is
 * stored as `crossEngineOverlapCount` on each non-axe scanner result so the
 * priority table can show "N (+M shared with axe)".
 *
 * The check is intentionally coarser than the exact-locator deduplication in
 * addDuplicateMetadata: it operates at the WCAG-criterion level so that
 * findings caught by different engines in slightly different HTML representations
 * are still recognized as covering the same accessibility issue.
 *
 * @param {object} result - Single per-URL scan result
 */
export function computeCrossEngineWcagOverlap(result) {
  // Collect all SC-number WCAG tags from unique axe findings on this page.
  const axeWcagScs = new Set();
  for (const failure of result.axe?.failures ?? []) {
    if (failure.isDuplicate) continue;
    if (!Array.isArray(failure.wcagSc)) continue;
    for (const tag of failure.wcagSc) {
      if (WCAG_SC_TAG_RE.test(String(tag))) {
        axeWcagScs.add(String(tag).toLowerCase());
      }
    }
  }

  // For each other engine, count unique failures whose WCAG SCs overlap with axe.
  for (const engine of ["alfa", "equalAccess", "accesslint", "qualweb"]) {
    const engineResult = result[engine];
    if (!engineResult) continue;

    let sharedWithAxe = 0;

    for (const failure of engineResult.failures ?? []) {
      if (failure.isDuplicate) continue;
      if (!Array.isArray(failure.wcagSc)) continue;

      const hasOverlap = failure.wcagSc.some(
        tag => axeWcagScs.has(String(tag).toLowerCase())
      );
      if (hasOverlap) sharedWithAxe++;
    }

    engineResult.crossEngineOverlapCount = sharedWithAxe;
  }
}

/**
 * Flag findings that land on the exact same normalized locator on the same
 * page as a finding from a *different* tool — regardless of whether the two
 * tools share a formal ACT rule ID or WCAG SC. Two independent tests flagging
 * the same piece of code is a stronger signal than either alone (per
 * ACCESSIBILITY.md's "correlation key" guidance), and unlike the ACT
 * Consensus report (axe+ALFA only) this covers every rule-based engine plus
 * Semantica11y, which has no ACT mapping of its own.
 *
 * Sets `corroboratedBy` (array of other scanner names on the same locator) on
 * each non-duplicate failure/issue. reflowRisk is page-level with no element
 * locator, so it cannot participate and is not touched here.
 *
 * @param {object} result - Single per-URL scan result
 */
export function computeLocatorCorroboration(result) {
  const byLocator = new Map();

  for (const scannerName of SCANNER_ORDER) {
    for (const failure of result[scannerName]?.failures ?? []) {
      if (failure.isDuplicate) continue;
      const locator = normalizeFindingLocator(failure.xpath || failure.selector || failure.html);
      if (locator === "(no-locator)") continue;
      if (!byLocator.has(locator)) byLocator.set(locator, []);
      byLocator.get(locator).push({ scanner: scannerName, ref: failure });
    }
  }

  for (const issue of result.semantica11y?.issues ?? []) {
    const locator = normalizeFindingLocator(issue.element);
    if (locator === "(no-locator)" || locator === "document") continue;
    if (!byLocator.has(locator)) byLocator.set(locator, []);
    byLocator.get(locator).push({ scanner: "semantica11y", ref: issue });
  }

  for (const entries of byLocator.values()) {
    const scannersAtLocator = [...new Set(entries.map((e) => e.scanner))];
    if (scannersAtLocator.length < 2) continue;
    for (const { scanner, ref } of entries) {
      ref.corroboratedBy = scannersAtLocator.filter((name) => name !== scanner);
    }
  }
}

/**
 * Load a fingerprint store from a JSON file.
 * Returns an empty object if the file does not exist or cannot be parsed.
 *
 * @param {string} storePath - Absolute path to the JSON fingerprint file
 * @returns {object} Map of fingerprint hex → { firstSeenAt, lastSeenAt, issueNumber, scanTitle, url }
 */
export function loadFingerprintStore(storePath) {
  if (!existsSync(storePath)) return {};
  try {
    return JSON.parse(readFileSync(storePath, "utf8"));
  } catch {
    return {};
  }
}

/**
 * Annotate scan results with fingerprint data and update the store in-place.
 *
 * For every non-duplicate failure in every scanner result:
 *  - Compute a fingerprint from (finalUrl, locator, ruleKey).
 *  - If the fingerprint is new, record it with `firstSeenAt = scannedAt`.
 *  - Always update `lastSeenAt` on existing entries.
 *  - Attach `fingerprint` and `firstSeenAt` onto the failure object so they
 *    can be surfaced in reports.
 *
 * @param {object}   store    - Fingerprint store object (mutated in place)
 * @param {object[]} results  - Array of per-URL scan result objects
 * @param {object}   scanMeta - { scannedAt, issueNumber, scanTitle }
 */
/** Returns the origin ("https://example.gov") of a URL, or null if url is not a valid absolute URL. */
function safeOrigin(url) {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

function fingerprintOne(store, now, url, locator, ruleKey, scannerName, scanMeta, target) {
  const fp = computeFindingFingerprint(url, locator, ruleKey);

  if (!store[fp]) {
    store[fp] = {
      firstSeenAt: now,
      lastSeenAt: now,
      issueNumber: scanMeta.issueNumber ?? null,
      scanTitle: scanMeta.scanTitle ?? null,
      url,
      ruleKey,
      engine: scannerName
    };
  } else {
    store[fp].lastSeenAt = now;
    // Backfill engine/ruleKey fields if missing from older store entries
    if (!store[fp].engine) store[fp].engine = scannerName;
    if (!store[fp].ruleKey) store[fp].ruleKey = ruleKey;
  }

  target.fingerprint = fp;
  target.firstSeenAt = store[fp].firstSeenAt;
  target.patternId = computePatternId(locator, ruleKey);

  // Dual-write: the versioned, cross-project a11y/pattern/v1 /
  // a11y/occurrence/v1 fingerprints alongside the legacy fingerprint/
  // patternId above. See
  // https://mgifford.github.io/ACCESSIBILITY.md/examples/fingerprints/README.html
  // and ACCESSIBILITY_MIGRATION_PROFILES.md for why these use the scanned
  // site's own origin as target scope rather than the open-scans
  // repository — unlike the legacy patternId, this fixes the case where
  // two unrelated scanned sites share a coincidental locator+rule match.
  const siteOrigin = safeOrigin(url);
  const ruleId = String(target.actRuleId ?? target.rule ?? "unknown").trim().toLowerCase();
  const engineNamespace = scannerName;
  if (siteOrigin) {
    const a11yPattern = computeA11yPatternFingerprint(siteOrigin, engineNamespace, ruleId, locator);
    const a11yOccurrence = computeA11yOccurrenceFingerprint(a11yPattern.fingerprint, url, null);
    target.a11yPatternFingerprint = a11yPattern.fingerprint;
    target.a11yPatternDisplayId = a11yPattern.displayId;
    target.a11yOccurrenceFingerprint = a11yOccurrence.fingerprint;
    target.a11yOccurrenceDisplayId = a11yOccurrence.displayId;
  }
}

export function annotateWithFingerprints(store, results, scanMeta) {
  const now = scanMeta.scannedAt || new Date().toISOString();

  for (const result of results) {
    for (const scannerName of SCANNER_ORDER) {
      const scanner = result[scannerName];
      if (!scanner?.failures) continue;

      for (const failure of scanner.failures) {
        if (failure.isDuplicate) continue;

        const locator = normalizeFindingLocator(
          failure.xpath || failure.selector || failure.html
        );
        const ruleKey = normalizeRuleKey(failure);
        fingerprintOne(store, now, result.finalUrl, locator, ruleKey, scannerName, scanMeta, failure);
      }
    }

    // Semantica11y issues aren't in SCANNER_ORDER (different shape: `issues`,
    // not `failures`), but get the same fingerprint/pattern ID treatment so
    // they participate in change tracking and cross-signal corroboration.
    for (const issue of result.semantica11y?.issues ?? []) {
      const locator = normalizeFindingLocator(issue.element);
      const ruleKey = normalizeRuleKey(issue);
      fingerprintOne(store, now, result.finalUrl, locator, ruleKey, "semantica11y", scanMeta, issue);
    }

    // reflowRisk is a single page-level indicator (no element locator), so it
    // gets a fingerprint keyed on the URL and a fixed rule key rather than a
    // per-element locator — this only lets it participate in firstSeenAt/
    // lastSeenAt change tracking, not locator-based corroboration.
    if (result.reflowRisk?.executed && result.reflowRisk.result !== "passed") {
      fingerprintOne(store, now, result.finalUrl, "(page-level)", "rule:reflow-risk|light", "reflowRisk", scanMeta, result.reflowRisk);
    }
  }
}

/** Give review items the fingerprint they would have as a finding. */
export function annotateReviewItems(results) {
  for (const result of results) {
    for (const item of result.equalAccess?.reviewItems ?? []) {
      const locator = normalizeFindingLocator(item.xpath || item.html);
      item.fingerprint = computeFindingFingerprint(result.finalUrl, locator, normalizeRuleKey(item));
    }
  }
}

/**
 * Collect the set of all fingerprints present in a set of scan results.
 *
 * @param {object[]} results - Array of per-URL scan result objects
 * @returns {Set<string>} Set of fingerprint strings
 */
/**
 * Seed the fingerprint store from a previous report so change tracking has a
 * real baseline. Without this, every scan starts with an empty store and calls
 * every current finding "new".
 */
export function seedFingerprintStoreFromReport(store, report) {
  const scannedAt = report?.scannedAt ?? report?.generatedAt ?? null;
  for (const result of report?.results ?? []) {
    for (const scannerName of SCANNER_ORDER) {
      for (const failure of result?.[scannerName]?.failures ?? []) {
        if (!failure?.fingerprint || store[failure.fingerprint]) continue;
        store[failure.fingerprint] = {
          fingerprint: failure.fingerprint,
          firstSeenAt: failure.firstSeenAt ?? scannedAt,
          lastSeenAt: scannedAt,
          url: result.finalUrl ?? result.submittedUrl ?? null,
          ruleKey: failure.ruleId ?? failure.rule ?? null,
          engine: scannerName
        };
      }
    }
    for (const issue of result?.semantica11y?.issues ?? []) {
      if (!issue?.fingerprint || store[issue.fingerprint]) continue;
      store[issue.fingerprint] = {
        fingerprint: issue.fingerprint,
        firstSeenAt: issue.firstSeenAt ?? scannedAt,
        lastSeenAt: scannedAt,
        url: result.finalUrl ?? result.submittedUrl ?? null,
        ruleKey: issue.ruleId ?? issue.rule ?? null,
        engine: "semantica11y"
      };
    }
  }
  return store;
}

export function collectFingerprintsFromResults(results) {
  return collectFindingFingerprints(results);
}

/**
 * Build a change-tracking summary by comparing the fingerprint keys that
 * existed before a scan with those found in the current scan results.
 *
 * A fingerprint absent from the current scan is reported as "not observed",
 * not "resolved": absence from one scan does not by itself prove the
 * underlying barrier was fixed (the page could have failed to load, a rule
 * could have been disabled, or the element could have moved). See
 * https://mgifford.github.io/ACCESSIBILITY.md/examples/ACCESSIBILITY_FINDING_TRACKING.html#resolved.
 *
 * @param {Set<string>} prevKeys  - Fingerprint keys from the store before this scan
 * @param {Set<string>} currKeys  - Fingerprint keys collected from current scan results
 * @param {object}      store     - Updated fingerprint store (used to look up metadata)
 * @returns {{ newCount, notObservedCount, newIssues, notObservedIssues }}
 */
export function computeChangeTracking(prevKeys, currKeys, store) {
  const toEntry = (fp, includeLastSeen) => {
    const entry = store[fp];
    const base = { fingerprint: fp, url: entry?.url ?? null, ruleKey: entry?.ruleKey ?? null, engine: entry?.engine ?? null };
    return includeLastSeen ? { ...base, lastSeenAt: entry?.lastSeenAt ?? null } : base;
  };

  const newFps = [...currKeys].filter(fp => !prevKeys.has(fp));
  const notObservedFps = [...prevKeys].filter(fp => !currKeys.has(fp));
  return {
    newCount: newFps.length,
    notObservedCount: notObservedFps.length,
    newIssues: newFps.map(fp => toEntry(fp, false)),
    notObservedIssues: notObservedFps.map(fp => toEntry(fp, true))
  };
}

async function runAlfaAudit(url, captureEarl = false, signal = null) {
  const args = [
    alfaCliPath,
    "audit",
    "--format",
    "@siteimprove/alfa-formatter-earl",
    "--timeout",
    String(TIMEOUTS.ALFA_PAGE_TIMEOUT),
    url
  ];

  const run = await runCommand(process.execPath, args, TIMEOUTS.ALFA_COMMAND_TIMEOUT, { signal });
  const base = {
    executed: false,
    error: null,
    counts: {
      passed: 0,
      failed: 0,
      cantTell: 0,
      inapplicable: 0
    },
    failedRules: [],
    passedRules: [],
    failures: [],
    outcomeCount: 0
  };

  if (run.timedOut) {
    return {
      ...base,
      error: "ALFA audit timed out"
    };
  }

  if (run.code !== 0) {
    return {
      ...base,
      error: (run.stderr || "ALFA audit failed").trim()
    };
  }

  let parsed;
  try {
    parsed = JSON.parse(run.stdout);
  } catch {
    return {
      ...base,
      error: "ALFA output was not valid JSON"
    };
  }

  // ALFA's JSON formatter drops ancestors, so element targets lose their
  // document position and text-node targets (most contrast failures) carry no
  // locator at all. The EARL formatter emits an absolute XPath pointer for
  // every target, plus the expectation message.
  const earl = parseAlfaEarl(parsed);
  const failedRules = new Set(earl.failedRules.map(normalizeRuleReference));
  const passedRules = new Set(earl.passedRules.map(normalizeRuleReference));
  const counts = earl.counts;
  const failures = earl.failures.map((failure) => ({
    ...failure,
    originalRuleId: failure.rule,
    rule: normalizeRuleReference(failure.rule)
  }));

  const result = {
    executed: true,
    error: null,
    counts,
    failedRules: [...failedRules].sort(),
    passedRules: [...passedRules].sort(),
    failures,
    outcomeCount: earl.outcomeCount
  };
  if (captureEarl) {
    // Failures stay on the existing observation path. The other explicit
    // outcomes are only captured when the optional export asks for them.
    result[EARL_EXPLICIT_OUTCOMES] = (earl.outcomes ?? [])
      .filter((entry) => entry.outcome !== "failed")
      .map((entry) => ({ ...entry, rule: normalizeRuleReference(entry.rule) }));
  }
  return result;
}

/**
 * Detect which accessibility-related CSS media queries a page responds to.
 * Returns an object with boolean flags for each supported query.
 *
 * Queries detected:
 *  - darkMode:             prefers-color-scheme: dark
 *  - reducedMotion:        prefers-reduced-motion: reduce
 *  - highContrast:         prefers-contrast: more
 *  - forcedColors:         forced-colors: active
 *  - reducedTransparency:  prefers-reduced-transparency: reduce
 */
export async function detectMediaQuerySupport(page) {
  const support = {
    darkMode: false,
    reducedMotion: false,
    highContrast: false,
    forcedColors: false,
    reducedTransparency: false
  };

  try {
    // Check CSS stylesheets for each media query
    const cssMatches = await page.evaluate(() => {
      const queries = {
        darkMode: 'prefers-color-scheme: dark',
        reducedMotion: 'prefers-reduced-motion: reduce',
        highContrast: 'prefers-contrast: more',
        forcedColors: 'forced-colors: active',
        reducedTransparency: 'prefers-reduced-transparency: reduce'
      };
      const results = {};
      const sheets = Array.from(document.styleSheets);
      for (const [key, queryStr] of Object.entries(queries)) {
        results[key] = sheets.some(sheet => {
          try {
            return Array.from(sheet.cssRules).some(rule =>
              rule.media && rule.media.mediaText.includes(queryStr)
            );
          } catch {
            return false;
          }
        });
      }
      return results;
    });

    Object.assign(support, cssMatches);

    // Behavioral fallback for dark mode: emulate and check if background changes
    if (!support.darkMode) {
      const getBg = () => window.getComputedStyle(document.body).backgroundColor;
      const initialBg = await page.evaluate(getBg);
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.waitForTimeout(500);
      const darkBg = await page.evaluate(getBg);
      await page.emulateMedia({ colorScheme: 'light' });
      support.darkMode = initialBg !== darkBg;
    }
  } catch {
    // Return defaults (all false) on error
  }

  return support;
}

/**
 * runAxeAudit, runAccessLintAudit and runReflowRiskAudit each need a
 * Playwright browser for the same URL. By default every call launches and
 * closes its own (unchanged behaviour); a caller running more than one of
 * them for the same URL can pass `sharedBrowser` so they reuse a single
 * browser process instead of starting Chromium three times. The caller that
 * owns `sharedBrowser` is responsible for closing it — these functions never
 * close a browser they did not launch themselves.
 * @param {object} pw - the loaded playwright module
 * @param {object} scanContext
 * @param {import("playwright").Browser|null} [sharedBrowser]
 * @returns {Promise<{browser: import("playwright").Browser, ownsBrowser: boolean}>}
 */
async function acquireBrowser(pw, scanContext, sharedBrowser) {
  if (sharedBrowser) {
    return { browser: sharedBrowser, ownsBrowser: false };
  }
  const browserType = getPlaywrightBrowserType(pw, scanContext.browser);
  const localExecutable = resolvePlaywrightExecutable(scanContext.browser);
  const browser = await browserType.launch({
    headless: true,
    timeout: TIMEOUTS.PLAYWRIGHT_LAUNCH_TIMEOUT,
    ...(localExecutable ? { executablePath: localExecutable } : {})
  });
  return { browser, ownsBrowser: true };
}

export async function runAxeAudit(
  url,
  pageLoadDelayMs = 2000,
  scanContext = buildScanContext(),
  htmlSnapshot = null,
  sharedBrowser = null,
  captureEarl = false,
  captureUserPreferences = false
) {
  const base = createScannerBaseError(null);
  const timings = {
    navigationMs: 0,
    settleDelayMs: 0,
    auditMs: 0,
    totalMs: 0,
    loadedFromSnapshot: false
  };
  const started = Date.now();

  try {
    const { playwright: pw, axePlaywright: axe } = await loadAxeDependencies();

    if (!pw || !axe) {
      return {
        ...base,
        error: "Playwright or axe-core not available"
      };
    }

    // Acquire a browser (shared or freshly launched) with timeout
    let browser;
    let ownsBrowser;
    try {
      ({ browser, ownsBrowser } = await acquireBrowser(pw, scanContext, sharedBrowser));
    } catch (error) {
      return {
        ...base,
        error: `Playwright browser '${scanContext.browser}' could not be launched: ${error instanceof Error ? error.message : String(error)}`
      };
    }

    let context;
    try {
      context = await browser.newContext({
        viewport: scanContext.viewport,
        colorScheme: getRequestedColorScheme(scanContext)
      });
      const page = await context.newPage();
      await installTargetNavigationGuard(page, { initialUrl: url });
      const contrastStyleResponses = await watchContrastPreference(page);
      const styleSourceCapture = captureUserPreferences
        ? startUserPreferenceStyleSourceCapture(page)
        : null;
      const scriptSourceCapture = captureUserPreferences
        ? startUserPreferenceScriptSourceCapture(page)
        : null;
      let loadedFromSnapshot = false;
      let navigationResponse = null;
      const navigationStarted = Date.now();

      // Navigate to URL with timeout.
      // "load" waits for the window.onload event (all scripts and sub-resources have loaded),
      // which is more thorough than "domcontentloaded" for JS-rendered pages.
      try {
        navigationResponse = await page.goto(url, {
          waitUntil: "load",
          timeout: TIMEOUTS.BROWSER_NAV_TIMEOUT
        });
      } catch (error) {
        if (!htmlSnapshot || !isDownloadNavigationAbort(error)) {
          throw error;
        }

        loadedFromSnapshot = true;
        await page.setContent(injectBaseHref(htmlSnapshot, url), {
          waitUntil: "load",
          timeout: TIMEOUTS.BROWSER_NAV_TIMEOUT
        });
      }

      // Best-effort wait for network to become fully idle after the load event.
      // This handles JS-heavy pages that continue modifying the DOM via async requests.
      // We do not throw on timeout — some pages (analytics, WebSockets) never fully idle.
      await page.waitForLoadState("networkidle", { timeout: TIMEOUTS.NETWORK_IDLE_TIMEOUT })
        .catch((err) => console.error(`[axe] Network did not reach idle for ${url}: ${err.message}, proceeding`));

      // Wait for the page to fully settle after initial load
      // This helps with slow/dynamic sites that continue rendering after domcontentloaded
      if (pageLoadDelayMs > 0) {
        await page.waitForTimeout(pageLoadDelayMs);
      }

      timings.navigationMs = Date.now() - navigationStarted;
      timings.settleDelayMs = pageLoadDelayMs;
      timings.loadedFromSnapshot = loadedFromSnapshot;

      let userPreferenceEvidence = null;
      if (captureUserPreferences) {
        try {
          let capturedStyleSources = { documents: [], issues: [] };
          let capturedScriptSources = { documents: [], issues: [] };
          if (styleSourceCapture) {
            try {
              capturedStyleSources = await styleSourceCapture.finish();
            } catch (error) {
              capturedStyleSources = {
                documents: [],
                issues: [`Style source capture failed: ${error instanceof Error ? error.message : String(error)}`]
              };
            }
          }
          if (scriptSourceCapture) {
            try {
              capturedScriptSources = await scriptSourceCapture.finish();
            } catch (error) {
              capturedScriptSources = {
                documents: [],
                issues: [`Script source capture failed: ${error instanceof Error ? error.message : String(error)}`]
              };
            }
          }
          let browserVersion = "unknown";
          try {
            browserVersion = browser.version() || "unknown";
          } catch {
            browserVersion = "unknown";
          }
          userPreferenceEvidence = await collectUserPreferenceEvidenceFromPage(page, {
            pageUrl: page.url() || url,
            browser: scanContext.browser,
            browserVersion,
            viewport: scanContext.viewport,
            requestHeaders: navigationResponse?.request?.()?.headers?.() ?? {},
            responseHeaders: navigationResponse?.headers?.() ?? {},
            styleSourceDocuments: capturedStyleSources.documents,
            styleSourceIssues: capturedStyleSources.issues,
            scriptSourceDocuments: capturedScriptSources.documents,
            scriptSourceIssues: capturedScriptSources.issues,
            // This is the colour-scheme state of the initial page context,
            // before the legacy dark-mode emulation below changes the page.
            requestedPreferenceProfile:
              scanContext.colorScheme === "dark" ? "color-scheme:dark" : "color-scheme:light",
            generatedAt: new Date().toISOString(),
            provenance: "existing-navigation-passive-inspection"
          });
        } catch (error) {
          // Optional evidence must never turn a valid accessibility audit into
          // a failed page. The collection will list this page as not collected.
          console.error(
            `[user-preferences] passive capture failed for ${url}: ${error instanceof Error ? error.message : String(error)}`
          );
        }
      }

      const mediaQuerySupport = await detectMediaQuerySupport(page);
      const contrastPreference = {
        ...(await detectContrastPreference(page, contrastStyleResponses)),
        text: []
      };
      const darkSupported = mediaQuerySupport.darkMode;
      const modesToRun = getModesToRun(scanContext, darkSupported);

      const allResults = {
        failedRules: new Set(),
        passedRules: new Set(),
        counts: { passed: 0, failed: 0, cantTell: 0, inapplicable: 0 },
        failures: [],
        ...(captureEarl ? { explicitOutcomes: [] } : {})
      };
      const auditStarted = Date.now();

      for (const mode of modesToRun) {
        await page.emulateMedia({ colorScheme: mode });
        // Give time for layout/styles to settle
        await page.waitForTimeout(500);

        const { AxeBuilder } = axe;
        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa", "best-practice"])
          .analyze();

        // Process violations (failures)
        for (const violation of results.violations || []) {
          allResults.counts.failed += violation.nodes?.length || 0;
          allResults.failedRules.add(violation.id);
          const wcagSc = (violation.tags || []).filter((tag) => /^wcag\d+/i.test(tag));

          for (const node of violation.nodes || []) {
            // Collect related node paths from axe check results
            const relatedPaths = [];
            for (const checks of [node.any || [], node.all || [], node.none || []]) {
              for (const check of checks) {
                for (const relNode of check.relatedNodes || []) {
                  const relPath = relNode.target?.[0] || null;
                  if (relPath && !relatedPaths.includes(relPath)) {
                    relatedPaths.push(relPath);
                  }
                }
              }
            }
            const targetPath = Array.isArray(node.target) ? node.target : [];
            allResults.failures.push({
              rule: violation.id,
              originalRuleId: violation.id,
              ruleUrl: violation.helpUrl,
              impact: violation.impact,
              wcagSc,
              xpath: targetPath[0] || null,
              // axe returns ["iframe", "#button"] for nodes inside a frame.
              // The first entry resolves to the frame element in this document;
              // the rest identify the element inside the nested document, which
              // the top-level DOM index cannot resolve.
              framePath: targetPath.length > 1 ? targetPath : null,
              html: node.html || null,
              message: violation.help || null,
              fixSummary: node.failureSummary || null,
              relatedPaths: relatedPaths.length > 0 ? relatedPaths : null,
              colorScheme: mode
            });
          }
        }

        contrastPreference.text.push(measureTextBelowAaa(results.passes, mode));

        // Process passes
        for (const pass of results.passes || []) {
          allResults.counts.passed += pass.nodes?.length || 0;
          allResults.passedRules.add(pass.id);
          if (captureEarl) {
            for (const node of pass.nodes || []) {
              const targetPath = Array.isArray(node.target) ? node.target : [];
              allResults.explicitOutcomes.push({
                outcome: "passed",
                rule: pass.id,
                xpath: targetPath[0] || null,
                framePath: targetPath.length > 1 ? targetPath : null,
                message: pass.help || null,
                ruleUrl: pass.helpUrl || null,
                colorScheme: mode,
                standardsReferences: (pass.tags || []).filter((tag) => /^wcag\d+/i.test(tag))
              });
            }
          }
        }

        // Process incomplete (cantTell)
        for (const incomplete of results.incomplete || []) {
          allResults.counts.cantTell += incomplete.nodes?.length || 0;
          if (captureEarl) {
            for (const node of incomplete.nodes || []) {
              const targetPath = Array.isArray(node.target) ? node.target : [];
              allResults.explicitOutcomes.push({
                outcome: "cantTell",
                rule: incomplete.id,
                xpath: targetPath[0] || null,
                framePath: targetPath.length > 1 ? targetPath : null,
                message: incomplete.help || null,
                ruleUrl: incomplete.helpUrl || null,
                colorScheme: mode,
                standardsReferences: (incomplete.tags || []).filter((tag) => /^wcag\d+/i.test(tag))
              });
            }
          }
        }

        // Process inapplicable
        for (const inapplicable of results.inapplicable || []) {
          allResults.counts.inapplicable += 1;
          if (captureEarl) {
            allResults.explicitOutcomes.push({
              outcome: "inapplicable",
              rule: inapplicable.id,
              xpath: null,
              message: inapplicable.help || null,
              ruleUrl: inapplicable.helpUrl || null,
              colorScheme: mode,
              standardsReferences: (inapplicable.tags || []).filter((tag) => /^wcag\d+/i.test(tag))
            });
          }
        }
      }

      timings.auditMs = Date.now() - auditStarted;
      timings.totalMs = Date.now() - started;

      // Captured for Semantica11y (runs against this HTML with no browser
      // of its own — see runSemantica11yAudit below).
      const renderedHtml = await page.content().catch(() => null);

      await context.close();
      if (ownsBrowser) {
        await browser.close();
      }

      const axeResult = {
        executed: true,
        error: null,
        counts: allResults.counts,
        failedRules: [...allResults.failedRules].sort(),
        passedRules: [...allResults.passedRules].sort(),
        failures: allResults.failures,
        renderedHtml,
        outcomeCount: allResults.counts.passed + allResults.counts.failed + allResults.counts.cantTell + allResults.counts.inapplicable,
        darkModeScanned: modesToRun.includes("dark"),
        requestedColorScheme: scanContext.colorScheme,
        scanContext,
        mediaQuerySupport,
        contrastPreference,
        snapshotFallbackUsed: loadedFromSnapshot,
        timings
      };
      if (captureEarl) axeResult[EARL_EXPLICIT_OUTCOMES] = allResults.explicitOutcomes;
      if (captureUserPreferences) axeResult[USER_PREFERENCE_PAGE_EVIDENCE] = userPreferenceEvidence;
      return axeResult;
    } catch (error) {
      if (ownsBrowser) {
        await browser.close();
      } else {
        await context.close().catch(() => {});
      }
      throw error;
    }
  } catch (error) {
    return {
      ...base,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

// Reflow risk (WCAG 1.4.10): resizes to 320 CSS px and checks for horizontal
// overflow. See scanner/reflow-risk.mjs for the check itself and
// examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md (mgifford/ACCESSIBILITY.md)
// for why this is an indicator, not a conformance verdict.
export async function runReflowRiskAudit(url, scanContext = buildScanContext(), sharedBrowser = null) {
  const base = createReflowRiskBaseError(null);

  try {
    const { playwright: pw } = await loadAxeDependencies();

    if (!pw) {
      return { ...base, error: "Playwright not available" };
    }

    let browser;
    let ownsBrowser;
    try {
      ({ browser, ownsBrowser } = await acquireBrowser(pw, scanContext, sharedBrowser));
    } catch (error) {
      return {
        ...base,
        error: `Playwright browser '${scanContext.browser}' could not be launched: ${error instanceof Error ? error.message : String(error)}`
      };
    }

    // This check resizes the viewport to 320px, which would corrupt a page
    // another engine is still using. A fresh context isolates that resize
    // even when `browser` is shared, so only this context/page is closed
    // below rather than the whole (possibly shared) browser.
    let context;
    try {
      context = await browser.newContext();
      const page = await context.newPage();
      await installTargetNavigationGuard(page, { initialUrl: url });
      try {
        await page.goto(url, {
          waitUntil: "load",
          timeout: TIMEOUTS.BROWSER_NAV_TIMEOUT
        });
      } catch (error) {
        await context.close();
        return { ...base, error: error instanceof Error ? error.message : String(error) };
      }

      const check = await runReflowRisk(page, TIMEOUTS.BROWSER_NAV_TIMEOUT, {
        waitForNetworkIdleMs: TIMEOUTS.NETWORK_IDLE_TIMEOUT
      });
      await context.close();
      if (ownsBrowser) {
        await browser.close();
      }

      if (!check) {
        return { ...base, error: "Reflow risk check did not return a result" };
      }

      return {
        executed: true,
        result: check.result,
        description: check.description,
        overflowAmountPx: check.measurements?.overflowAmountPx ?? null,
        helpUrl: check.helpUrl,
        error: null
      };
    } catch (error) {
      if (ownsBrowser) {
        await browser.close();
      } else {
        await context.close().catch(() => {});
      }
      throw error;
    }
  } catch (error) {
    return { ...base, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function runAccessLintAudit(url, pageLoadDelayMs = 2000, scanContext = buildScanContext(), sharedBrowser = null) {
  const base = createScannerBaseError(null);
  const timings = {
    navigationMs: 0,
    settleDelayMs: 0,
    auditMs: 0,
    totalMs: 0
  };
  const started = Date.now();

  try {
    const { playwright: pw } = await loadAxeDependencies();
    if (!pw) {
      return {
        ...base,
        error: "Playwright not available for AccessLint"
      };
    }

    let browser;
    let ownsBrowser;
    try {
      ({ browser, ownsBrowser } = await acquireBrowser(pw, scanContext, sharedBrowser));
    } catch (error) {
      return {
        ...base,
        error: `Playwright browser '${scanContext.browser}' could not be launched: ${error instanceof Error ? error.message : String(error)}`
      };
    }

    let context;
    try {
      context = await browser.newContext({
        viewport: scanContext.viewport,
        colorScheme: getRequestedColorScheme(scanContext)
      });
      const page = await context.newPage();
      await installTargetNavigationGuard(page, { initialUrl: url });
      const navigationStarted = Date.now();
      // "load" waits for window.onload (all scripts and sub-resources loaded),
      // more thorough than "domcontentloaded" for JS-rendered pages.
      await page.goto(url, {
        waitUntil: "load",
        timeout: TIMEOUTS.BROWSER_NAV_TIMEOUT
      });

      // Best-effort wait for network idle after load; do not fail on timeout.
      await page.waitForLoadState("networkidle", { timeout: TIMEOUTS.NETWORK_IDLE_TIMEOUT })
        .catch((err) => console.error(`[accesslint] Network did not reach idle for ${url}: ${err.message}, proceeding`));

      // Wait for the page to fully settle after initial load
      if (pageLoadDelayMs > 0) {
        await page.waitForTimeout(pageLoadDelayMs);
      }

      timings.navigationMs = Date.now() - navigationStarted;
      timings.settleDelayMs = pageLoadDelayMs;

      await page.addScriptTag({ path: accessLintIifePath });

      const mediaQuerySupport = await detectMediaQuerySupport(page);
      const modesToRun = getModesToRun(scanContext, mediaQuerySupport.darkMode);
      const allResults = {
        counts: {
          passed: 0,
          failed: 0,
          cantTell: 0,
          inapplicable: 0
        },
        failedRules: new Set(),
        failures: [],
        outcomeCount: 0
      };
      const auditStarted = Date.now();

      for (const mode of modesToRun) {
        await page.emulateMedia({ colorScheme: mode });
        await page.waitForTimeout(500);

        const audit = await page.evaluate(() => {
          const runner = globalThis.AccessLint;
          if (!runner || typeof runner.runAudit !== "function") {
            return { violations: [], ruleCount: 0 };
          }
          return runner.runAudit(document);
        });

        const violations = Array.isArray(audit?.violations) ? audit.violations : [];
        const ruleCount = Number(audit?.ruleCount ?? 0);
        allResults.counts.passed += Math.max(ruleCount - violations.length, 0);
        allResults.counts.failed += violations.length;
        allResults.outcomeCount += ruleCount || violations.length;

        for (const violation of violations) {
          const rule = String(violation?.ruleId ?? "unknown-rule");
          allResults.failedRules.add(rule);
          const ruleInfo = getRuleMetadata("axe", rule);
          const wcagSc = ruleInfo.wcagCriteria.map(sc => `wcag${sc.replace(/\./g, "")}`);
          allResults.failures.push({
            rule,
            wcagSc: wcagSc.length > 0 ? wcagSc : undefined,
            xpath: violation?.selector ?? null,
            selector: violation?.selector ?? null,
            html: violation?.html ?? null,
            impact: violation?.impact ?? null,
            message: violation?.message ?? null,
            colorScheme: mode
          });
        }
      }

        timings.auditMs = Date.now() - auditStarted;
        timings.totalMs = Date.now() - started;

      await context.close();
      if (ownsBrowser) {
        await browser.close();
      }

      return {
        executed: true,
        error: null,
        counts: allResults.counts,
        failedRules: [...allResults.failedRules].sort(),
        passedRules: [],
        failures: allResults.failures,
        outcomeCount: allResults.outcomeCount,
        uniqueFailedCount: allResults.failures.length,
        duplicateFailedCount: 0,
        timings
      };
    } catch (error) {
      if (ownsBrowser) {
        await browser.close();
      } else {
        await context.close().catch(() => {});
      }
      throw error;
    }
  } catch (error) {
    return {
      ...base,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

/**
 * Equal Access reports the DOM path as path.dom; older/alternate payloads may
 * use path.xpath. Keep both so a usable locator is not discarded.
 * @param {object} issue
 * @returns {string|null}
 */
export function extractEqualAccessXPath(issue) {
  return issue?.path?.dom || issue?.path?.xpath || issue?.xpath || null;
}

/**
 * Map one Equal Access result row to an explicit EARL-compatible outcome.
 * Only the rows the adapter can actually name are captured. Recommendation
 * rows are advisory and deliberately return null rather than being coerced
 * into a pass or failure.
 *
 * @param {object} issue
 * @returns {"passed"|"cantTell"|"inapplicable"|null}
 */
export function classifyEqualAccessExplicitOutcome(issue) {
  const level = String(issue?.level ?? "").toLowerCase();
  const policy = String(issue?.value?.[0] ?? "").toUpperCase();
  const confidence = String(issue?.value?.[1] ?? "").toUpperCase();
  // Recommendations/information are advisory, regardless of their confidence
  // label. They are not converted into an EARL pass or failure.
  if (level === "recommendation" || level === "potentialrecommendation"
    || policy === "RECOMMENDATION" || policy === "INFORMATION") return null;
  if (issue?.ignored === true || level === "ignored") return "inapplicable";
  if (level === "pass" || confidence === "PASS") return "passed";
  if (level === "potentialviolation" || level === "manual"
    || confidence === "POTENTIAL" || confidence === "MANUAL") return "cantTell";
  return null;
}

/**
 * Native outcome of a row under the VIOLATION policy. Equal Access
 * files potential violations and manual checks under the VIOLATION policy, so
 * the row needs its own level kept to stay distinguishable from a failure.
 *
 * @param {object} issue
 * @returns {string} the native level for review items, otherwise "failed"
 */
export function equalAccessNativeOutcome(issue) {
  if (classifyEqualAccessExplicitOutcome(issue) !== "cantTell") return "failed";
  const manual = String(issue?.level ?? "").toLowerCase() === "manual"
    || String(issue?.value?.[1] ?? "").toUpperCase() === "MANUAL";
  return manual ? "manual" : "potentialviolation";
}

/**
 * Turn one Equal Access report into the stored engine result.
 *
 * Equal Access files potential violations and manual checks under the VIOLATION
 * policy. Those need a person to decide, so they are kept as reviewItems and
 * counted as cantTell. They are not failures.
 *
 * @param {object} report - accessibility-checker report
 * @param {{captureEarl?: boolean}} [options]
 * @returns {object}
 */
export function buildEqualAccessResult(report, { captureEarl = false } = {}) {
  const issues = Array.isArray(report?.results) ? report.results : [];
  const failures = [];
  const reviewItems = [];
  const failedSet = new Set();

  for (const issue of issues) {
    const policy = String(issue?.value?.[0] ?? "").toUpperCase();
    const confidence = String(issue?.value?.[1] ?? "").toUpperCase();
    if (policy !== "VIOLATION" && confidence !== "FAIL") continue;
    const nativeOutcome = equalAccessNativeOutcome(issue);
    const entry = {
      rule: String(issue?.ruleId ?? "unknown-rule"),
      xpath: extractEqualAccessXPath(issue),
      html: issue?.snippet || null,
      message: issue?.message || null,
      nativeOutcome
    };
    if (nativeOutcome === "failed") {
      failures.push(entry);
      failedSet.add(issue);
    } else {
      reviewItems.push(entry);
    }
  }

  const summaryCounts = report?.summary?.counts || {};
  const equalAccessResult = {
    executed: true,
    error: null,
    counts: {
      passed: Number(summaryCounts.pass ?? 0),
      failed: failures.length,
      cantTell: Number(summaryCounts.potentialviolation ?? 0) + Number(summaryCounts.manual ?? 0),
      inapplicable: Number(summaryCounts.ignored ?? 0)
    },
    failurePolicy: EQUAL_ACCESS_FAILURE_POLICY,
    failedRules: [...new Set(failures.map((failure) => failure.rule))].sort(),
    passedRules: [],
    failures,
    reviewItems,
    outcomeCount: Number(report?.numExecuted ?? failures.length),
    uniqueFailedCount: failures.length,
    duplicateFailedCount: 0
  };

  if (captureEarl) {
    // Recommendations are advisory, not an EARL pass/fail outcome, so the
    // classifier returns null for them. The colour scheme comes from the
    // result's scan context when outcomes are collected.
    equalAccessResult[EARL_EXPLICIT_OUTCOMES] = issues.flatMap((issue) => {
      const outcome = failedSet.has(issue) ? null : classifyEqualAccessExplicitOutcome(issue);
      return outcome ? [{
        outcome,
        rule: String(issue?.ruleId ?? "unknown-rule"),
        xpath: extractEqualAccessXPath(issue),
        message: issue?.message || null,
        ruleUrl: issue?.ruleUrl || null,
        standardsReferences: []
      }] : [];
    });
  }
  return equalAccessResult;
}

async function runEqualAccessAudit(url, captureEarl = false, signal = null) {
  const base = createScannerBaseError(null);

  try {
    const checker = await loadEqualAccessChecker();
    if (!checker?.getCompliance) {
      return {
        ...base,
        error: "accessibility-checker module not available"
      };
    }

    // Wrap the actual scanning with retry logic for navigation errors
    const scanResult = await retryOnNavigationError(async () => {
      return await checker.getCompliance(url, `scan-${Date.now()}`);
    }, undefined, undefined, signal);

    return buildEqualAccessResult(scanResult?.report, { captureEarl });
  } catch (error) {
    // Check if this is a navigation error that exhausted retries
    const errorMessage = error instanceof Error ? error.message : String(error);
    const isNavError = isNavigationError(error);
    
    return {
      ...base,
      error: isNavError 
        ? `Navigation error (page may have redirected or closed): ${errorMessage}`
        : errorMessage
    };
  }
  // NOTE: We don't close the checker here because:
  // 1. It's a singleton that's reused across URLs for better performance
  // 2. Closing after timeouts causes "Protocol error: Connection closed" when pages are already detached
  // Final cleanup happens once in main() after all scans complete.
}

async function runQualWebAudit(url) {
  const base = createScannerBaseError(null);

  // QualWeb requires a browser instance to be managed, so we create a new instance per URL
  let qualweb = null;

  try {
    const { qualWebCore: QualWeb, qualWebActRules: ACTRules } = await loadQualWeb();

    if (!QualWeb || !ACTRules) {
      return {
        ...base,
        error: "QualWeb not available"
      };
    }

    // Wrap QualWeb scan with retry logic for navigation errors
    const scanResult = await retryOnNavigationError(async () => {
      // Initialize QualWeb instance
      qualweb = new QualWeb({
        adBlock: false,
        stealth: false
      });

      // Start QualWeb with puppeteer configuration
      // maxConcurrency is set to 1 by default for safety as QualWeb creates isolated browser instances
      // Can be increased via QUALWEB_MAX_CONCURRENCY env var for better performance
      const maxConcurrency = parseInt(process.env.QUALWEB_MAX_CONCURRENCY || "1", 10);
      await qualweb.start(
        {
          maxConcurrency,
          timeout: TIMEOUTS.BROWSER_NAV_TIMEOUT,
          monitor: false,
          // Wait for network to be mostly idle to reduce navigation races
          waitUntil: ['networkidle2']
        },
        {
          headless: true,
          args: []
        }
      );

      // Create ACT Rules module instance
      const actRulesModule = new ACTRules();

      // Run evaluation
      const reports = await qualweb.evaluate({
        url,
        modules: [actRulesModule],
        // Wait for network to be mostly idle before evaluation
        waitUntil: ['networkidle2']
      });

      // Stop QualWeb instance
      await qualweb.stop();
      qualweb = null; // Clear reference to prevent double cleanup in error handler
      
      return reports;
    });

    // Extract report for this URL
    const report = scanResult?.[url];

    if (!report) {
      return {
        ...base,
        error: "QualWeb evaluation returned no report"
      };
    }

    // Process ACT Rules results
    const actResults = report.modules?.["act-rules"];
    const assertions = actResults?.assertions || {};

    const failedRules = new Set();
    const passedRules = new Set();
    const failures = [];
    const counts = {
      passed: 0,
      failed: 0,
      cantTell: 0,
      inapplicable: 0
    };

    // Process each assertion
    for (const [ruleId, assertion] of Object.entries(assertions)) {
      const metadata = assertion.metadata || {};
      const results = assertion.results || [];

      for (const result of results) {
        const verdict = result.verdict;

        if (verdict === "passed") {
          counts.passed++;
          passedRules.add(ruleId);
        } else if (verdict === "failed") {
          counts.failed++;
          failedRules.add(ruleId);

          // Capture failure details
          failures.push({
            rule: ruleId,
            ruleUrl: metadata.url || null,
            description: metadata.description || null,
            xpath: result.location?.xpath || null,
            selector: result.location?.selector || null,
            html: result.htmlCode || result.pointer || null,
            message: result.description || metadata.description || null
          });
        } else if (verdict === "warning" || verdict === "cantTell") {
          counts.cantTell++;
        } else if (verdict === "inapplicable") {
          counts.inapplicable++;
        }
      }
    }

    return {
      executed: true,
      error: null,
      counts,
      failedRules: [...failedRules].sort(),
      passedRules: [...passedRules].sort(),
      failures,
      outcomeCount: counts.passed + counts.failed + counts.cantTell + counts.inapplicable
    };
  } catch (error) {
    // Make sure to clean up if there's an error
    if (qualweb) {
      try {
        await qualweb.stop();
      } catch {
        // Ignore cleanup errors
      }
    }

    // Check if this is a navigation error that exhausted retries
    const errorMessage = error instanceof Error ? error.message : String(error);
    const isNavError = isNavigationError(error);

    return {
      ...base,
      error: isNavError 
        ? `Navigation error (page may have redirected or closed): ${errorMessage}`
        : errorMessage
    };
  }
}

function extractHtmlTitle(html) {
  const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  return match ? match[1].trim() : null;
}

/**
 * Normalize title for duplicate detection
 * - Unicode normalization
 * - Trim leading/trailing whitespace  
 * - Collapse repeated internal whitespace
 * @param {string|null|undefined} title - Raw title value
 * @returns {string} Normalized title for comparison
 */
export function normalizeTitle(title) {
  if (!title) return "";
  // Unicode NFC normalization for consistency
  let normalized = title.normalize('NFC');
  // Trim and collapse whitespace
  normalized = normalized.trim().replace(/\s+/g, " ");
  return normalized;
}

/**
 * Analyze page titles across all results for duplicates
 * @param {object[]} results - Array of scan results
 * @returns {Array<{title: string, originalTitle: string, urls: string[], finalUrls: string[], count: number}>} Duplicate title groups, each covering 2+ distinct final URLs
 */
export function analyzeDuplicateTitles(results) {
  const titleGroups = new Map();
  const duplicates = [];

  for (const result of results) {
    const title = result.pageTitle || "";
    if (!title) continue;

    const normalizedTitle = normalizeTitle(title);
    if (!normalizedTitle) continue;

    const key = normalizedTitle;
    if (!titleGroups.has(key)) {
      titleGroups.set(key, {
        title: normalizedTitle,
        originalTitle: title,
        urls: [],
        finalUrls: new Set()
      });
    }

    const group = titleGroups.get(key);
    group.urls.push(result.submittedUrl);
    if (result.finalUrl) {
      group.finalUrls.add(result.finalUrl);
    }
  }

  // Filter to groups with 2+ distinct URLs
  for (const group of titleGroups.values()) {
    if (group.finalUrls.size >= 2) {
      duplicates.push({
        title: group.title,
        originalTitle: group.originalTitle,
        urls: group.urls,
        finalUrls: Array.from(group.finalUrls),
        count: group.finalUrls.size
      });
    }
  }

  return duplicates.sort((a, b) => {
    // Sort by duplicate count (desc), then by title (asc)
    if (b.count !== a.count) return b.count - a.count;
    return a.title.localeCompare(b.title);
  });
}

async function scanOneUrl(
  target,
  engines = ["all"],
  pageLoadDelayMs = 2000,
  rawScanContext = {},
  scope = null,
  options = {}
) {
  const started = Date.now();
  const scanContext = buildScanContext(rawScanContext);
  const heartbeat = setInterval(() => {
    const elapsedSec = Math.floor((Date.now() - started) / 1000);
    console.error(`[heartbeat] Scanning ${target.submittedUrl} (${elapsedSec}s elapsed)`);
  }, 30000);

  // Determine which scanners to run. A targeted retry executes only the
  // engines named in retryKeys; the rest are merged from the preserved result.
  let scannersToRun = options.scannersToRun ?? determineScannersToRun(engines);
  let retryKeys = new Set(options.retryKeys ?? []);
  const preserved = options.preservedResult ?? null;
  const allEngineKeys = options.allEngineKeys ?? requestedEngineKeys(engines);
  const captureEarl = options.captureEarl === true;
  const captureUserPreferences = options.captureUserPreferenceEvidence === true;
  let shouldRunReflow = !preserved || retryKeys.has("reflowRisk");
  let shouldRunSemantica11y = !preserved || retryKeys.has("semantica11y");

  // Aborted when the time limit is reached. Promise.race only stops waiting; without this the
  // scan carries on in the background. It then competes with the retry, and an Equal Access scan
  // that starts after its browser pool was closed opens a browser that nothing closes (#546).
  const abandon = new AbortController();
  const runEngine = (audit) => {
    abandon.signal.throwIfAborted();
    return audit();
  };

  // Create a promise that rejects on per-URL timeout
  let urlTimer;
  const timeoutPromise = new Promise((_, reject) => {
    urlTimer = setTimeout(() => {
      reject(new Error(`URL scan exceeded ${TIMEOUTS.PER_URL_TIMEOUT / 1000}s timeout`));
    }, TIMEOUTS.PER_URL_TIMEOUT);
  });

  // Wrap the actual scan logic in a race against the timeout
  const scanPromise = (async () => {
    try {
      const fetchStarted = Date.now();
      const response = await fetchWithValidatedRedirects(target.normalizedUrl, {
        headers: {
          "user-agent": "alfa-scan-bot/0.1"
        },
        signal: createTimeoutSignal(TIMEOUTS.FETCH_TIMEOUT)
      });

      const fetchMs = Date.now() - fetchStarted;

      const finalUrl = response.url;
      let contentFingerprint = null;

      // A discovered URL that redirects into another website would otherwise be
      // scanned under this audit. Stop before any engine runs and record the
      // exclusion as terminal rather than retryable.
      if (scope && !isUrlInScope(finalUrl, scope)) {
        const error = new Error(`redirected outside the audit scope (${finalUrl})`);
        error.code = "OUT_OF_SCOPE";
        error.finalUrl = finalUrl;
        throw error;
      }

      const contentType = response.headers.get("content-type") || "";
      let pageTitle = null;

      if (contentType.includes("text/html")) {
        const html = await response.text();
        pageTitle = extractHtmlTitle(html);
        contentFingerprint = createHash("sha256").update(html).digest("hex");
      }

      // Engine results from different page content must not be merged as if
      // they were comparable. If the content changed since the preserved
      // result, re-run every requested engine instead of only the failures.
      if (
        preserved?.contentFingerprint &&
        contentFingerprint &&
        preserved.contentFingerprint !== contentFingerprint
      ) {
        console.error(
          `[resume] content changed for ${finalUrl}; re-running all engines instead of merging stale evidence`
        );
        scannersToRun = determineScannersToRun(engines);
        retryKeys = new Set([...allEngineKeys, ...PAGE_INDICATOR_KEYS]);
        shouldRunReflow = true;
        shouldRunSemantica11y = true;
      }

      // Skip browser-based scanners for non-HTML content (e.g., PDFs, images).
      // Browser-based scanners attempt to navigate to the URL; non-HTML resources
      // cause Chrome to repeatedly emit net::ERR_ABORTED, leading to memory exhaustion.
      // An empty/unknown content type is treated as potentially HTML to preserve
      // existing behaviour for servers that omit the Content-Type header.
      const contentTypeLower = contentType.toLowerCase();
      const isDefinitelyNotHtml = contentType !== "" &&
        !contentTypeLower.includes("text/html") &&
        !contentTypeLower.includes("application/xhtml");

      const browserSkipReason = isDefinitelyNotHtml
        ? `Skipped (non-HTML content type: ${contentType.split(";")[0].trim()})`
        : null;

      // axe, accesslint and reflow-risk are all plain Playwright audits of
      // the same finalUrl. Launching Chromium is the expensive, redundant
      // part (each would otherwise start its own browser process to render
      // the identical page); share one browser process across them here.
      // Each still opens its own context/page and navigates independently,
      // so reflow-risk's destructive 320px viewport resize cannot leak into
      // axe's or accesslint's results (see runReflowRiskAudit).
      const needsSharedBrowser = !browserSkipReason &&
        (scannersToRun.runAxe || scannersToRun.runAccesslint);
      let sharedPlaywrightBrowser = null;
      if (needsSharedBrowser) {
        try {
          const { playwright: pw } = await loadAxeDependencies();
          if (pw) {
            const browserType = getPlaywrightBrowserType(pw, scanContext.browser);
            const localExecutable = resolvePlaywrightExecutable(scanContext.browser);
            sharedPlaywrightBrowser = await browserType.launch({
              headless: true,
              timeout: TIMEOUTS.PLAYWRIGHT_LAUNCH_TIMEOUT,
              ...(localExecutable ? { executablePath: localExecutable } : {})
            });
            const closeShared = () => sharedPlaywrightBrowser.close().catch(() => {});
            if (abandon.signal.aborted) await closeShared();
            else abandon.signal.addEventListener("abort", closeShared, { once: true });
          }
        } catch {
          // Fall through with sharedPlaywrightBrowser = null; each audit
          // below launches its own browser and reports its own error.
          sharedPlaywrightBrowser = null;
        }
      }

      // Run only the selected scanners
      const axe = browserSkipReason
        ? createScannerBaseError(browserSkipReason)
        : scannersToRun.runAxe
          ? await runEngine(() => runAxeAudit(finalUrl, pageLoadDelayMs, scanContext, null, sharedPlaywrightBrowser, captureEarl, captureUserPreferences))
          : createScannerBaseError("Skipped (not requested)");
      const alfa = scannersToRun.runAlfa
        ? await runEngine(() => runAlfaAudit(finalUrl, captureEarl, abandon.signal))
        : createScannerBaseError("Skipped (not requested)");
      const equalAccess = browserSkipReason
        ? createScannerBaseError(browserSkipReason)
        : scannersToRun.runEqualAccess
          ? await runEngine(() => runEqualAccessAudit(finalUrl, captureEarl, abandon.signal))
          : createScannerBaseError("Skipped (not requested)");
      const accesslint = browserSkipReason
        ? createScannerBaseError(browserSkipReason)
        : scannersToRun.runAccesslint
          ? await runEngine(() => runAccessLintAudit(finalUrl, pageLoadDelayMs, scanContext, sharedPlaywrightBrowser))
          : createScannerBaseError("Skipped (not requested)");
      const sa11y = browserSkipReason
        ? createScannerBaseError(browserSkipReason)
        : scannersToRun.runSa11y
          ? await runEngine(() => runSa11yAudit(finalUrl, { pageLoadDelayMs, scanContext, captureExplicitOutcomes: captureEarl }))
          : createScannerBaseError("Skipped (not requested)");
      const qualweb = browserSkipReason
        ? createScannerBaseError(browserSkipReason)
        : scannersToRun.runQualWeb
          ? await runEngine(() => runQualWebAudit(finalUrl))
          : createScannerBaseError("Skipped (not requested)");
      // Reflow risk always runs for HTML content — it's a lightweight
      // indicator, not an opt-in rule engine (see determineScannersToRun).
      const reflowRisk = !shouldRunReflow
        ? createReflowRiskBaseError("Skipped (not requested)")
        : browserSkipReason
          ? createReflowRiskBaseError(browserSkipReason)
          : await runEngine(() => runReflowRiskAudit(finalUrl, scanContext, sharedPlaywrightBrowser));

      if (sharedPlaywrightBrowser) {
        await sharedPlaywrightBrowser.close().catch(() => {});
      }
      // Semantica11y always runs for HTML content too — it reuses the HTML
      // axe already rendered, so it costs no extra browser launch.
      const semantica11y = !shouldRunSemantica11y
        ? createSemantica11yBaseError("Skipped (not requested)")
        : browserSkipReason
          ? createSemantica11yBaseError(browserSkipReason)
          : await runSemantica11yAudit(
            axe.renderedHtml ?? preserved?.axe?.renderedHtml ?? null,
            finalUrl
          );

        const pageNavigationMs = Math.max(
          axe.timings?.navigationMs ?? 0,
          accesslint.timings?.navigationMs ?? 0
        );

      const result = {
        submittedUrl: target.submittedUrl,
        finalUrl,
        redirected: finalUrl !== target.normalizedUrl,
        statusCode: response.status,
        ok: response.ok,
        contentType,
        pageTitle,
        contentFingerprint,
        elapsedMs: Date.now() - started,
        error: null,
        scanContext,
        alfa,
        axe,
        equalAccess,
        accesslint,
        sa11y,
        qualweb,
        reflowRisk,
        semantica11y,
        duplicateFindingCount: 0,
        timings: {
          fetchMs,
          pageNavigationMs,
          pageLoadDelayMs,
          totalMs: Date.now() - started,
          scannerMs: {
            axe: axe.timings?.totalMs ?? null,
            accesslint: accesslint.timings?.totalMs ?? null
          }
        }
      };

      mergeEngineResults(result, preserved, [...retryKeys], allEngineKeys);
      addDuplicateMetadata(result);
      computeCrossEngineWcagOverlap(result);
      computeLocatorCorroboration(result);
      result.engineOutcomes = buildEvaluationEnvelopes({
        result,
        engines,
        auditId: options.auditId ?? "audit",
        urlId: target.normalizedUrl,
        browserProfileId: options.browserProfileId ?? scanContext.browser,
        configurationHash: options.configurationHash ?? "default",
        attemptId: options.attemptId ?? "attempt"
      });
      return result;
    } catch (error) {
      // Handle errors from fetch or audits
      const baseErrorResult = createScannerBaseError(error.name === "AbortError" ? "Request timed out" : "Skipped because initial URL fetch failed");

      const failureResult = {
        submittedUrl: target.submittedUrl,
        finalUrl: error?.finalUrl ?? target.normalizedUrl,
        redirected: false,
        statusCode: null,
        ok: false,
        contentType: null,
        pageTitle: null,
        elapsedMs: Date.now() - started,
        error: error instanceof Error ? error.message : String(error),
        outOfScope: error?.code === "OUT_OF_SCOPE",
        scanContext,
        alfa: baseErrorResult,
        axe: baseErrorResult,
        equalAccess: baseErrorResult,
        accesslint: baseErrorResult,
        sa11y: baseErrorResult,
        qualweb: baseErrorResult,
        reflowRisk: createReflowRiskBaseError(error instanceof Error ? error.message : String(error)),
        semantica11y: createSemantica11yBaseError(error instanceof Error ? error.message : String(error)),
        duplicateFindingCount: 0,
        timings: {
          fetchMs: Date.now() - started,
          pageNavigationMs: 0,
          pageLoadDelayMs,
          totalMs: Date.now() - started,
          scannerMs: {
            axe: null,
            accesslint: null
          }
        }
      };
      return mergeEngineResults(failureResult, preserved, [...retryKeys], allEngineKeys);
    }
  })();

  // Race between the actual scan and the timeout
  try {
    return await Promise.race([scanPromise, timeoutPromise]);
  } catch (timeoutError) {
    // Handle per-URL timeout
    abandon.abort();
    const baseErrorResult = createScannerBaseError("URL scan timeout exceeded");

    const timeoutResult = {
      submittedUrl: target.submittedUrl,
      finalUrl: target.normalizedUrl,
      redirected: false,
      statusCode: null,
      ok: false,
      contentType: null,
      pageTitle: null,
      elapsedMs: Date.now() - started,
      error: timeoutError instanceof Error ? timeoutError.message : String(timeoutError),
      scanContext,
      alfa: baseErrorResult,
      axe: baseErrorResult,
      equalAccess: baseErrorResult,
      accesslint: baseErrorResult,
      qualweb: baseErrorResult,
      reflowRisk: createReflowRiskBaseError("URL scan timeout exceeded"),
      semantica11y: createSemantica11yBaseError("URL scan timeout exceeded"),
      duplicateFindingCount: 0,
      timings: {
        fetchMs: null,
        pageNavigationMs: 0,
        pageLoadDelayMs,
        totalMs: Date.now() - started,
        scannerMs: {
          axe: null,
          accesslint: null
        }
      }
    };
    return mergeEngineResults(timeoutResult, preserved, [...retryKeys], allEngineKeys);
  } finally {
    clearInterval(heartbeat);
    clearTimeout(urlTimer);
  }
}

export function escapeMarkdown(value) {
  return String(value ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\n/g, " ");
}

function toCsv(summary) {
  const header = [
    "issue_number",
    "scan_title",
    "scan_browser",
    "scan_color_scheme",
    "scan_viewport_preset",
    "scan_viewport_width",
    "scan_viewport_height",
    "submitted_url",
    "final_url",
    "http_status",
    "fetch_ok",
    "redirected",
    "elapsed_ms",
    "alfa_executed",
    "alfa_passed",
    "alfa_failed",
    "alfa_cant_tell",
    "alfa_inapplicable",
    "alfa_failed_rules",
    "alfa_error",
    "axe_executed",
    "axe_passed",
    "axe_failed",
    "axe_cant_tell",
    "axe_inapplicable",
    "axe_failed_rules",
    "axe_error",
    "equal_access_executed",
    "equal_access_passed",
    "equal_access_failed",
    "equal_access_failed_unique",
    "equal_access_failed_duplicates",
    "equal_access_cant_tell",
    "equal_access_inapplicable",
    "equal_access_failed_rules",
    "equal_access_error",
    "accesslint_executed",
    "accesslint_passed",
    "accesslint_failed",
    "accesslint_failed_unique",
    "accesslint_failed_duplicates",
    "accesslint_cant_tell",
    "accesslint_inapplicable",
    "accesslint_failed_rules",
    "accesslint_error",
    "qualweb_executed",
    "qualweb_passed",
    "qualweb_failed",
    "qualweb_cant_tell",
    "qualweb_inapplicable",
    "qualweb_failed_rules",
    "qualweb_error",
    "duplicate_findings",
    "fetch_error",
    "page_title"
  ];

  const escapeCell = (value) => {
    const text = String(value ?? "");
    if (text.includes(",") || text.includes("\"") || text.includes("\n")) {
      return `"${text.replace(/\"/g, '""')}"`;
    }
    return text;
  };

  const rows = summary.results.map((result) => {
    const alfa = result.alfa;
    const axe = result.axe;
    const equalAccess = result.equalAccess;
    const accesslint = result.accesslint;
    const qualweb = result.qualweb;
    const scanContext = buildScanContext(result.scanContext || summary.scanContext);
    return [
      summary.issueNumber,
      summary.scanTitle,
      scanContext.browser,
      scanContext.colorScheme,
      scanContext.viewportPreset,
      scanContext.viewport.width,
      scanContext.viewport.height,
      result.submittedUrl,
      result.finalUrl,
      result.statusCode ?? "",
      result.ok,
      result.redirected,
      result.elapsedMs,
      alfa.executed,
      alfa.counts.passed,
      alfa.counts.failed,
      alfa.counts.cantTell,
      alfa.counts.inapplicable,
      alfa.failedRules.join(";"),
      alfa.error ?? "",
      axe.executed,
      axe.counts.passed,
      axe.counts.failed,
      axe.counts.cantTell,
      axe.counts.inapplicable,
      axe.failedRules.join(";"),
      axe.error ?? "",
      equalAccess.executed,
      equalAccess.counts.passed,
      equalAccess.counts.failed,
      equalAccess.uniqueFailedCount ?? equalAccess.counts.failed,
      equalAccess.duplicateFailedCount ?? 0,
      equalAccess.counts.cantTell,
      equalAccess.counts.inapplicable,
      equalAccess.failedRules.join(";"),
      equalAccess.error ?? "",
      accesslint.executed,
      accesslint.counts.passed,
      accesslint.counts.failed,
      accesslint.uniqueFailedCount ?? accesslint.counts.failed,
      accesslint.duplicateFailedCount ?? 0,
      accesslint.counts.cantTell,
      accesslint.counts.inapplicable,
      accesslint.failedRules.join(";"),
      accesslint.error ?? "",
      qualweb.executed,
      qualweb.counts.passed,
      qualweb.counts.failed,
      qualweb.counts.cantTell,
      qualweb.counts.inapplicable,
      qualweb.failedRules.join(";"),
      qualweb.error ?? "",
      result.duplicateFindingCount ?? 0,
      result.error ?? "",
      result.pageTitle ?? ""
    ].map(escapeCell).join(",");
  });

  return [header.join(","), ...rows].join("\n") + "\n";
}

export function extractRuleId(ruleUrl) {
  const match = ruleUrl.match(/sia-r(\d+)$/);
  return match ? match[1] : null;
}

function buildOverlapReport(summary, correlation = null) {
  const scannerLabels = {
    axe: "axe",
    alfa: "ALFA",
    equalAccess: "Equal Access",
    accesslint: "AccessLint",
    qualweb: "QualWeb"
  };

  const dedupeMap = new Map();

  for (const result of summary.results) {
    for (const scannerName of SCANNER_ORDER) {
      const scanner = result[scannerName];
      if (!scanner || !Array.isArray(scanner.failures)) {
        continue;
      }

      for (const failure of scanner.failures) {
        const locator = normalizeFindingLocator(failure.xpath || failure.selector || failure.html);
        const ruleKey = normalizeRuleKey(failure);
        const dedupeKey = `${result.finalUrl}|${locator}|${ruleKey}`;

        if (!dedupeMap.has(dedupeKey)) {
          dedupeMap.set(dedupeKey, {
            key: dedupeKey,
            url: result.finalUrl,
            locator,
            ruleKey,
            scanners: new Set(),
            examples: []
          });
        }

        const entry = dedupeMap.get(dedupeKey);
        entry.scanners.add(scannerName);
        if (entry.examples.length < 2) {
          entry.examples.push({
            scanner: scannerName,
            rule: failure.rule ?? null,
            message: failure.message ?? null,
            xpath: failure.xpath ?? failure.selector ?? null
          });
        }
      }
    }
  }

  const scannerStats = {};
  for (const scannerName of SCANNER_ORDER) {
    const totalsKey = `${scannerName}Totals`;
    const totals = summary[totalsKey] || {
      failed: 0,
      uniqueFailed: 0,
      duplicates: 0
    };

    scannerStats[scannerName] = {
      label: scannerLabels[scannerName] || scannerName,
      failed: totals.failed ?? 0,
      uniqueFailed: totals.uniqueFailed ?? totals.failed ?? 0,
      duplicates: totals.duplicates ?? 0
    };
  }

  const scannersInUse = SCANNER_ORDER.filter((scannerName) => {
    return summary.results.some((result) => {
      const scanner = result[scannerName];
      return scanner && (scanner.counts?.failed > 0 || scanner.counts?.passed > 0 || scanner.executed);
    });
  });

  const matrix = {};
  for (const scannerA of scannersInUse) {
    matrix[scannerA] = {};
    for (const scannerB of scannersInUse) {
      let count = 0;
      for (const entry of dedupeMap.values()) {
        if (entry.scanners.has(scannerA) && entry.scanners.has(scannerB)) {
          count += 1;
        }
      }
      matrix[scannerA][scannerB] = count;
    }
  }

  const overlapEntries = [...dedupeMap.values()]
    .map((entry) => ({
      ...entry,
      scanners: [...entry.scanners]
    }))
    .filter((entry) => entry.scanners.length > 1)
    .sort((a, b) => b.scanners.length - a.scanners.length)
    .slice(0, 100);

  const actConsensus = collectActConsensusOverlaps(summary.results, { correlation });

  return {
    generatedAt: new Date().toISOString(),
    issueNumber: summary.issueNumber,
    scanTitle: summary.scanTitle,
    scannersInUse,
    scannerStats,
    matrix,
    duplicateFindingTotals: summary.duplicateFindingTotals ?? 0,
    overlapEntryCount: overlapEntries.length,
    overlapEntries,
    actConsensusEntryCount: actConsensus.overlapEntryCount,
    actConsensusEntries: actConsensus.overlapEntries
  };
}

export function generateActReportJson(summary) {
  const actConsensus = collectActConsensusOverlaps(summary.results);
  const engineVersionInfo = {};

  for (const engine of [...SUPPORTED_ENGINES]) {
    const versionInfo = getEngineVersionInfo(engine);
    engineVersionInfo[engine] = versionInfo;
  }

  // Collect ACT outcomes across engines
  const actOutcomes = computeActOutcomes(summary.results);

  // Build per-rule outcome matrix
  const ruleOutcomeMatrix = {};
  for (const [actRuleId, engineMap] of actOutcomes.rules.entries()) {
    ruleOutcomeMatrix[actRuleId] = {
      status: "mapped",
      engines: {}
    };

    for (const [engine, data] of engineMap.entries()) {
      const consistency = getActRuleConsistency(actRuleId, engine);
      ruleOutcomeMatrix[actRuleId].engines[engine] = {
        consistency: consistency.consistency,
        versionMatch: consistency.versionMatch,
        outcomeCounts: data
      };
    }
  }

  // Collect engine findings per ACT rule
  const actRuleFindings = {};
  for (const [actRuleId, engineMap] of actOutcomes.rules.entries()) {
    actRuleFindings[actRuleId] = [];
    for (const [engine, data] of engineMap.entries()) {
      if (data.failed > 0 || data.passed > 0) {
        actRuleFindings[actRuleId].push({
          engine,
          outcome: data.failed > 0 ? "failed" : data.passed > 0 ? "passed" : "other",
          count: data.failed + data.passed
        });
      }
    }
  }

  const report = {
    schemaVersion: "1.0.0",
    scanId: summary.issueNumber || summary.scanId || "unknown",
    timestamp: new Date().toISOString(),
    urls: {
      submitted: summary.totalSubmitted || 0,
      accepted: summary.acceptedCount || 0
    },
    engineVersions: engineVersionInfo,
    actRules: actOutcomes.rules.size,
    aggregate: {
      // Engine names that had ACT-mapped rules in this scan
      selectedEngines: actOutcomes.rules.size > 0
        ? [...actOutcomes.rules.entries()].reduce((engines, [, engineMap]) => {
            if (engineMap.size > 0 && !engines.includes([...engineMap.keys()][0])) {
              engines.push([...engineMap.keys()][0]);
            }
            return engines;
          }, []) : [],
      // Count of engines that completed ACT analysis (had failures or passes)
      completedEngines: [...actOutcomes.rules.entries()].reduce((count, [, engineMap]) => {
        return count + (Object.keys(engineMap).length > 0 ? 1 : 0);
      }, 0),
      // Count of engines that had at least one failed finding
      failedEngines: [...actOutcomes.rules.entries()].reduce((count, [, engineMap]) => {
        return count + (Object.keys(engineMap).some(([engine, data]) => data.failed > 0) ? 1 : 0);
      }, 0),
      // Number of distinct ACT rules observed in scan results
      distinctACTRulesObserved: actOutcomes.rules.size,
      // Total findings that mapped to at least one ACT rule
      totalACTMappedFindings: [...actOutcomes.rules.entries()].reduce((count, [, engineMap]) => {
        return count + Object.keys(engineMap).length;
      }, 0),
      // Total findings that did NOT map to any ACT rule
      totalACTUnmappedFindings: 0, // calculated from total findings - mapped
      // Rules with at least two comparable explicit outcomes (failed/passed)
      rulesWithComparableOutcomes: [...actOutcomes.rules.entries()].reduce((count, [, engineMap]) => {
        const enginesWithOutcomes = Object.values(engineMap).filter(
          data => data.failed > 0 || data.passed > 0 || data.cantTell > 0 || data.inapplicable > 0
        );
        return count + (enginesWithOutcomes.length >= 2 ? 1 : 0);
      }, 0),
      agreementFailCount: actOutcomes.agreementFail,
      agreementPassCount: actOutcomes.agreementPass,
      directDiscrepancyCount: actOutcomes.directDiscrepancy,
      applicabilityDiscrepancyCount: actOutcomes.applicabilityDiscrepancy,
      detectionAsymmetryCount: actOutcomes.detectionAsymmetry,
      targetDisagreementCount: actOutcomes.targetDisagreement,
      insufficientComparisonCount: actOutcomes.insufficientComparison,
      mappingUncertaintyCount: actOutcomes.mappingUncertainty
    },
    ruleOutcomeMatrix,
    actRuleFindings,
    overlapEntries: actConsensus.overlapEntries.map(entry => ({
      actRuleId: entry.actRuleId,
      url: entry.url,
      locator: entry.locator,
      scanners: entry.scanners,
      scannerRules: entry.scannerRules,
      occurrences: entry.occurrences
    })),
    warnings: {
      axeOnlyComparison: summary.engines.filter(e => SUPPORTED_ENGINES.has(e)).length <= 1
        ? "Cross-engine discrepancies were not evaluated because only one comparable ACT implementation ran."
        : null
    }
  };

  return report;
}

function toOverlapMarkdown(overlap) {
  const lines = [];
  lines.push(`# Scanner Overlap Report: ${overlap.scanTitle || `Issue #${overlap.issueNumber}`}`);
  lines.push("");
  lines.push(`- Generated at: ${overlap.generatedAt}`);
  lines.push(`- Overlap entries: ${overlap.overlapEntryCount}`);
  lines.push(`- Repeated observations within one engine: ${overlap.duplicateFindingTotals}`);
  lines.push("- Verified cross-engine equivalent findings: 0 (target resolution + rule semantics not yet established)");
  lines.push("");

  lines.push("## Scanner Summary");
  lines.push("");
  lines.push("| Scanner | Failed | Unique Failed | Repeated within engine |");
  lines.push("|---|---:|---:|---:|");
  for (const scannerName of overlap.scannersInUse) {
    const stats = overlap.scannerStats[scannerName];
    lines.push(`| ${stats.label} | ${stats.failed} | ${stats.uniqueFailed} | ${stats.duplicates} |`);
  }
  lines.push("");

  lines.push("## Overlap Matrix (shared findings by scanner pair)");
  lines.push("");
  if (overlap.scannersInUse.length > 0) {
    const header = ["Scanner", ...overlap.scannersInUse.map((name) => overlap.scannerStats[name].label)];
    lines.push(`| ${header.join(" | ")} |`);
    lines.push(`| ${header.map(() => "---:").join(" | ")} |`);
    for (const scannerA of overlap.scannersInUse) {
      const row = [overlap.scannerStats[scannerA].label];
      for (const scannerB of overlap.scannersInUse) {
        row.push(String(overlap.matrix[scannerA][scannerB] ?? 0));
      }
      lines.push(`| ${row.join(" | ")} |`);
    }
  }
  lines.push("");

  lines.push("## Top Shared Findings");
  lines.push("");
  if (overlap.overlapEntries.length === 0) {
    lines.push("No cross-scanner overlaps were detected.");
  } else {
    for (const entry of overlap.overlapEntries.slice(0, 25)) {
      lines.push(`### ${escapeMarkdown(entry.ruleKey)}`);
      lines.push(`- URL: ${escapeMarkdown(entry.url)}`);
      lines.push(`- Locator: ${escapeMarkdown(entry.locator)}`);
      lines.push(`- Scanners: ${entry.scanners.map((name) => overlap.scannerStats[name]?.label || name).join(", ")}`);
      if (entry.examples[0]?.message) {
        lines.push(`- Example: ${escapeMarkdown(entry.examples[0].message)}`);
      }
      lines.push("");
    }
  }

  lines.push("## ACT Consensus Overlaps (axe + ALFA)");
  lines.push("");
  lines.push("These findings map to the same ACT rule in both axe and ALFA on the same page and locator, so they are strong dedupe candidates.");
  lines.push("");
  if ((overlap.actConsensusEntries || []).length === 0) {
    lines.push("No axe + ALFA ACT consensus overlaps were detected.");
  } else {
    lines.push("| ACT Rule | URL | Scanners | Locator | Rule IDs | Occurrences | Example |");
    lines.push("|---|---|---|---|---|---:|---|");
    for (const entry of overlap.actConsensusEntries.slice(0, 25)) {
      const scanners = entry.scanners.join(", ");
      const ruleIds = Object.entries(entry.scannerRules)
        .map(([scanner, rules]) => `${scanner}: ${rules.join(", ")}`)
        .join(" | ");
      const example = entry.examples[0]
        ? `${entry.examples[0].scanner}: ${entry.examples[0].rule}`
        : "-";
      lines.push(`| ${entry.actRuleId} | ${escapeMarkdown(entry.url)} | ${scanners} | ${escapeMarkdown(entry.locator)} | ${escapeMarkdown(ruleIds)} | ${entry.occurrences} | ${escapeMarkdown(example)} |`);
    }
    if (overlap.actConsensusEntries.length > 25) {
      lines.push("");
      lines.push(`*...and ${overlap.actConsensusEntries.length - 25} more ACT consensus overlap(s)*`);
    }
  }
  lines.push("");

  return `${lines.join("\n")}\n`;
}


/**
 * Enhanced data aggregation for the interactive report
 */
function buildEnhancedSummary(summary) {
  const consolidatedFailures = new Map(); // Key: ruleId, Value: { rule, engine, metadata, pages: Set, totalOccurrences, failures: [] }
  const roleStats = {
    [ROLES.UX]: 0,
    [ROLES.VISUAL]: 0,
    [ROLES.CONTENT]: 0,
    [ROLES.DEV]: 0
  };
  const severityStats = {
    [SEVERITY.CRITICAL]: 0,
    [SEVERITY.SERIOUS]: 0,
    [SEVERITY.MODERATE]: 0,
    [SEVERITY.MINOR]: 0
  };

  for (const result of summary.results) {
    for (const engine of SCANNER_ORDER) {
      const engineResult = result[engine];
      if (!engineResult || !engineResult.failures) continue;

      for (const failure of engineResult.failures) {
        if (failure.isDuplicate) continue;

        const ruleId = failure.rule;
        const metadata = getRuleMetadata(engine, ruleId);
        const key = `${engine}:${ruleId}`;

        if (!consolidatedFailures.has(key)) {
          // For axe, use dynamic wcagSc tags from the violation; fall back to static metadata
          const wcagTagsForEntry = engine === "axe" && Array.isArray(failure.wcagSc)
            ? formatWcagFromTags(failure.wcagSc)
            : { scs: metadata.wcagCriteria || [], level: metadata.conformanceLevel || null };
          if (metadata.conformanceLevel === "best-practice") {
            wcagTagsForEntry.level = "best-practice";
          }

          consolidatedFailures.set(key, {
            rule: ruleId,
            engine,
            metadata,
            wcag: wcagTagsForEntry,
            ruleUrl: failure.ruleUrl || null,
            ruleTitle: failure.description || null,
            pages: new Map(), // pageUrl -> count
            totalOccurrences: 0,
            examples: [] // Store a few unique examples
          });
        }

        const entry = consolidatedFailures.get(key);
        entry.totalOccurrences++;

        const pageCount = entry.pages.get(result.submittedUrl) || 0;
        entry.pages.set(result.submittedUrl, pageCount + 1);

        // Update stats (only once per unique failure)
        severityStats[metadata.severity]++;
        for (const role of metadata.roles) {
          roleStats[role]++;
        }

        // Keep up to 5 examples
        if (entry.examples.length < 5) {
          const exampleScanContext = buildScanContext(result.scanContext);
          entry.examples.push({
            url: result.submittedUrl,
            html: failure.html,
            xpath: failure.xpath,
            message: failure.message,
            fixSummary: failure.fixSummary,
            relatedPaths: failure.relatedPaths,
            colorScheme: failure.colorScheme,
            viewport: formatViewportToken(exampleScanContext),
            browser: exampleScanContext.browser,
            fingerprint: failure.fingerprint ?? null,
            firstSeenAt: failure.firstSeenAt ?? null,
            patternId: failure.patternId ?? null,
            corroboratedBy: failure.corroboratedBy ?? null
          });
        }
      }
    }
  }

  return {
    consolidatedFailures: Array.from(consolidatedFailures.values())
      .sort((a, b) => b.totalOccurrences - a.totalOccurrences),
    roleStats,
    severityStats
  };
}



/**
 * The evidence summary counts observation-level advisories; Sa11y warnings are
 * an additional editorial class. Merge the canonical warning count so HTML,
 * Markdown and comments do not report "Advisories: 0" next to 100 warnings.
 */
export function applyCanonicalAdvisories(summary) {
  if (!summary?.evidenceSummary || !summary?.reportSummary?.metrics) return summary;
  const warnings = Number(summary.reportSummary.metrics.advisoryFindings ?? 0);
  if (!Number.isFinite(warnings) || warnings <= 0) return summary;
  summary.evidenceSummary.advisories = Number(summary.evidenceSummary.advisories ?? 0) + warnings;
  return summary;
}

export function toMarkdownReport(summary, axeVersion = "4.11") {
  const lines = [];
  lines.push(`# Scan Report: ${summary.scanTitle || `Issue #${summary.issueNumber}`}`);
  lines.push("");
  lines.push(`- Issue: ${summary.issueUrl}`);
  lines.push(`- Submitted by: ${summary.submittedBy}`);
  lines.push(`- Scanned at: ${summary.scannedAt}`);

  // Add engine information with explicit execution status.
  if (summary.engines && Array.isArray(summary.engines)) {
    lines.push(...formatEngineExecution(summary));
  }
  if (summary.reportSummary?.engines) {
    const executed = summary.reportSummary.engines.filter((engine) => engine.executed);
    if (executed.length > 0) {
      lines.push(`- Observed engine versions: ${formatEngineInventory(executed)}`);
    }
  }

  if (summary.evidenceSummary) {
    lines.push(renderEvidenceSummaryMarkdown(summary.evidenceSummary));
  }
  lines.push(renderFindingVolumeMarkdown());

  // Add timing information
  if (summary.totalElapsedMs !== undefined) {
    const elapsedMinutes = (summary.totalElapsedMs / 60000).toFixed(1);
    lines.push(`- Scan duration: ${elapsedMinutes} minutes`);
  }

  lines.push(`- Total URLs submitted: ${summary.totalSubmitted}`);
  lines.push(`- Accepted public URLs: ${summary.acceptedCount}`);

  if (summary.acceptedCount > LARGE_SCAN_URL_WARNING_THRESHOLD) {
    lines.push(`- ⚠️ **Large scan: ${summary.acceptedCount} URLs exceeds the recommended ${LARGE_SCAN_URL_WARNING_THRESHOLD}-URL guideline.** Six engines run per URL; consider splitting into multiple issues to reduce the risk of hitting the total scan timeout.`);
  }

  // Add scanned count if different from accepted
  if (summary.scannedCount !== undefined && summary.scannedCount !== summary.acceptedCount) {
    lines.push(`- **URLs scanned: ${summary.scannedCount}**`);
    if (summary.skippedDueToPageCap > 0) {
      lines.push(`- ⚠️ **${summary.skippedDueToPageCap} accepted URLs were not scanned because the ${summary.scanUrlCap ?? "configured"}-URL scan cap was reached**`);
    }
    if (summary.skippedDueToTimeout > 0) {
      lines.push(`- ⚠️ **${summary.skippedDueToTimeout} URLs skipped due to timeout**`);
    }
    if (summary.skippedDueToErrAborted > 0) {
      lines.push(`- ⚠️ **${summary.skippedDueToErrAborted} URLs not scanned — scan stopped after repeated net::ERR_ABORTED errors (possible non-HTML content)**`);
    }
  }

  lines.push(`- Rejected URLs: ${summary.rejectedCount}`);
  
  // Add accessibility media query personalization section
  if (summary.scannedCount > 0) {
    const n = summary.scannedCount;
    const pct = (count) => `${count} of ${n} URLs (${((count / n) * 100).toFixed(0)}%)`;

    const darkCount = summary.darkModeUrlCount ?? 0;
    const motionCount = summary.reducedMotionUrlCount ?? 0;
    const contrastCount = summary.highContrastUrlCount ?? 0;
    const forcedCount = summary.forcedColorsUrlCount ?? 0;
    const transparencyCount = summary.reducedTransparencyUrlCount ?? 0;

    lines.push(`- 🎨 **Accessibility personalization (CSS media queries):**`);
    if (darkCount > 0) {
      lines.push(`  - 🌙 **Dark mode:** ${pct(darkCount)} support \`prefers-color-scheme: dark\``);
    } else {
      lines.push(`  - 🌙 Dark mode: None of the scanned URLs support \`prefers-color-scheme: dark\``);
    }
    if (motionCount > 0) {
      lines.push(`  - ⚡ **Reduced motion:** ${pct(motionCount)} support \`prefers-reduced-motion: reduce\``);
    } else {
      lines.push(`  - ⚡ Reduced motion: None of the scanned URLs support \`prefers-reduced-motion: reduce\``);
    }
    const contrastSupport = describeContrastPreference(summary.contrastPreference);
    if (contrastSupport) {
      lines.push(`  - 🔍 **More contrast (\`prefers-contrast: more\`):** ${contrastSupport.counts}`);
    } else if (contrastCount > 0) {
      lines.push(`  - 🔍 **High contrast:** ${pct(contrastCount)} support \`prefers-contrast: more\``);
    } else {
      lines.push(`  - 🔍 High contrast: None of the scanned URLs support \`prefers-contrast: more\``);
    }
    if (forcedCount > 0) {
      lines.push(`  - 🖥️ **Forced colors:** ${pct(forcedCount)} support \`forced-colors: active\``);
    } else {
      lines.push(`  - 🖥️ Forced colors: None of the scanned URLs support \`forced-colors: active\``);
    }
    if (transparencyCount > 0) {
      lines.push(`  - 🪟 **Reduced transparency:** ${pct(transparencyCount)} support \`prefers-reduced-transparency: reduce\``);
    } else {
      lines.push(`  - 🪟 Reduced transparency: None of the scanned URLs support \`prefers-reduced-transparency: reduce\``);
    }
  }
  
  lines.push(`- ALFA outcomes: ${summary.alfaTotals.passed} passed, ${summary.alfaTotals.failed} failed, ${summary.alfaTotals.cantTell} cantTell, ${summary.alfaTotals.inapplicable} inapplicable`);
  lines.push(`- axe outcomes: ${summary.axeTotals.passed} passed, ${summary.axeTotals.failed} failed, ${summary.axeTotals.cantTell} cantTell, ${summary.axeTotals.inapplicable} inapplicable`);
  if (summary.equalAccessTotals) {
    lines.push(`- Equal Access outcomes: ${summary.equalAccessTotals.passed} passed, ${summary.equalAccessTotals.failed} failed (${summary.equalAccessTotals.uniqueFailed} unique, ${summary.equalAccessTotals.duplicates} duplicate), ${summary.equalAccessTotals.cantTell} cantTell, ${summary.equalAccessTotals.inapplicable} inapplicable`);
    const reviewGroups = groupReviewItems(summary.results);
    if (reviewGroups.length > 0) {
      const reviewTotal = reviewGroups.reduce((total, group) => total + group.count, 0);
      lines.push(`- Equal Access items to review (not failures): ${reviewTotal} across ${reviewGroups.length} rule(s): ${reviewGroups.slice(0, 5).map((group) => `${escapeMarkdown(group.rule)} (${group.count})`).join(", ")}${reviewGroups.length > 5 ? ", …" : ""}`);
    }
  }
  if (summary.accesslintTotals) {
    lines.push(`- AccessLint outcomes: ${summary.accesslintTotals.passed} passed, ${summary.accesslintTotals.failed} failed (${summary.accesslintTotals.uniqueFailed} unique, ${summary.accesslintTotals.duplicates} duplicate), ${summary.accesslintTotals.cantTell} cantTell, ${summary.accesslintTotals.inapplicable} inapplicable`);
  }
  if (summary.sa11yTotals) {
    lines.push(`- Sa11y outcomes: ${summary.sa11yTotals.passed} passed, ${summary.sa11yTotals.failed} failed (${summary.sa11yTotals.uniqueFailed} unique, ${summary.sa11yTotals.duplicates} duplicate), ${summary.sa11yTotals.warnings} warnings, ${summary.sa11yTotals.cantTell} cantTell, ${summary.sa11yTotals.inapplicable} inapplicable`);
  }
  const warningCounts = new Map();
  for (const result of summary.results ?? []) {
    for (const [engine, scanner] of Object.entries(result ?? {})) {
      if (!Array.isArray(scanner?.warnings)) continue;
      for (const warning of scanner.warnings) {
        if (!warning?.rule) continue;
        const key = `${engine}|${warning.rule}`;
        warningCounts.set(key, (warningCounts.get(key) ?? 0) + 1);
      }
    }
  }
  if (warningCounts.size > 0) {
    const parts = [...warningCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([key, count]) => `${key.split("|")[1]} (${count})`);
    lines.push(`- Native warnings (not counted as WCAG failures): ${parts.join(", ")}`);
  }
  if (summary.reflowRiskTotals) {
    const r = summary.reflowRiskTotals;
    lines.push(`- Reflow risk outcomes (WCAG 1.4.10, indicator only — not a conformance verdict): ${r.failed} failed, ${r.potential} potential, ${r.passed} passed, ${r.cantTell} cantTell, ${r.notExecuted} not executed`);
  }
  if (summary.semantica11yTotals) {
    const s = summary.semantica11yTotals;
    lines.push(`- Semantica11y outcomes (semantic HTML/ARIA suggestions, kept separate from WCAG violation counts): ${s.errors} errors, ${s.warnings} warnings, ${s.suggestions} suggestions, ${s.notExecuted} not executed`);
  }
  if (summary.duplicateFindingTotals !== undefined) {
    lines.push(`- Repeated observations within one engine: ${summary.duplicateFindingTotals} (never merged across engines)`);
  }
  if (summary.observationSummary) {
    const obs = summary.observationSummary;
    lines.push(`- Raw engine observations retained: ${obs.rawFailures}`);
    lines.push(`- Observations with unresolved or ambiguous targets: ${obs.ambiguousLocators}`);
    if (obs.unknownRuleObservations > 0) {
      const byEngine = Object.entries(obs.unknownRuleByEngine || {})
        .map(([engine, count]) => `${engine}: ${count}`)
        .join(", ");
      lines.push(
        `- ⚠️ Observations with no engine rule id: ${obs.unknownRuleObservations} (${byEngine}) — an adapter may have changed shape; these cannot be mapped to ACT rules.`
      );
    }
  }
  if (summary.correlationSummary) {
    const corr = summary.correlationSummary;
    lines.push(`- Correlated issues (2+ engines, same resolved target): ${corr.correlatedIssues} (${corr.verifiedEquivalentFindings} ACT-verified, ${corr.inferredEquivalentFindings} inferred)`);
    lines.push(`- Single-engine findings: ${corr.singleEngineFindings}; target disagreements: ${corr.targetDisagreements}`);
    lines.push(`- Related but distinct: ${corr.relatedFindings}; not comparable: ${corr.notComparableObservations}`);
  }
  lines.push("");

  const contrastPreferenceMarkdown = renderContrastPreferenceMarkdown(summary.contrastPreference, escapeMarkdown);
  if (contrastPreferenceMarkdown) lines.push(contrastPreferenceMarkdown);

  // ── Change tracking summary ────────────────────────────────────────────────
  if (summary.changeTracking) {
    const { newCount, notObservedCount, newIssues, notObservedIssues } = summary.changeTracking;
    if (newCount > 0 || notObservedCount > 0) {
      lines.push("## 🔄 Changes Since Last Scan");
      lines.push("");
      if (newCount > 0) {
        lines.push(`- 🆕 **${newCount} new unique issue(s)** detected for the first time in this scan`);
      }
      if (notObservedCount > 0) {
        lines.push(`- ✅ **${notObservedCount} previously-tracked issue(s)** not detected in this scan (not necessarily resolved — see below)`);
      }
      lines.push("");

      if (newIssues.length > 0) {
        lines.push("### 🆕 New Issues");
        lines.push("");
        for (const issue of newIssues) {
          const id = `A11Y-${issue.fingerprint.slice(0, 8)}`;
          const rule = issue.ruleKey ? ` \`${issue.ruleKey}\`` : "";
          const eng = issue.engine ? ` (${issue.engine})` : "";
          lines.push(`- **${id}**${rule}${eng} — ${issue.url || "unknown URL"}`);
        }
        lines.push("");
      }

      if (notObservedIssues.length > 0) {
        lines.push("### ✅ Not Observed in This Scan");
        lines.push("");
        lines.push("_Absence from this scan is not proof of resolution — the page may not have loaded, the rule may not have run, or the element may have moved. Retest and verify before closing the tracked issue._");
        lines.push("");
        for (const issue of notObservedIssues) {
          const id = `A11Y-${issue.fingerprint.slice(0, 8)}`;
          const rule = issue.ruleKey ? ` \`${issue.ruleKey}\`` : "";
          const eng = issue.engine ? ` (${issue.engine})` : "";
          const seen = issue.lastSeenAt ? ` — last seen ${issue.lastSeenAt.slice(0, 10)}` : "";
          lines.push(`- **${id}**${rule}${eng} — ${issue.url || "unknown URL"}${seen}`);
        }
        lines.push("");
      }
    }
  }
  // ─────────────────────────────────────────────────────────────────────────

  // ── Duplicate page titles (WCAG 2.4.2) ──────────────────────────────────
  if (summary.duplicateTitles && summary.duplicateTitles.length > 0) {
    lines.push("## 📝 Duplicate Page Titles");
    lines.push("");
    lines.push("Pages should have a descriptive, unique `<title>` so users can tell them apart in browser tabs, history, and bookmarks ([WCAG 2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)).");
    lines.push("");
    for (const group of summary.duplicateTitles) {
      lines.push(`- **"${group.originalTitle}"** — ${group.count} pages:`);
      for (const url of group.finalUrls) {
        lines.push(`  - ${url}`);
      }
    }
    lines.push("");
  }
  // ─────────────────────────────────────────────────────────────────────────

  // ACTION-ORIENTED SUMMARY: Pages with most errors
  lines.push("## 🎯 Pages with Most Errors");
  lines.push("");
  lines.push("Focus your efforts on these pages to make the biggest impact. Scanner columns show raw failures; the Total column remains unique across the active scanners.");
  lines.push("");

  // Determine which engine columns to show based on which engines were run
  const enginesSpec = summary.engines || ["all"];
  const isAllEngines = enginesSpec.includes("all");
  const activeEngineKeys = isAllEngines
    ? ["axe", "alfa", "equalaccess", "accesslint"]
    : [...new Set([...enginesSpec.map(e => e.toLowerCase()), "axe"])]; // axe always included

  const PRIORITY_COLUMNS = [
    {
      key: "axe",
      label: "axe Errors",
      getValue: r => r.axe?.counts?.failed ?? 0,
      getOverlap: () => 0
    },
    {
      key: "alfa",
      label: "ALFA Errors",
      getValue: r => r.alfa?.counts?.failed ?? 0,
      getOverlap: r => r.alfa?.crossEngineOverlapCount ?? 0
    },
    {
      key: "equalaccess",
      label: "Equal Access Errors",
      getValue: r => r.equalAccess?.counts?.failed ?? 0,
      getOverlap: r => r.equalAccess?.crossEngineOverlapCount ?? 0
    },
    {
      key: "accesslint",
      label: "AccessLint Errors",
      getValue: r => r.accesslint?.counts?.failed ?? 0,
      getOverlap: r => r.accesslint?.crossEngineOverlapCount ?? 0
    },
  ];
  const activeColumns = PRIORITY_COLUMNS.filter(col => activeEngineKeys.includes(col.key));

  const pagesByErrorCount = [...summary.results]
    .filter(r => activeColumns.reduce((sum, col) => sum + col.getValue(r), 0) > 0)
    .sort((a, b) => {
      const totalA = activeColumns.reduce((sum, col) => sum + col.getValue(a), 0);
      const totalB = activeColumns.reduce((sum, col) => sum + col.getValue(b), 0);
      return totalB - totalA;
    })
    .slice(0, 10);

  if (pagesByErrorCount.length > 0) {
    lines.push(`| Page | ${activeColumns.map(c => c.label).join(" | ")} | Total Unique | Page Title |`);
    lines.push(`|---|${activeColumns.map(() => "---:").join("|")}|---:|---|`);
    for (const result of pagesByErrorCount) {
      const colCells = activeColumns.map(c => {
        const count = c.getValue(result);
        const overlap = c.getOverlap(result);
        if (overlap > 0 && count > 0) {
          return `${count} (+${overlap})`;
        }
        return String(count);
      });
      const totalFailed = activeColumns.reduce((sum, c) => sum + c.getValue(result), 0);
      lines.push(`| [View Page](${escapeMarkdown(result.finalUrl)}) | ${colCells.join(" | ")} | **${totalFailed}** | ${escapeMarkdown(result.pageTitle || result.finalUrl)} |`);
    }
  } else {
    lines.push("✅ No pages with accessibility errors detected!");
  }
  lines.push("");

  // Reflow risk (WCAG 1.4.10): a page-level indicator, not a rule-based
  // engine, so it gets its own section rather than a PRIORITY_COLUMNS entry.
  lines.push("## 🧭 Reflow Risk (WCAG 1.4.10)");
  lines.push("");
  lines.push("Page-level indicator: resizes to 320 CSS pixels wide and checks for horizontal overflow. This is a risk indicator, not a conformance verdict — see [Behavioral Accessibility Automation](https://github.com/mgifford/ACCESSIBILITY.md/blob/main/examples/BEHAVIORAL_ACCESSIBILITY_AUTOMATION.md) for what it can and cannot detect.");
  lines.push("");

  const reflowFlagged = summary.results.filter(
    (r) => r.reflowRisk?.executed && (r.reflowRisk.result === "failed" || r.reflowRisk.result === "potential")
  );

  if (reflowFlagged.length > 0) {
    lines.push("| Page | Result | Details | Page Title |");
    lines.push("|---|---|---|---|");
    for (const result of reflowFlagged) {
      const rr = result.reflowRisk;
      lines.push(`| [View Page](${escapeMarkdown(result.finalUrl)}) | ${rr.result} | ${escapeMarkdown(rr.description || "")} | ${escapeMarkdown(result.pageTitle || result.finalUrl)} |`);
    }
  } else {
    lines.push("✅ No horizontal overflow detected at 320px width on any scanned page!");
  }
  lines.push("");

  // Semantica11y: semantic HTML/ARIA suggestions, kept as its own section
  // rather than folded into WCAG violation counts (per project directive).
  lines.push("## 🏷️ Semantic HTML & ARIA (Semantica11y)");
  lines.push("");
  lines.push("Checks for non-semantic HTML and ARIA usage with suggestions for semantic improvements. These are suggestions, not WCAG conformance failures — see [semantica11y](https://npm.im/semantica11y) for the rule set.");
  lines.push("");

  const semantica11yFlagged = summary.results.filter(
    (r) => r.semantica11y?.executed && (r.semantica11y.summary?.errors > 0 || r.semantica11y.summary?.warnings > 0)
  );

  if (semantica11yFlagged.length > 0) {
    lines.push("| Page | Errors | Warnings | Suggestions | Corroborated | Page Title |");
    lines.push("|---|---|---|---|---|---|");
    for (const result of semantica11yFlagged) {
      const s = result.semantica11y.summary;
      const corroboratedCount = result.semantica11y.issues.filter((issue) => issue.corroboratedBy?.length > 0).length;
      const corroboratedCell = corroboratedCount > 0 ? `⚠️ ${corroboratedCount}` : "-";
      lines.push(`| [View Page](${escapeMarkdown(result.finalUrl)}) | ${s.errors} | ${s.warnings} | ${s.suggestions} | ${corroboratedCell} | ${escapeMarkdown(result.pageTitle || result.finalUrl)} |`);
    }
  } else {
    lines.push("✅ No semantic HTML/ARIA errors or warnings detected on any scanned page!");
  }
  lines.push("");

  // ACTION-ORIENTED SUMMARY: Most common failed rules (ALFA)
  lines.push("## 🔧 Most Common Issues (ALFA)");
  lines.push("");
  lines.push("These ALFA accessibility issues appear most frequently across your pages:");
  lines.push("");

  const alfaRuleFrequency = new Map();
  for (const result of summary.results) {
    for (const rule of result.alfa.failedRules) {
      alfaRuleFrequency.set(rule, (alfaRuleFrequency.get(rule) || 0) + 1);
    }
  }

  const topAlfaFailedRules = [...alfaRuleFrequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  if (topAlfaFailedRules.length > 0) {
    lines.push("| Rule | Pages Affected | Documentation |");
    lines.push("|---|---:|---|");
    for (const [rule, count] of topAlfaFailedRules) {
      const ruleInfo = formatAlfaRule(rule);
      const displayName = ruleInfo.description
        ? `[${ruleInfo.id}](${rule}): ${ruleInfo.description}`
        : `[${ruleInfo.id}](${rule})`;
      lines.push(`| ${displayName} | **${count}** of ${summary.acceptedCount} | [View Rule](${rule}) |`);
    }
    lines.push("");
    lines.push("> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue.");
    lines.push("");
  } else {
    lines.push("✅ No ALFA failed rules detected!");
  }
  lines.push("");

  // ACTION-ORIENTED SUMMARY: Most common failed rules (axe)
  lines.push("## 🔧 Most Common Issues (axe)");
  lines.push("");
  lines.push("These axe accessibility issues appear most frequently across your pages:");
  lines.push("");

  const axeRuleFrequency = new Map();
  for (const result of summary.results) {
    for (const rule of result.axe.failedRules) {
      axeRuleFrequency.set(rule, (axeRuleFrequency.get(rule) || 0) + 1);
    }
  }

  const topAxeFailedRules = [...axeRuleFrequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);

  if (topAxeFailedRules.length > 0) {
    lines.push("| Rule | Pages Affected | Documentation |");
    lines.push("|---|---:|---|");
    for (const [rule, count] of topAxeFailedRules) {
      // axe rules don't have the same URL pattern, so we'll use the rule ID directly
      const ruleUrl = `https://dequeuniversity.com/rules/axe/${axeVersion}/${rule}`;
      lines.push(`| ${rule} | **${count}** of ${summary.acceptedCount} | [View Rule](${ruleUrl}) |`);
    }
    lines.push("");
    lines.push("> 💡 **Tip**: Click on the rule documentation links to learn how to fix each issue. Consider fixing the most common issues first for maximum impact.");
    lines.push("");
    lines.push("> 🤖 **Future Enhancement**: This report will soon include AI-powered fix suggestions for authenticated GitHub users (opt-in only, no auto-run AI).");
  } else {
    lines.push("✅ No axe failed rules detected!");
  }
  lines.push("");

  // CROSS-PAGE PATTERN ANALYSIS: Find common HTML patterns causing errors across multiple pages
  lines.push("## 🔍 Cross-Page Patterns: Common HTML Issues");
  lines.push("");
  lines.push("These HTML patterns cause the same accessibility errors across multiple pages. **Fix the pattern once in your codebase to fix it everywhere!**");
  lines.push("");

  // Collect all failures with their HTML snippets and group by (rule + html) pattern
  const patternMap = new Map(); // Key: "rule|html", Value: { rule, html, xpath, message, pages: Set, count }

  for (const result of summary.results) {
    // Process ALFA failures
    if (result.alfa.failures) {
      for (const failure of result.alfa.failures) {
        if (failure.html && failure.rule) {
          const patternKey = `ALFA|${failure.rule}|${failure.html}`;
          if (!patternMap.has(patternKey)) {
            patternMap.set(patternKey, {
              scanner: 'ALFA',
              rule: failure.rule,
              html: failure.html,
              xpath: failure.xpath,
              message: failure.message,
              pages: new Set(),
              count: 0
            });
          }
          const pattern = patternMap.get(patternKey);
          pattern.pages.add(result.submittedUrl);
          pattern.count += 1;
        }
      }
    }

    // Process axe failures
    if (result.axe.failures) {
      for (const failure of result.axe.failures) {
        if (failure.html && failure.rule) {
          const patternKey = `axe|${failure.rule}|${failure.html}`;
          if (!patternMap.has(patternKey)) {
            patternMap.set(patternKey, {
              scanner: 'axe',
              rule: failure.rule,
              ruleUrl: failure.ruleUrl,
              impact: failure.impact,
              html: failure.html,
              xpath: failure.xpath,
              message: failure.message,
              pages: new Set(),
              count: 0
            });
          }
          const pattern = patternMap.get(patternKey);
          pattern.pages.add(result.submittedUrl);
          pattern.count += 1;
        }
      }
    }
  }

  // Filter to patterns that appear on multiple pages and sort by impact
  const crossPagePatterns = [...patternMap.values()]
    .filter(p => p.pages.size > 1)
    .sort((a, b) => {
      // Sort by number of pages affected, then by occurrence count
      if (b.pages.size !== a.pages.size) {
        return b.pages.size - a.pages.size;
      }
      return b.count - a.count;
    })
    .slice(0, 15); // Show top 15 patterns

  if (crossPagePatterns.length > 0) {
    lines.push("### 🎯 Top Patterns to Fix (Highest Impact)");
    lines.push("");

    for (let i = 0; i < crossPagePatterns.length; i++) {
      const pattern = crossPagePatterns[i];
      const ruleInfo = pattern.scanner === 'ALFA' ? formatAlfaRule(pattern.rule) : null;
      const ruleDisplay = ruleInfo
        ? `${ruleInfo.id}: ${ruleInfo.description || 'No description'}`
        : pattern.rule;
      const ruleUrl = pattern.scanner === 'ALFA'
        ? pattern.rule
        : pattern.ruleUrl || `https://dequeuniversity.com/rules/axe/${axeVersion}/${pattern.rule}`;

      lines.push(`#### Pattern ${i + 1}: Affects ${pattern.pages.size} page(s) - ${pattern.count} occurrence(s)`);
      lines.push("");
      lines.push(`**Scanner**: ${pattern.scanner}`);
      lines.push(`**Rule**: [${ruleDisplay}](${ruleUrl})`);
      if (pattern.impact) {
        lines.push(`**Impact**: ${pattern.impact}`);
      }
      if (pattern.message) {
        lines.push(`**Issue**: ${escapeMarkdown(pattern.message)}`);
      }
      lines.push("");
      lines.push("**HTML Pattern**:");
      lines.push("```html");
      lines.push(pattern.html);
      lines.push("```");
      lines.push("");
      if (pattern.xpath) {
        lines.push("**XPath** (use in browser DevTools):");
        lines.push("```");
        lines.push(pattern.xpath);
        lines.push("```");
        lines.push("");
      }
      lines.push("**How to Replicate**:");
      lines.push("1. Open any affected page in your browser");
      lines.push("2. Press F12 to open DevTools");
      lines.push("3. Go to Console tab");
      if (pattern.xpath) {
        lines.push(`4. Run: \`$x('${pattern.xpath}')\``);
        lines.push("5. The element will be highlighted");
      } else {
        lines.push("4. Search for the HTML pattern in the Elements tab");
      }
      lines.push("");
      lines.push("**Affected Pages**:");
      const pageList = [...pattern.pages].slice(0, 5);
      for (const page of pageList) {
        lines.push(`- ${escapeMarkdown(page)}`);
      }
      if (pattern.pages.size > 5) {
        lines.push(`- *...and ${pattern.pages.size - 5} more page(s)*`);
      }
      lines.push("");
      lines.push("---");
      lines.push("");
    }

    lines.push("> 💡 **Pro Tip**: These patterns likely come from shared components or templates in your codebase. Fix them in the component/template source, and the fix will propagate to all affected pages.");
    lines.push("");
  } else {
    lines.push("✅ No recurring HTML patterns found across multiple pages. Each issue appears to be page-specific.");
    lines.push("");
  }

  if (summary.rejected.length > 0) {
    lines.push("## Rejected URLs");
    lines.push("");
    for (const rejected of summary.rejected) {
      lines.push(`- ${rejected.submittedUrl} - ${rejected.reason}`);
    }
    lines.push("");
  }

  if (summary.patternInventory) {
    const inventory = summary.patternInventory;
    lines.push("## 🧭 Pattern and Container Inventory");
    lines.push("");
    lines.push(`**${inventory.summary.uniquePatterns} unique patterns** across ${inventory.summary.pages} page(s) and ${inventory.summary.occurrences} occurrence(s). Container categories are selector-derived candidates, not component ownership.`);
    lines.push("");
    lines.push(`Locator coverage: ${inventory.summary.patternsWithSelector} pattern(s) with selectors, ${inventory.summary.patternsWithMixedLocators} mixed, ${inventory.summary.htmlOnlyPatterns} HTML-only, ${inventory.summary.patternsWithoutLocator} with no locator.`);
    lines.push("");
    lines.push("| Category | Unique patterns | Occurrences | Pages |");
    lines.push("|---|---:|---:|---:|");
    for (const [category, counts] of Object.entries(inventory.summary.byCategory).sort(([a], [b]) => a.localeCompare(b))) {
      lines.push(`| ${escapeMarkdown(inventory.categoryLabels[category] ?? category)} | ${counts.patterns} | ${counts.occurrences} | ${counts.pages} |`);
    }
    lines.push("");
    lines.push("### Patterns by container");
    lines.push("");
    lines.push("| Container | Rule | Engine | Occurrences | Pages | Pattern ID |");
    lines.push("|---|---|---|---:|---:|---|");
    for (const pattern of inventory.patterns.slice(0, 20)) {
      const containerLabel = pattern.container.element ? `${pattern.container.label} (${pattern.container.element})` : pattern.container.label;
      lines.push(`| ${escapeMarkdown(containerLabel)} | ${escapeMarkdown(pattern.rule)} | ${escapeMarkdown(pattern.engineLabel)} | ${pattern.occurrenceCount} | ${pattern.pageCount} | ${escapeMarkdown(pattern.displayId)} |`);
    }
    if (inventory.patterns.length > 20) {
      lines.push("", `_Showing the first 20 of ${inventory.patterns.length} patterns; see \`patterns.csv\` for all rows._`);
    }
    lines.push("");
  }

  const markdownAdvisories = summary.reportSummary?.advisories?.patterns ?? [];
  if (markdownAdvisories.length > 0) {
    lines.push("");
    lines.push("## Editorial, semantic and usability advisories");
    lines.push("");
    lines.push("Native engine warnings that need human judgment. They are not WCAG failures or remediation opportunities.");
    lines.push("");
    lines.push("| Rule | Engine | Instances |");
    lines.push("| --- | --- | ---: |");
    for (const pattern of markdownAdvisories.slice(0, 8)) {
      lines.push(`| ${escapeMarkdown(pattern.rule)} | ${escapeMarkdown(pattern.engine ?? "Sa11y")} | ${Number(pattern.count ?? 0).toLocaleString("en-US")} |`);
    }
  }

  lines.push("## 📊 Detailed Results");
  lines.push("");
  lines.push("Complete scan results for all tested pages:");
  lines.push("");
  lines.push("| Submitted URL | Final URL | Status | HTTP | Redirected | Time (ms) | axe Errors | ALFA Errors | Equal Access Errors | AccessLint Errors | Duplicates | Notes |");
  lines.push("|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|");
  for (const result of summary.results) {
    const status = result.ok ? "OK" : "FAIL";
    const httpCode = result.statusCode ?? "-";
    const redirected = result.redirected ? "yes" : "no";
    const axeUnique = result.axe.counts.failed;
    const alfaUnique = result.alfa.counts.failed;
    const equalAccessUnique = result.equalAccess?.counts?.failed ?? 0;
    const accesslintUnique = result.accesslint?.counts?.failed ?? 0;
    const duplicates = result.duplicateFindingCount ?? 0;
    const notes = result.error || result.alfa.error || result.axe.error || result.equalAccess?.error || result.accesslint?.error || result.pageTitle || "";
    lines.push(`| ${escapeMarkdown(result.submittedUrl)} | ${escapeMarkdown(result.finalUrl)} | ${status} | ${httpCode} | ${redirected} | ${result.elapsedMs} | ${axeUnique} | ${alfaUnique} | ${equalAccessUnique} | ${accesslintUnique} | ${duplicates} | ${escapeMarkdown(notes)} |`);

    if (result.alfa.failedRules.length > 0) {
      const formattedRules = result.alfa.failedRules.map(rule => {
        const ruleInfo = formatAlfaRule(rule);
        return ruleInfo.description ? `${ruleInfo.id} (${ruleInfo.description})` : ruleInfo.id;
      });
      lines.push(`|  |  |  |  |  |  |  |  |  |  | ALFA failed rules: ${escapeMarkdown(formattedRules.join(", "))} |`);
    }
    if (result.axe.failedRules.length > 0) {
      lines.push(`|  |  |  |  |  |  |  |  |  |  | axe failed rules: ${escapeMarkdown(result.axe.failedRules.join(", "))} |`);
    }
    if ((result.equalAccess?.failedRules || []).length > 0) {
      lines.push(`|  |  |  |  |  |  |  |  |  |  | Equal Access failed rules: ${escapeMarkdown(result.equalAccess.failedRules.join(", "))} |`);
    }
    if ((result.accesslint?.failedRules || []).length > 0) {
      lines.push(`|  |  |  |  |  |  |  |  |  |  | AccessLint failed rules: ${escapeMarkdown(result.accesslint.failedRules.join(", "))} |`);
    }
  }
  lines.push("");

  // Add detailed failure information section
  lines.push("## Detailed Failure Information (ALFA)");
  lines.push("");

  for (const result of summary.results) {
    if (!result.alfa.failures || result.alfa.failures.length === 0) {
      continue;
    }

    lines.push(`### ${escapeMarkdown(result.submittedUrl)}`);
    lines.push("");

    // Group failures by rule
    const failuresByRule = new Map();
    for (const failure of result.alfa.failures.filter((entry) => !entry.isDuplicate)) {
      if (!failuresByRule.has(failure.rule)) {
        failuresByRule.set(failure.rule, []);
      }
      failuresByRule.get(failure.rule).push(failure);
    }

    for (const [rule, failures] of failuresByRule) {
      const ruleInfo = formatAlfaRule(rule);
      const ruleDisplay = ruleInfo.description
        ? `${ruleInfo.id}: ${ruleInfo.description}`
        : ruleInfo.id;
      lines.push(`#### Rule: [${ruleDisplay}](${rule})`);
      // Show WCAG criteria from ALFA rule metadata
      if (ruleInfo.wcagCriteria && ruleInfo.wcagCriteria.length > 0) {
        const scLinks = ruleInfo.wcagCriteria.map(sc => `[SC ${sc}](${wcagScUrl(sc)})`).join(", ");
        const levelBadge = ruleInfo.conformanceLevel ? ` (Level ${ruleInfo.conformanceLevel})` : "";
        lines.push(`**WCAG**: ${scLinks}${levelBadge}`);
      } else if (ruleInfo.conformanceLevel === "best-practice") {
        lines.push(`**WCAG**: Best Practice`);
      }
      lines.push("");

      for (let i = 0; i < failures.length && i < MAX_FAILURES_PER_RULE; i++) {
        const failure = failures[i];
        lines.push(`**Failure ${i + 1}:**`);
        if (failure.firstSeenAt) {
          const dateStr = formatFirstSeenDate(failure.firstSeenAt);
          lines.push(`- First identified: ${dateStr}`);
        }
        const corroborationLine = formatCorroborationLine(failure.corroboratedBy);
        if (corroborationLine) {
          lines.push(corroborationLine);
        }
        if (failure.message) {
          lines.push(`- Message: ${escapeMarkdown(failure.message)}`);
        }
        if (failure.html) {
          lines.push(`- HTML: \`${escapeMarkdown(failure.html)}\``);
        }
        if (failure.xpath) {
          lines.push(`- XPath: \`${escapeMarkdown(failure.xpath)}\``);
        }
        lines.push("");
      }

      if (failures.length > MAX_FAILURES_PER_RULE) {
        lines.push(`*... and ${failures.length - MAX_FAILURES_PER_RULE} more failures for this rule*`);
        lines.push("");
      }
    }
  }

  // Add detailed failure information section for axe
  lines.push("## Detailed Failure Information (axe)");
  lines.push("");

  for (const result of summary.results) {
    if (!result.axe.failures || result.axe.failures.length === 0) {
      continue;
    }

    lines.push(`### ${escapeMarkdown(result.submittedUrl)}`);
    lines.push("");

    // Group failures by rule
    const axeFailuresByRule = new Map();
    for (const failure of result.axe.failures.filter((entry) => !entry.isDuplicate)) {
      const ruleKey = failure.rule || "unknown";
      if (!axeFailuresByRule.has(ruleKey)) {
        axeFailuresByRule.set(ruleKey, []);
      }
      axeFailuresByRule.get(ruleKey).push(failure);
    }

    for (const [rule, failures] of axeFailuresByRule) {
      const ruleUrl = failures[0].ruleUrl || `https://dequeuniversity.com/rules/axe/${axeVersion}/${rule}`;
      lines.push(`#### Rule: [${rule}](${ruleUrl})`);
      if (failures[0].impact) {
        lines.push(`**Impact**: ${failures[0].impact}`);
      }
      // Show WCAG criteria from the axe tags captured at scan time
      const wcagInfo = formatWcagFromTags(failures[0].wcagSc || []);
      if (wcagInfo.scs.length > 0) {
        const scLinks = wcagInfo.scs.map(sc => `[SC ${sc}](${wcagScUrl(sc)})`).join(", ");
        const levelBadge = wcagInfo.level ? ` (Level ${wcagInfo.level})` : "";
        lines.push(`**WCAG**: ${scLinks}${levelBadge}`);
      } else if (wcagInfo.level === "best-practice") {
        lines.push(`**WCAG**: Best Practice`);
      }
      lines.push("");

      for (let i = 0; i < failures.length && i < MAX_FAILURES_PER_RULE; i++) {
        const failure = failures[i];
        lines.push(`**Failure ${i + 1}:**`);
        if (failure.firstSeenAt) {
          const dateStr = formatFirstSeenDate(failure.firstSeenAt);
          lines.push(`- First identified: ${dateStr}`);
        }
        const corroborationLine = formatCorroborationLine(failure.corroboratedBy);
        if (corroborationLine) {
          lines.push(corroborationLine);
        }
        if (failure.message) {
          lines.push(`- Message: ${escapeMarkdown(failure.message)}`);
        }
        if (failure.html) {
          lines.push(`- HTML: \`${escapeMarkdown(failure.html)}\``);
        }
        if (failure.xpath) {
          lines.push(`- XPath: \`${escapeMarkdown(failure.xpath)}\``);
        }
        lines.push("");
      }

      if (failures.length > MAX_FAILURES_PER_RULE) {
        lines.push(`*... and ${failures.length - MAX_FAILURES_PER_RULE} more failures for this rule*`);
        lines.push("");
      }
    }
  }

  const coverageMarkdown = formatAssessmentCoverageMarkdown(summary);
  if (coverageMarkdown) {
    lines.push("");
    lines.push(coverageMarkdown.trimEnd());
  }

  return `${lines.join("\n")}\n`;
}

/**
 * Wrap specific H2 sections in <details>/<summary> accordion elements.
 * @param {string} html - HTML body content
 * @returns {string} HTML with target sections wrapped in accordions
 */
function wrapSectionsInAccordions(html) {
  // These headings are hardcoded strings from toMarkdownReport – safe to embed directly.
  const ACCORDION_HEADINGS = new Set([
    '🔧 Most Common Issues (ALFA)',
    '🔧 Most Common Issues (axe)',
    '🔍 Cross-Page Patterns: Common HTML Issues',
    '📊 Detailed Results',
    'Detailed Failure Information (ALFA)',
    'Detailed Failure Information (axe)',
  ]);

  // Split by <h2>…</h2> tags (capturing group keeps delimiters in the array).
  // H2 headings from markdown conversion never contain newlines or nested tags.
  const parts = html.split(/(<h2>[^<]*<\/h2>)/);

  const result = [];
  let i = 0;
  while (i < parts.length) {
    const part = parts[i];
    const h2Match = part.match(/^<h2>([^<]*)<\/h2>$/);

    if (h2Match && i + 1 < parts.length) {
      const headingText = h2Match[1];
      const content = parts[i + 1];

      if (ACCORDION_HEADINGS.has(headingText)) {
        result.push(
          `<details class="accordion-section">\n` +
          `<summary class="accordion-header"><h2>${headingText}</h2></summary>\n` +
          `<div class="accordion-content">\n${content}</div>\n` +
          `</details>\n`
        );
        i += 2; // consume both the h2 tag and its content
      } else {
        result.push(part);
        i++;
      }
    } else {
      result.push(part);
      i++;
    }
  }

  return result.join('');
}

/**
 * Convert markdown to HTML with basic styling
 * @param {string} markdown - Markdown content
 * @param {object} summary - Report summary for metadata
 * @returns {string} HTML content
 */
export function markdownToHtml(markdown, summary) {
  let html = markdown;

  // First, protect escaped pipes in content by temporarily replacing them
  html = html.replace(/\\\|/g, '&#124;');

  // Escape HTML in code blocks and inline code first
  html = html.replace(/`([^`]+)`/g, (match, code) => {
    return `<code>${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`;
  });

  // Tables - Convert markdown tables to HTML (do this before other conversions)
  const tableRegex = /^\|(.+)\|\n\|[-:\s|]+\|\n((?:\|.+\|\n?)+)/gm;
  html = html.replace(tableRegex, (match, header, rows) => {
    // Parse header
    const headerCells = header.split('|')
      .map(cell => cell.trim())
      .filter(cell => cell.length > 0)
      .map(cell => `<th>${cell}</th>`)
      .join('');

    // Parse rows
    const rowsHtml = rows.trim().split('\n').map(row => {
      const cells = row.substring(1, row.length - 1) // Remove leading and trailing |
        .split('|')
        .map(cell => `<td>${cell.trim()}</td>`)
        .join('');
      return `<tr>${cells}</tr>`;
    }).join('\n');

    return `<table>\n<thead>\n<tr>${headerCells}</tr>\n</thead>\n<tbody>\n${rowsHtml}\n</tbody>\n</table>`;
  });

  // Headers
  html = html.replace(/^#### (.*$)/gim, '<h4>$1</h4>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

  // Bold and italic (non-greedy matching)
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

  // Links - [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

  // Blockquotes
  html = html.replace(/^&gt; (.*)$/gim, '<blockquote>$1</blockquote>');
  html = html.replace(/^> (.*)$/gim, '<blockquote>$1</blockquote>');

  // Lists
  html = html.replace(/^\* (.*)$/gim, '<li>$1</li>');
  html = html.replace(/^- (.*)$/gim, '<li>$1</li>');

  // Wrap consecutive list items in ul
  html = html.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');

  // Post-process the Detailed Results table: merge continuation rows (rows with
  // all empty cells except the last) into collapsible <details> elements within
  // the preceding URL row's last cell. Done after list conversion to avoid
  // double-wrapping the <li> elements added in the details block.
  //
  // Continuation rows have at least this many leading empty <td></td> cells.
  // The Detailed Results table has 11 data columns; continuation rows omit all
  // of them and only populate the last (Notes) column, so ≥5 empty leading cells
  // is a reliable signal that the row carries scanner failure details.
  const MIN_EMPTY_CELLS_FOR_CONTINUATION = 5;
  html = html.replace(
    /(<h2>📊 Detailed Results<\/h2>[\s\S]*?<tbody>\n?)([\s\S]*?)(\n?<\/tbody>)/,
    (match, before, tbody, after) => {
      const rows = tbody.trim().split('\n').filter(r => r.trim().length > 0);
      const groups = [];
      for (const row of rows) {
        // Continuation rows start with multiple consecutive empty <td></td> cells
        const continuationPattern = new RegExp(`^<tr>(<td><\/td>){${MIN_EMPTY_CELLS_FOR_CONTINUATION},}`);
        if (continuationPattern.test(row) && groups.length > 0) {
          // Extract content from the last <td> cell using lastIndexOf for reliability
          const lastTdStart = row.lastIndexOf('<td>');
          const lastTdEnd = row.lastIndexOf('</td>');
          if (lastTdStart !== -1 && lastTdEnd > lastTdStart) {
            const content = row.substring(lastTdStart + 4, lastTdEnd);
            groups[groups.length - 1].continuations.push(content);
          }
        } else {
          groups.push({ row, continuations: [] });
        }
      }
      const outputRows = groups.map(({ row, continuations }) => {
        if (continuations.length === 0) return row;
        const items = continuations.map(c => `<li>${c}</li>`).join('');
        const scannerCount = continuations.length;
        const label = `View failed rules (${scannerCount} scanner${scannerCount !== 1 ? 's' : ''})`;
        const detailsHtml = `<details><summary>${label}</summary><ul>${items}</ul></details>`;
        return row.replace(/<\/td><\/tr>$/, `${detailsHtml}</td></tr>`);
      });
      return before + outputRows.join('\n') + after;
    }
  );

  // Paragraphs - wrap non-HTML lines in <p> tags
  const lines = html.split('\n');
  const processedLines = [];
  let inParagraph = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Skip empty lines
    if (!line) {
      if (inParagraph) {
        processedLines.push('</p>');
        inParagraph = false;
      }
      processedLines.push('');
      continue;
    }

    // Check if line is already HTML
    if (line.startsWith('<')) {
      if (inParagraph) {
        processedLines.push('</p>');
        inParagraph = false;
      }
      processedLines.push(line);
    } else {
      // Regular text line
      if (!inParagraph) {
        processedLines.push('<p>');
        inParagraph = true;
      }
      processedLines.push(line);
    }
  }

  if (inParagraph) {
    processedLines.push('</p>');
  }

  const bodyContent = processedLines.join('\n');

  // Create full HTML document with styling
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeMarkdown(summary.scanTitle || `Scan Report #${summary.issueNumber}`)}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      line-height: 1.6;
      color: #24292f;
      background-color: #f6f8fa;
      padding: 2rem;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
    }
    
    h1 {
      color: #0969da;
      margin-bottom: 1rem;
      font-size: 2rem;
      border-bottom: 1px solid #d0d7de;
      padding-bottom: 0.5rem;
    }
    
    h2 {
      color: #24292f;
      margin-top: 2rem;
      margin-bottom: 1rem;
      font-size: 1.5rem;
      border-bottom: 1px solid #d0d7de;
      padding-bottom: 0.5rem;
    }
    
    h3 {
      color: #24292f;
      margin-top: 1.5rem;
      margin-bottom: 0.75rem;
      font-size: 1.25rem;
    }
    
    h4 {
      color: #57606a;
      margin-top: 1rem;
      margin-bottom: 0.5rem;
      font-size: 1rem;
    }
    
    p {
      margin-bottom: 1rem;
    }
    
    a {
      color: #0969da;
      text-decoration: none;
    }
    
    a:hover {
      text-decoration: underline;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0;
      overflow-x: auto;
      display: block;
    }
    
    table thead {
      display: table;
      width: 100%;
      table-layout: fixed;
    }
    
    table tbody {
      display: table;
      width: 100%;
      table-layout: fixed;
    }
    
    th, td {
      padding: 0.75rem;
      text-align: left;
      border: 1px solid #d0d7de;
      word-wrap: break-word;
    }
    
    th {
      background-color: #f6f8fa;
      font-weight: 600;
      color: #24292f;
    }
    
    tr:nth-child(even) {
      background-color: #f6f8fa;
    }
    
    details {
      margin-top: 0.5rem;
    }
    
    summary {
      cursor: pointer;
      color: #0969da;
      font-size: 0.875rem;
      padding: 0.25rem 0;
    }
    
    summary:hover {
      text-decoration: underline;
    }
    
    details ul {
      margin: 0.5rem 0 0 1rem;
      padding: 0;
      list-style: disc;
    }
    
    details li {
      margin-bottom: 0.25rem;
      font-size: 0.875rem;
      color: #57606a;
    }
    
    ul {
      margin-left: 2rem;
      margin-bottom: 1rem;
    }
    
    li {
      margin-bottom: 0.5rem;
    }
    
    code {
      background-color: #f6f8fa;
      padding: 0.2rem 0.4rem;
      border-radius: 3px;
      font-family: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Menlo, Courier, monospace;
      font-size: 0.875em;
    }
    
    blockquote {
      border-left: 4px solid #d0d7de;
      padding-left: 1rem;
      margin: 1rem 0;
      color: #57606a;
    }
    
    strong {
      font-weight: 600;
    }
    
    .nav {
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #d0d7de;
    }
    
    .nav a {
      color: #0969da;
      text-decoration: none;
      margin-right: 1.5rem;
    }
    
    .nav a:hover {
      text-decoration: underline;
    }
    
    footer {
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid #d0d7de;
      text-align: center;
      color: #57606a;
    }
    
    footer a {
      color: #0969da;
      text-decoration: none;
      font-weight: 600;
    }
    
    footer a:hover {
      text-decoration: underline;
    }
    
    /* Accordion sections (details/summary) */
    details.accordion-section {
      border: 1px solid #d0d7de;
      border-radius: 6px;
      margin: 1.5rem 0;
    }
    
    details.accordion-section > summary.accordion-header {
      padding: 0.75rem 1rem;
      background-color: #f6f8fa;
      cursor: pointer;
      list-style: none;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      border-radius: 6px;
    }
    
    details.accordion-section[open] > summary.accordion-header {
      border-radius: 6px 6px 0 0;
      border-bottom: 1px solid #d0d7de;
    }
    
    details.accordion-section > summary.accordion-header::-webkit-details-marker {
      display: none;
    }
    
    details.accordion-section > summary.accordion-header::marker {
      content: none;
    }
    
    details.accordion-section > summary.accordion-header::before {
      content: '▶';
      font-size: 0.7rem;
      color: #57606a;
      flex-shrink: 0;
      transition: transform 0.15s ease;
    }
    
    details.accordion-section[open] > summary.accordion-header::before {
      transform: rotate(90deg);
    }
    
    details.accordion-section > summary.accordion-header h2 {
      margin: 0;
      padding: 0;
      border: none;
      font-size: 1.25rem;
      color: #24292f;
    }
    
    details.accordion-section > summary.accordion-header:hover {
      background-color: #eaeef2;
    }
    
    details.accordion-section > summary.accordion-header:focus-visible {
      outline: 2px solid #0969da;
      outline-offset: -2px;
    }
    
    .accordion-content {
      padding: 1rem 1.5rem;
    }
  </style>
</head>
<body>
  <div class="container">
    <nav class="nav">
      <a href="../../../../../../index.html">Submit URLs</a>
      <a href="../../../../../../reports.html">View Reports</a>
      <a href="${summary.issueUrl}" target="_blank" rel="noopener">View Issue #${summary.issueNumber}</a>
    </nav>
    
    ${wrapSectionsInAccordions(bodyContent)}
    
    <footer>
      <a href="https://github.com/mgifford/alfa-scan">Join our GitHub Community</a>
    </footer>
  </div>
</body>
</html>`;
}

// A graceful cancellation stops acquiring new URLs but still publishes what
// was completed. It is intentionally module-scoped: the signal handlers are
// registered only in the CLI entry point, never when tests import the module.
let shutdownRequested = false;
let activeDiagnostics = null;

async function main() {
  shutdownRequested = false;
  const scanStartTime = Date.now();
  // Positional arguments keep their meaning; --assisted is additive and the
  // default scan behaves exactly as before when it is absent.
  const scanArgs = resolveScanArgs(process.argv.slice(2));
  for (const warning of scanArgs.warnings) {
    console.error(`[args] ${warning}`);
  }
  const issueEventPath = scanArgs.issueEventPath;
  const outputDir = scanArgs.outputDir;
  let assistedRequested = scanArgs.assisted;
  let fullEvidence = scanArgs.fullEvidence === true;
  let earlRequested = scanArgs.earlExport === true;
  let technologyEvidenceRequested = scanArgs.technologyEvidence === true;
  const userPreferenceEvidenceRequested = scanArgs.userPreferenceEvidence === true;
  if (fullEvidence) {
    console.error(`[report] full evidence profile (${scanArgs.fullEvidenceSource ?? "requested"}); compact is the default`);
  }
  if (earlRequested) {
    console.error(`[earl] optional EARL JSON-LD export requested (${scanArgs.earlExportSource ?? "requested"})`);
  }
  if (technologyEvidenceRequested) {
    console.error(`[technology] optional technology observation evidence requested (${scanArgs.technologyEvidenceSource ?? "requested"})`);
  }
  if (userPreferenceEvidenceRequested) {
    console.error(`[user-preferences] optional passive user-preference evidence requested (${scanArgs.userPreferenceEvidenceSource ?? "requested"})`);
  }
  if (!issueEventPath) {
    console.error("Usage: node scanner/run-scan.mjs <issue-event-json-file> [output-dir] [--assisted] [--full-evidence] [--earl-export] [--technology-evidence] [--user-preference-evidence] [--screen-reader-transcript] [--resume] [--audit-manifest=<path>]");
    process.exit(1);
  }

  const event = JSON.parse(readFileSync(issueEventPath, "utf8"));
  const parsed = parseScanIssue(event);
  if (!parsed.ok || !parsed.value) {
    console.error(JSON.stringify(parsed, null, 2));
    process.exit(1);
  }

  if (!parsed.isRunnableIssue) {
    console.log(JSON.stringify({
      skipped: true,
      reason: "Issue title must start with 'SCAN:', 'WEEKLY:', 'MONTHLY:', 'QUARTERLY:', or a weekday prefix"
    }, null, 2));
    process.exit(0);
  }

  const request = parsed.value;

  // A scheduled worker may pass the frozen audit manifest. It records the
  // engine set, resolved browser and website scope once per audit so a retry
  // or a recovered run evaluates the intended work instead of re-randomizing.
  let auditManifest = null;
  if (scanArgs.auditManifestPath) {
    try {
      auditManifest = JSON.parse(readFileSync(scanArgs.auditManifestPath, "utf8"));
    } catch (error) {
      console.error(`[audit] Cannot read manifest ${scanArgs.auditManifestPath}: ${error.message}`);
      process.exit(1);
    }
    if (Number(auditManifest.issueNumber) !== Number(request.issueNumber)) {
      console.error(`[audit] Manifest belongs to issue ${auditManifest.issueNumber}, not ${request.issueNumber}`);
      process.exit(1);
    }
    const frozen = auditManifest.configuration ?? {};
    if (Array.isArray(frozen.engines) && frozen.engines.length > 0) {
      request.engines = [...frozen.engines];
      console.error(`[audit] Using frozen engines: ${request.engines.join(", ")}`);
    }
    // parse-issue already resolves "random" to a concrete browser; the
    // manifest's choice is the one the dispatcher recorded and installed.
    if (frozen.resolvedBrowser) {
      request.browser = frozen.resolvedBrowser;
      console.error(`[audit] Using resolved browser: ${request.browser}`);
    }
    if (frozen.viewport) request.viewport = frozen.viewport;
    if (frozen.colorScheme) request.colorScheme = frozen.colorScheme;
    if (Array.isArray(frozen.requestedUrls) && frozen.requestedUrls.length > 0) {
      request.requestedUrls = [...frozen.requestedUrls];
      console.error(`[audit] Using ${request.requestedUrls.length} frozen URL(s) from the audit manifest`);
    }
    if (frozen.crawlBaseUrl) {
      parsed.crawlBaseUrl = frozen.crawlBaseUrl;
      // Manifests created before the needsCrawl fix can have crawlBaseUrl set
      // while needsCrawl is false. A crawl base is evidence discovery was
      // requested, so treat that combination as legacy and crawl.
      parsed.needsCrawl = frozen.needsCrawl === true || Boolean(frozen.crawlBaseUrl);
      if (Number.isInteger(frozen.crawlPageCount)) parsed.crawlPageCount = frozen.crawlPageCount;
    }
  }

  if (!assistedRequested && request.assisted === true) {
    assistedRequested = true;
    console.error("[assisted] requested by the issue field or ASSISTED title keyword");
  }
  if (!fullEvidence && request.fullEvidence === true) {
    fullEvidence = true;
    console.error("[report] full evidence requested by the issue field");
  }
  if (!earlRequested && request.earlExport === true) {
    earlRequested = true;
    console.error("[earl] optional EARL JSON-LD export requested by the issue field or EARL title keyword");
  }
  if (!technologyEvidenceRequested && request.technologyEvidence === true) {
    technologyEvidenceRequested = true;
    console.error("[technology] optional technology observation evidence requested by the issue field or TECH title keyword");
  }
  const screenReaderTranscriptRequested = scanArgs.screenReaderTranscript || request.screenReaderTranscript === true;
  if (screenReaderTranscriptRequested) {
    console.error("[screen-reader] optional simulated screen reader transcript requested");
  }
  const engines = request.engines || ["all"];
  // axe always runs; ensure it's reflected in the engines list for reporting
  if (!engines.includes("all") && !engines.includes("axe")) {
    engines.push("axe");
  }
  const remediateMode = parsed.remediate === true;
  if (remediateMode) {
    console.error("[ai-remediation] REMEDIATE keyword detected — AI suggestions will be generated after scan");
  }
  const scanContext = buildScanContext({
    viewport: request.viewport,
    colorScheme: request.colorScheme,
    browser: request.browser
  });
  request.viewport = scanContext.viewport;
  request.colorScheme = scanContext.colorScheme;
  request.browser = scanContext.browser;
  // Convert pageLoadDelay from seconds (as stored in request) to milliseconds
  const pageLoadDelayMs = (request.pageLoadDelay ?? 2) * 1000;
  console.error(`Page load delay: ${pageLoadDelayMs}ms`);
  console.error(`Scan context: ${formatViewportSummary(scanContext)} | ${scanContext.colorScheme} | ${scanContext.browser}`);
  if (scanContext.browser !== "chromium" && (engines.includes("all") || engines.some((engine) => ["alfa", "equalaccess", "qualweb"].includes(engine)))) {
    console.error(`[scan-context] Browser '${scanContext.browser}' applies to Playwright-based scans. ALFA, Equal Access, and QualWeb keep their existing browser stacks.`);
  }

  // When crawl mode is detected (issue title is a URL with no body URLs),
  // discover URLs via sitemap.xml or page crawl before scanning.
  let discoveredUrls = null;
  if (parsed.needsCrawl && parsed.crawlBaseUrl) {
    console.error(`[crawl] Crawl mode: discovering URLs for ${parsed.crawlBaseUrl}`);
    try {
      const crawledUrls = await crawlSiteForUrls(
        parsed.crawlBaseUrl,
        parsed.crawlPageCount ?? 50,
        TIMEOUTS.FETCH_TIMEOUT,
        auditManifest?.scope ? { scope: auditManifest.scope } : {}
      );
      if (crawledUrls.length > 0) {
        discoveredUrls = crawledUrls;
        request.requestedUrls = crawledUrls;
        console.error(`[crawl] Discovered ${crawledUrls.length} URLs to scan`);
      } else {
        console.error(`[crawl] No URLs discovered; falling back to base URL only`);
      }
    } catch (err) {
      console.error(`[crawl] Crawl failed: ${err.message}; falling back to base URL only`);
    }
  }

  const validation = await validateTargetsWithDns(request.requestedUrls);
  const acceptedTargets = validation.accepted;
  const { targets: scanTargets, skippedDueToPageCap } = applyScanUrlCap(acceptedTargets, SCAN_POLICY.maxUrls);

  if (skippedDueToPageCap > 0) {
    console.warn(`WARNING: URL cap reached. ${acceptedTargets.length} URLs were accepted; only the first ${SCAN_POLICY.maxUrls} will be scanned.`);
    console.warn(`Tip: Split larger URL lists into separate scan issues; the cap protects report size and GitHub limits.`);
  }

  if (acceptedTargets.length > LARGE_SCAN_URL_WARNING_THRESHOLD) {
    console.warn(`WARNING: Large scan (${acceptedTargets.length} URLs exceeds the recommended ${LARGE_SCAN_URL_WARNING_THRESHOLD}-URL guideline).`);
    console.warn(`Tip: Consider splitting into multiple scan issues (100-150 URLs each) to reduce the risk of hitting the total scan timeout.`);
  }

  const auditId = process.env.OPEN_SCANS_AUDIT_ID || auditManifest?.auditId || null;
  // Scope applies to URLs this audit discovered. URLs typed into the issue are
  // explicit authorisation and may legitimately redirect (http -> https, apex
  // to www), so they are not restricted here.
  const scopeForRedirects = parsed.needsCrawl && auditManifest?.scope ? auditManifest.scope : null;
  const targetKeys = scanTargets.map((target) => target.normalizedUrl);
  let reusableResults = new Map();
  if (scanArgs.resume) {
    const loaded = loadReusableResults(outputDir, {
      issueNumber: request.issueNumber,
      auditId,
      targets: targetKeys
    });
    reusableResults = loaded.reusable;
    if (loaded.problems.length > 0) {
      console.error(`[resume] Ignored ${loaded.problems.length} damaged checkpoint line(s)`);
    }
    if (loaded.reason === "issue-mismatch" || loaded.reason === "audit-mismatch") {
      console.error(`[resume] Not reusing checkpoint: ${loaded.reason}`);
    } else {
      console.error(`[resume] Reusing ${reusableResults.size} completed URL result(s) from ${loaded.path}`);
    }
  }
  try {
    writeCheckpointHeader(outputDir, {
      issueNumber: request.issueNumber,
      auditId,
      engines,
      engineVersions: getInstalledEngineVersions(),
      targets: targetKeys
    });
  } catch (error) {
    console.error(`[checkpoint] ${error.message}`);
    process.exit(1);
  }

  const results = [];
  let skippedDueToTimeout = 0;
  let skippedDueToErrAborted = 0;
  let consecutiveErrAbortedCount = 0;
  let reusedCount = 0;
  let interrupted = false;
  const recentPageNavigationMs = [];

  for (const target of scanTargets) {
    if (shutdownRequested) {
      interrupted = true;
      skippedDueToTimeout = scanTargets.length - results.length;
      console.error(`[shutdown] Stopping before ${target.submittedUrl}; publishing ${results.length}/${scanTargets.length} URL result(s).`);
      break;
    }

    const elapsedTime = Date.now() - scanStartTime;

    // Stop before starting another URL when the remaining wall clock is inside
    // the report/write buffer. This is the point where new pages stop being
    // scanned; a URL already in progress is allowed to finish.
    const scanBudgetMs = SCAN_POLICY.totalScanTimeoutMs - SCAN_POLICY.timeoutBufferMs;
    if (elapsedTime > scanBudgetMs) {
      console.error(`Approaching total scan timeout limit (${SCAN_POLICY.totalScanTimeoutMs / 60000} minutes; ${SCAN_POLICY.timeoutBufferMs / 60000} minute buffer). Stopping scan.`);
      skippedDueToTimeout = scanTargets.length - results.length;
      break;
    }

    const reusable = reusableResults.get(String(target.normalizedUrl)) ??
      reusableResults.get(String(target.submittedUrl));
    const adaptivePageLoadDelayMs = computeAdaptivePageLoadDelayMs(recentPageNavigationMs, pageLoadDelayMs);
    if (reusable) {
      const retryPlan = planEngineRetry({ result: reusable, engines });
      if (!retryPlan.needsRetry) {
        results.push(reusable);
        reusedCount++;
        console.error(`[resume] [${results.length}/${scanTargets.length}] Reused checkpoint for ${target.submittedUrl} (not rescanned)`);
        continue;
      }
      console.error(
        `[resume] [${results.length + 1}/${scanTargets.length}] Retrying only ${retryPlan.retry.join(", ")} for ${target.submittedUrl}`
      );
      const retried = await scanOneUrl(
        target,
        engines,
        adaptivePageLoadDelayMs,
        scanContext,
        scopeForRedirects,
        {
          captureEarl: earlRequested,
          captureUserPreferenceEvidence: userPreferenceEvidenceRequested,
          preservedResult: reusable,
          retryKeys: retryPlan.retry,
          allEngineKeys: retryPlan.keys,
          scannersToRun: {
            runAxe: retryPlan.retry.includes("axe"),
            runAlfa: retryPlan.retry.includes("alfa"),
            runEqualAccess: retryPlan.retry.includes("equalAccess"),
            runAccesslint: retryPlan.retry.includes("accesslint"),
            runSa11y: retryPlan.retry.includes("sa11y"),
            runQualWeb: retryPlan.retry.includes("qualweb")
          },
          auditId: auditId ?? "audit",
          attemptId: process.env.OPEN_SCANS_ATTEMPT_ID || "attempt",
          browserProfileId: scanContext.browser,
          configurationHash: configurationHashFor(auditManifest?.configuration)
        }
      );
      results.push(retried);
      try {
        appendResult(outputDir, retried, target);
      } catch (error) {
        console.error(`[checkpoint] Failed to record ${target.submittedUrl}: ${error.message}`);
      }
      continue;
    }

    const delayNote = recentPageNavigationMs.length > 0
      ? ` (adaptive from last ${recentPageNavigationMs.length} pages, cap ${PAGE_LOAD_DELAY_CAP_MS}ms)`
      : " (baseline)";
    console.error(`Page load delay: ${adaptivePageLoadDelayMs}ms${delayNote}`);

    let result = await scanOneUrl(
      target,
      engines,
      adaptivePageLoadDelayMs,
      scanContext,
      scopeForRedirects,
      {
        captureEarl: earlRequested,
        captureUserPreferenceEvidence: userPreferenceEvidenceRequested,
        auditId: auditId ?? "audit",
        attemptId: process.env.OPEN_SCANS_ATTEMPT_ID || "attempt",
        browserProfileId: scanContext.browser,
        configurationHash: configurationHashFor(auditManifest?.configuration)
      }
    );

    // One immediate retry keeps a transient engine/URL failure from waiting
    // hours for the next dispatcher. The overall scan budget still bounds it;
    // a failed retry is checkpointed and counted as a failed evaluation.
    const engineRetry = planEngineRetry({ result, engines });
    const retryBudgetAvailable = Date.now() - scanStartTime < scanBudgetMs - 60_000;
    if (!shutdownRequested && retryBudgetAvailable && engineRetry.needsRetry && !engineRetry.excluded) {
      const retryKeys = result.error ? engineRetry.keys : engineRetry.retry;
      console.error(
        `[retry] ${target.submittedUrl}: retrying ${retryKeys.join(", ")} once within this run`
      );
      result = await scanOneUrl(
        target,
        engines,
        adaptivePageLoadDelayMs,
        scanContext,
        scopeForRedirects,
        {
          captureEarl: earlRequested,
          captureUserPreferenceEvidence: userPreferenceEvidenceRequested,
          preservedResult: result.error ? null : result,
          retryKeys,
          allEngineKeys: engineRetry.keys,
          scannersToRun: {
            runAxe: retryKeys.includes("axe"),
            runAlfa: retryKeys.includes("alfa"),
            runEqualAccess: retryKeys.includes("equalAccess"),
            runAccesslint: retryKeys.includes("accesslint"),
            runSa11y: retryKeys.includes("sa11y"),
            runQualWeb: retryKeys.includes("qualweb")
          },
          auditId: auditId ?? "audit",
          attemptId: process.env.OPEN_SCANS_ATTEMPT_ID || "attempt",
          browserProfileId: scanContext.browser,
          configurationHash: configurationHashFor(auditManifest?.configuration)
        }
      );
    }

    results.push(result);
    try {
      appendResult(outputDir, result, target);
    } catch (error) {
      // A checkpoint failure must not discard the in-memory result or stop the
      // scan; it is reported so the missing recovery guarantee is visible.
      console.error(`[checkpoint] Failed to record ${target.submittedUrl}: ${error.message}`);
    }

    const observedPageNavigationMs = result.timings?.pageNavigationMs;
    if (Number.isFinite(observedPageNavigationMs) && observedPageNavigationMs > 0) {
      recentPageNavigationMs.push(observedPageNavigationMs);
      if (recentPageNavigationMs.length > 10) {
        recentPageNavigationMs.shift();
      }
    }

    // Log progress to help with debugging (stderr to not interfere with JSON output)
    const progress = `[${results.length}/${scanTargets.length}]`;
    if (result.error) {
      console.error(`${progress} Error scanning ${target.submittedUrl}: ${result.error}`);
    } else {
      console.error(`${progress} Scanned ${target.submittedUrl} in ${result.elapsedMs}ms`);
    }

    if (result.timings) {
      const scannerTimingParts = [];
      if (result.timings.fetchMs !== null) {
        scannerTimingParts.push(`fetch=${result.timings.fetchMs}ms`);
      }
      if (result.timings.pageNavigationMs) {
        scannerTimingParts.push(`page=${result.timings.pageNavigationMs}ms`);
      }
      if (result.timings.pageLoadDelayMs !== undefined) {
        scannerTimingParts.push(`settle=${result.timings.pageLoadDelayMs}ms`);
      }
      const axeTimingMs = result.timings.scannerMs?.axe;
      const accesslintTimingMs = result.timings.scannerMs?.accesslint;
      if (axeTimingMs !== null && axeTimingMs !== undefined) {
        scannerTimingParts.push(`axe=${axeTimingMs}ms`);
      }
      if (accesslintTimingMs !== null && accesslintTimingMs !== undefined) {
        scannerTimingParts.push(`accesslint=${accesslintTimingMs}ms`);
      }
      scannerTimingParts.push(`total=${result.timings.totalMs ?? result.elapsedMs}ms`);
      console.error(`${progress} Timing: ${scannerTimingParts.join(", ")}`);
    }

    // Track consecutive net::ERR_ABORTED errors across scanner results.
    // ERR_ABORTED occurs when Chrome aborts navigation (e.g., PDF or binary content).
    // Repeated failures indicate a problematic URL pattern; stopping early prevents OOM.
    if (hasErrAbortedError(result)) {
      consecutiveErrAbortedCount++;
      console.error(`net::ERR_ABORTED detected for ${target.submittedUrl} (${consecutiveErrAbortedCount} consecutive)`);
      if (consecutiveErrAbortedCount >= ERR_ABORTED_THRESHOLD) {
        console.error(`Reached ${ERR_ABORTED_THRESHOLD} consecutive net::ERR_ABORTED errors. Finalizing report with ${results.length} scanned URLs.`);
        skippedDueToErrAborted = acceptedTargets.length - results.length;
        break;
      }
    } else {
      // Reset consecutive counter on a successful (or non-ERR_ABORTED) scan
      consecutiveErrAbortedCount = 0;
    }
  }

  // Evaluation envelopes are recovery metadata: keep them in the checkpoint
  // (written above) but do not add them to the published report result schema.
  for (const result of results) {
    if (result && Object.hasOwn(result, "engineOutcomes")) delete result.engineOutcomes;
  }

  try {
    markCheckpointFinished(outputDir, {
      reason: interrupted
        ? "signal"
        : skippedDueToTimeout > 0
          ? "timeout"
          : skippedDueToErrAborted > 0
            ? "err-aborted"
            : "complete",
      scannedCount: results.length,
      interrupted
    });
  } catch (error) {
    console.error(`[checkpoint] Failed to write the trailer: ${error.message}`);
  }

  const alfaTotals = {
    passed: 0,
    failed: 0,
    uniqueFailed: 0,
    duplicates: 0,
    cantTell: 0,
    inapplicable: 0
  };

  const axeTotals = {
    passed: 0,
    failed: 0,
    uniqueFailed: 0,
    duplicates: 0,
    cantTell: 0,
    inapplicable: 0
  };

  const equalAccessTotals = {
    passed: 0,
    failed: 0,
    uniqueFailed: 0,
    duplicates: 0,
    cantTell: 0,
    inapplicable: 0
  };

  const accesslintTotals = {
    passed: 0,
    failed: 0,
    uniqueFailed: 0,
    duplicates: 0,
    cantTell: 0,
    inapplicable: 0
  };

  const sa11yTotals = {
    passed: 0,
    failed: 0,
    uniqueFailed: 0,
    duplicates: 0,
    cantTell: 0,
    inapplicable: 0,
    warnings: 0
  };

  const qualwebTotals = {
    passed: 0,
    failed: 0,
    cantTell: 0,
    inapplicable: 0
  };

  // Reflow risk is a single indicator per URL (not rule counts), so its totals
  // are verdict counts across scanned URLs rather than passed/failed/cantTell
  // finding counts.
  const reflowRiskTotals = {
    failed: 0,
    potential: 0,
    passed: 0,
    cantTell: 0,
    notExecuted: 0
  };

  // Semantica11y reports severity-tagged issues (error/warning/suggestion),
  // not pass/fail rule counts, so totals are issue counts by severity —
  // kept separate from WCAG violation counts (axe/alfa/etc.'s counts.failed).
  const semantica11yTotals = {
    errors: 0,
    warnings: 0,
    suggestions: 0,
    notExecuted: 0
  };

  let duplicateFindingTotals = 0;
  let darkModeUrlCount = 0;
  let reducedMotionUrlCount = 0;
  let highContrastUrlCount = 0;
  let forcedColorsUrlCount = 0;
  let reducedTransparencyUrlCount = 0;

  for (const result of results) {
    // A URL that times out has no engine objects. Treat missing engines as
    // zero totals rather than crashing the whole scan after one failed URL.
    const alfa = result.alfa?.counts ?? {};
    alfaTotals.passed += alfa.passed ?? 0;
    alfaTotals.failed += alfa.failed ?? 0;
    alfaTotals.uniqueFailed += result.alfa?.uniqueFailedCount ?? alfa.failed ?? 0;
    alfaTotals.duplicates += result.alfa?.duplicateFailedCount ?? 0;
    alfaTotals.cantTell += alfa.cantTell ?? 0;
    alfaTotals.inapplicable += alfa.inapplicable ?? 0;

    const axe = result.axe?.counts ?? {};
    axeTotals.passed += axe.passed ?? 0;
    axeTotals.failed += axe.failed ?? 0;
    axeTotals.uniqueFailed += result.axe?.uniqueFailedCount ?? axe.failed ?? 0;
    axeTotals.duplicates += result.axe?.duplicateFailedCount ?? 0;
    axeTotals.cantTell += axe.cantTell ?? 0;
    axeTotals.inapplicable += axe.inapplicable ?? 0;

    // Track URLs with dark mode support
    if (result.axe?.darkModeScanned) {
      darkModeUrlCount++;
    }
    // Track URLs supporting other accessibility media queries
    if (result.axe?.mediaQuerySupport?.reducedMotion) {
      reducedMotionUrlCount++;
    }
    if (result.axe?.mediaQuerySupport?.highContrast) {
      highContrastUrlCount++;
    }
    if (result.axe?.mediaQuerySupport?.forcedColors) {
      forcedColorsUrlCount++;
    }
    if (result.axe?.mediaQuerySupport?.reducedTransparency) {
      reducedTransparencyUrlCount++;
    }

    const equalAccess = result.equalAccess?.counts ?? {};
    equalAccessTotals.passed += equalAccess.passed ?? 0;
    equalAccessTotals.failed += equalAccess.failed ?? 0;
    equalAccessTotals.uniqueFailed += result.equalAccess?.uniqueFailedCount ?? equalAccess.failed ?? 0;
    equalAccessTotals.duplicates += result.equalAccess?.duplicateFailedCount ?? 0;
    equalAccessTotals.cantTell += equalAccess.cantTell ?? 0;
    equalAccessTotals.inapplicable += equalAccess.inapplicable ?? 0;

    const accesslint = result.accesslint?.counts ?? {};
    accesslintTotals.passed += accesslint.passed ?? 0;
    accesslintTotals.failed += accesslint.failed ?? 0;
    accesslintTotals.uniqueFailed += result.accesslint?.uniqueFailedCount ?? accesslint.failed ?? 0;
    accesslintTotals.duplicates += result.accesslint?.duplicateFailedCount ?? 0;
    accesslintTotals.cantTell += accesslint.cantTell ?? 0;
    accesslintTotals.inapplicable += accesslint.inapplicable ?? 0;

    const sa11y = result.sa11y?.counts ?? {};
    sa11yTotals.passed += sa11y.passed ?? 0;
    sa11yTotals.failed += sa11y.failed ?? 0;
    sa11yTotals.uniqueFailed += result.sa11y?.uniqueFailedCount ?? sa11y.failed ?? 0;
    sa11yTotals.duplicates += result.sa11y?.duplicateFailedCount ?? 0;
    sa11yTotals.cantTell += sa11y.cantTell ?? 0;
    sa11yTotals.inapplicable += sa11y.inapplicable ?? 0;
    sa11yTotals.warnings += sa11y.warnings ?? 0;

    qualwebTotals.passed += result.qualweb?.counts?.passed ?? 0;
    qualwebTotals.failed += result.qualweb?.counts?.failed ?? 0;
    qualwebTotals.cantTell += result.qualweb?.counts?.cantTell ?? 0;
    qualwebTotals.inapplicable += result.qualweb?.counts?.inapplicable ?? 0;

    if (!result.reflowRisk?.executed) {
      reflowRiskTotals.notExecuted++;
    } else if (result.reflowRisk.result === "failed") {
      reflowRiskTotals.failed++;
    } else if (result.reflowRisk.result === "potential") {
      reflowRiskTotals.potential++;
    } else if (result.reflowRisk.result === "passed") {
      reflowRiskTotals.passed++;
    } else {
      reflowRiskTotals.cantTell++;
    }

    if (!result.semantica11y?.executed) {
      semantica11yTotals.notExecuted++;
    } else {
      semantica11yTotals.errors += result.semantica11y.summary?.errors ?? 0;
      semantica11yTotals.warnings += result.semantica11y.summary?.warnings ?? 0;
      semantica11yTotals.suggestions += result.semantica11y.summary?.suggestions ?? 0;
    }

    duplicateFindingTotals += result.duplicateFindingCount ?? 0;
  }

  const scannedAt = new Date().toISOString();
  const totalElapsedTime = Date.now() - scanStartTime;

  // Phase markers make a post-scan hang diagnosable. The 2026-12-06/07/09
  // runs stopped after "Successfully scanned" with no further output, so the
  // next failure should say which stage it reached.
  activeDiagnostics = createPhaseDiagnostics(outputDir);
  activeDiagnostics.mark("summary-and-coverage");
  console.error("[report] Building summary, observations and coverage artifacts…");

  // ── Fingerprint tracking ──────────────────────────────────────────────────
  // Load the shared fingerprint store (one file per GitHub issue) so we can
  // show "First identified: …" dates for recurring findings.
  // This MUST run before buildEnhancedSummary so that example fingerprints
  // are populated when the HTML/markdown reports are generated.
  mkdirSync(outputDir, { recursive: true });
  const fingerprintStorePath = join(outputDir, "..", "fingerprints.json");
  const fingerprintStore = loadFingerprintStore(fingerprintStorePath);

  let previousReportData = null;
  if (scanArgs.previousReportPath) {
    try {
      const previousReport = JSON.parse(readFileSync(scanArgs.previousReportPath, "utf8"));
      previousReportData = previousReport;
      seedFingerprintStoreFromReport(fingerprintStore, previousReport);
      console.error(`[history] Seeded fingerprints from ${scanArgs.previousReportPath}`);
    } catch (error) {
      console.error(`[history] Could not read previous report ${scanArgs.previousReportPath}: ${error.message}`);
    }
  }

  // Snapshot the fingerprint keys that existed BEFORE this scan so we can
  // compute new-vs-resolved changes.
  const prevFingerprintKeys = new Set(Object.keys(fingerprintStore));

  annotateWithFingerprints(fingerprintStore, results, {
    scannedAt,
    issueNumber: request.issueNumber,
    scanTitle: request.scanTitle || request.issueTitle
  });

  // Collect fingerprints seen in the current scan
  const currFingerprintKeys = collectFingerprintsFromResults(results);

  // Findings that are now review items were still observed, so they must not be
  // listed as gone.
  annotateReviewItems(results);
  for (const result of results) {
    for (const item of result.equalAccess?.reviewItems ?? []) prevFingerprintKeys.delete(item.fingerprint);
  }

  // Compute change-tracking statistics
  const changeTracking = computeChangeTracking(prevFingerprintKeys, currFingerprintKeys, fingerprintStore);

  try {
    writeFileSync(fingerprintStorePath, JSON.stringify(fingerprintStore, null, 2) + "\n", "utf8");
  } catch (err) {
    console.error(`Warning: could not save fingerprint store: ${err.message}`);
  }
  // ─────────────────────────────────────────────────────────────────────────

  // Build enhanced summary AFTER fingerprint annotation so that example
  // objects carry fingerprint / firstSeenAt / patternId values.
  const initialSummary = {
    results
  };
  const enhancedData = buildEnhancedSummary(initialSummary);
  const duplicateTitles = analyzeDuplicateTitles(results);
  const patternInventory = buildPatternInventory(results, { generatedAt: scannedAt });
  const accessibilityContext = buildAccessibilityContext(results, {
    generatedAt: scannedAt,
    scan: { issueNumber: request.issueNumber, issueUrl: request.issueUrl, scanTitle: request.scanTitle || request.issueTitle, scannedAt, engines, scanContext }
  });

  const summary = {
    issueNumber: request.issueNumber,
    issueUrl: request.issueUrl,
    issueTitle: request.issueTitle,
    scanTitle: request.scanTitle || request.issueTitle,
    submittedBy: request.submittedBy,
    engines,
    scanContext,
    scannedAt,
    patternInventory: patternInventory.summary,
    totalElapsedMs: totalElapsedTime,
    totalSubmitted: request.requestedUrls.length,
    acceptedCount: acceptedTargets.length,
    scannedCount: results.length,
    reusedEvaluations: reusedCount,
    interrupted,
    scanUrlCap: SCAN_POLICY.maxUrls,
    skippedDueToTimeout,
    skippedDueToPageCap,
    skippedDueToErrAborted,
    rejectedCount: validation.rejected.length,
    rejected: validation.rejected,
    alfaTotals,
    axeTotals,
    equalAccessTotals,
    accesslintTotals,
    sa11yTotals,
    qualwebTotals,
    reflowRiskTotals,
    semantica11yTotals,
    duplicateFindingTotals,
    darkModeUrlCount,
    reducedMotionUrlCount,
    highContrastUrlCount,
    forcedColorsUrlCount,
    reducedTransparencyUrlCount,
    contrastPreference: summarizeContrastPreference(results.filter(isReliableResult)),
    duplicateTitles,
    results,
    enhanced: enhancedData,
    patternInventory,
    accessibilityContext: {
      schema: accessibilityContext.schema,
      generatedAt: accessibilityContext.generatedAt,
      summary: accessibilityContext.summary,
      artifact: "accessibility-context.json"
    },
    changeTracking,
    engineVersions: getInstalledEngineVersions(),
    engineExecution: getEngineExecution({ results, engines })
  };

  // Sanitize the report before any artifact (JSON/Markdown/HTML/CSV/overlap)
  // is generated from it. Scanned pages can embed credentials (Mapbox
  // tokens, API keys, etc.) that otherwise end up in failure snippets and
  // block the report push via GitHub secret-scanning push protection.
  const redactionStats = { changed: 0 };
  redactStringsDeep(summary, redactionStats);
  if (redactionStats.changed > 0) {
    console.error(`[redact] Sanitized ${redactionStats.changed} string(s) containing potential secrets in report data`);
  }

  try {
    summary.reportSummary = buildReportSummary({ report: summary, previousReport: previousReportData });
  } catch (error) {
    console.error(`[report] Could not build the canonical summary: ${error.message}`);
  }

  // Normalized observation artifact: every failed native observation is kept,
  // with an explicit target-resolution state. Grouping never removes records.
  const observationArtifact = buildObservationArtifact(summary);
  const observationRedaction = { changed: 0 };
  redactStringsDeep(observationArtifact, observationRedaction);
  if (observationRedaction.changed > 0) {
    console.error(`[redact] Sanitized ${observationRedaction.changed} string(s) in observations.json`);
  }
  summary.observationSummary = {
    schemaVersion: observationArtifact.schemaVersion,
    artifact: "observations.json",
    ...observationArtifact.counts
  };

  // Cross-engine correlation: groups equivalent failures on the same resolved
  // target, and keeps related, uncertain and incomparable findings separate.
  const correlationArtifact = correlateObservations(observationArtifact);
  const correlationRedaction = { changed: 0 };
  redactStringsDeep(correlationArtifact, correlationRedaction);
  const actCoverageArtifact = buildActCoverage(observationArtifact);
  const actCoverageRedaction = { changed: 0 };
  redactStringsDeep(actCoverageArtifact, actCoverageRedaction);
  summary.correlationSummary = {
    schemaVersion: correlationArtifact.schemaVersion,
    artifact: "correlation.json",
    algorithm: correlationArtifact.algorithm,
    ...correlationArtifact.counts,
    reconciliationComplete: correlationArtifact.reconciliation.complete
  };
  summary.actCoverageSummary = {
    schemaVersion: actCoverageArtifact.schemaVersion,
    artifact: "act-coverage.json",
    ...actCoverageArtifact.summary
  };

  // Reviews are separate from evidence. They never mutate observations or
  // correlation; applying them here only lets the report state whether any
  // conclusion was independently reviewed.
  let reviewStatus = null;
  try {
    const decisions = loadReviewDecisions(join(process.cwd(), "reviews", "decisions.json"));
    reviewStatus = applyReviews(correlationArtifact, decisions);
    summary.reviewSummary = {
      artifact: "review-status.json",
      ...reviewStatus.summary
    };
  } catch (error) {
    console.error(`[reviews] review decisions were not applied: ${error instanceof Error ? error.message : String(error)}`);
  }

  const preliminaryGroups = buildRemediationGroups(enhancedData.consolidatedFailures);
  summary.evidenceSummary = summarizeEvidence({
    observationsArtifact: observationArtifact,
    correlation: correlationArtifact,
    reviewStatus,
    remediationGroupCount: preliminaryGroups.length,
    scanSummary: summary
  });

  // Assessment coverage: which criteria have automated evidence, which do not,
  // and what automation cannot establish. Derived from the artifacts above, so
  // an automated-only scan pays no additional browser or network cost.
  const assessmentCatalogue = loadCatalogue();
  summary.assessmentCoverage = buildAssessmentCoverage({
    summary,
    catalogue: assessmentCatalogue,
    actCoverage: actCoverageArtifact,
    generatedAt: scannedAt
  });
  const assessmentRedaction = { changed: 0 };
  redactStringsDeep(summary.assessmentCoverage, assessmentRedaction);
  if (assessmentRedaction.changed > 0) {
    console.error(`[redact] Sanitized ${assessmentRedaction.changed} string(s) in assessment-coverage.json`);
  }

  // Log warning if scan was incomplete
  if (skippedDueToPageCap > 0) {
    console.warn(`WARNING: URL cap. ${skippedDueToPageCap} accepted URLs were not scanned because the scan cap is ${SCAN_POLICY.maxUrls}.`);
    console.warn(`Tip: Split the list into smaller scan issues; the cap protects report size and GitHub limits.`);
  }

  if (skippedDueToTimeout > 0) {
    console.warn(`WARNING: Scan incomplete. ${skippedDueToTimeout} URLs were skipped due to timeout.`);
    console.warn(`\nTip: For large URL lists (${scanTargets.length} scanned candidates), consider splitting into smaller batches:`);
    console.warn(`  - Option 1: Create multiple scan issues with fewer URLs`);
    console.warn(`  - Option 2: Increase timeout via TOTAL_SCAN_TIMEOUT_MS environment variable in workflow`);
    console.warn(`  - Option 3: The scanned URLs (${results.length}/${scanTargets.length}) are included in this report`);
  }

  if (skippedDueToErrAborted > 0) {
    console.warn(`WARNING: Scan stopped after ${ERR_ABORTED_THRESHOLD} consecutive net::ERR_ABORTED errors. ${skippedDueToErrAborted} URLs were not scanned.`);
    console.warn(`Tip: Remove non-HTML URLs (e.g., PDFs) from your URL list to avoid this issue.`);
  }

  console.error(`Total scan time: ${(totalElapsedTime / 1000).toFixed(1)}s`);
  console.error(`Successfully scanned: ${results.length}/${scanTargets.length} URLs${skippedDueToPageCap > 0 ? ` (${skippedDueToPageCap} accepted URLs skipped by the ${SCAN_POLICY.maxUrls}-URL cap)` : ""}`);

  activeDiagnostics?.mark("writes");
  console.error("[report] Writing report artifacts…");
  const summaryPath = join(outputDir, "report.json");
  const observationsPath = join(outputDir, "observations.json");
  const correlationPath = join(outputDir, "correlation.json");
  const actCoveragePath = join(outputDir, "act-coverage.json");
  const assessmentCoveragePath = join(outputDir, "assessment-coverage.json");
  const markdownPath = join(outputDir, "report.md");
  const htmlPath = join(outputDir, "report.html");
  const csvPath = join(outputDir, "report.csv");
  const patternsCsvPath = join(outputDir, "patterns.csv");
  const accessibilityContextPath = join(outputDir, "accessibility-context.json");
  const accessibilityContextCsvPath = join(outputDir, "accessibility-context.csv");
  const overlapJsonPath = join(outputDir, "report-overlap.json");
  const overlapMarkdownPath = join(outputDir, "report-overlap.md");

  // ─────────────────────────────────────────────────────────────────────────

  // ── AI Remediation Suggestions (opt-in via REMEDIATE keyword) ────────────
  let remediationResult = null;
  let fixSuggestionsPath = null;
  if (remediateMode) {
    console.error("[ai-remediation] Building enhanced summary for remediation…");
    const enhanced = buildEnhancedSummary(summary);
    const githubToken = process.env.GITHUB_TOKEN;
    try {
      remediationResult = await generateRemediationSuggestions(
        enhanced.consolidatedFailures,
        { token: githubToken }
      );
      fixSuggestionsPath = join(outputDir, "fix-suggestions.json");
      const remediationStats = { changed: 0 };
      redactStringsDeep(remediationResult, remediationStats);
      if (remediationStats.changed > 0) {
        console.error(`[redact] Sanitized ${remediationStats.changed} string(s) in fix-suggestions.json`);
      }
      writeFileSync(
        fixSuggestionsPath,
        JSON.stringify(remediationResult, null, 2) + "\n",
        "utf8"
      );
      console.error(
        `[ai-remediation] Generated ${remediationResult.suggestions.length} suggestion(s) → ${fixSuggestionsPath}`
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[ai-remediation] Error generating suggestions: ${msg}`);
      remediationResult = null;
    }
  }
  // ─────────────────────────────────────────────────────────────────────────

  activeDiagnostics?.mark("markdown");
  console.error("[report] Generating Markdown and HTML reports…");
  let markdownContent = toMarkdownReport(summary, axeCoreVersion || "4.11");
  markdownContent += "\n" + renderCorrelationMarkdown({ correlation: correlationArtifact, observations: observationArtifact });
  markdownContent += "\n" + renderActCoverageMarkdown(actCoverageArtifact);

  // Compare with the most recent sibling run that has a correlation artifact.
  // Old runs simply do not have one; absence of a comparison is reported, not
  // guessed.
  let historyComparison = null;
  try {
    const previousPath = findPreviousCorrelationPath({
      issueNumber: summary.issueNumber ?? null,
      outputDir
    });
    if (previousPath) {
      historyComparison = compareRuns({
        previous: JSON.parse(readFileSync(previousPath, "utf8")),
        current: correlationArtifact
      });
      console.error(`[history] compared with ${previousPath}`);
    } else {
      console.error("[history] no previous correlation artifact found; skipping comparison");
    }
  } catch (error) {
    console.error(`[history] comparison skipped: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (historyComparison) {
    markdownContent += "\n" + renderHistoryMarkdown(historyComparison);
    summary.historyComparison = {
      artifact: "history-comparison.json",
      comparable: historyComparison.comparable,
      ...(historyComparison.counts ?? {})
    };
  }
  if (remediationResult) {
    markdownContent += "\n" + formatRemediationMarkdown(remediationResult);
  }
  const overlapReport = buildOverlapReport(summary, correlationArtifact);
  const overlapMarkdownContent = toOverlapMarkdown(overlapReport);

  // Optional EARL 1.0 JSON-LD export. This is additive: the report, its
  // findings, IDs and counts are unchanged when it is off, and the export is
  // built only from artifacts this scan already produced.
  if (earlRequested) {
    try {
      const explicitOutcomes = collectExplicitOutcomes(results, {
        engineVersions: summary.engineVersions ?? {}
      });
      const configuredMax = Number(process.env.OPEN_SCANS_EARL_MAX_ASSERTIONS);
      const artifacts = buildEarlExport({
        summary,
        observations: observationArtifact,
        explicitOutcomes,
        capture: buildCaptureMapFromResults(results),
        generatedAt: scannedAt,
        maxAssertions: Number.isFinite(configuredMax) && configuredMax > 0
          ? Math.floor(configuredMax)
          : undefined,
        synthetic: false
      });
      const earlRedaction = { changed: 0 };
      redactStringsDeep(artifacts.earl, earlRedaction);
      redactStringsDeep(artifacts.coverage, earlRedaction);
      redactStringsDeep(artifacts.evidence, earlRedaction);
      if (earlRedaction.changed > 0) {
        console.error(`[redact] Sanitized ${earlRedaction.changed} string(s) in EARL export artifacts`);
      }
      writeEarlArtifacts(outputDir, artifacts);
      summary.earlExport = {
        requested: true,
        generated: true,
        status: artifacts.coverage.status,
        schemaVersion: artifacts.coverage.exporter.exportSchemaVersion,
        coverageSchemaVersion: artifacts.coverage.schemaVersion,
        artifact: "earl.jsonld",
        coverageArtifact: "earl-coverage.json",
        evidenceArtifact: "earl-evidence.json",
        assertionCount: artifacts.coverage.counts.assertions,
        truncated: artifacts.coverage.caps.truncated
      };
      markdownContent +=
        `\n\nEARL 1.0 JSON-LD export (optional): [earl.jsonld](earl.jsonld), ` +
        `[coverage manifest](earl-coverage.json), [explicit outcome evidence](earl-evidence.json). ` +
        `${artifacts.coverage.counts.assertions} assertion(s); status: ${artifacts.coverage.status}. ` +
        `This is evidence, not a WCAG conformance claim.\n`;
      console.error(
        `[earl] exported ${artifacts.coverage.counts.assertions} assertion(s) (${artifacts.coverage.status}) → ${join(outputDir, "earl.jsonld")}`
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[earl] EARL export failed: ${message}`);
      summary.earlExport = {
        requested: true,
        generated: false,
        status: "failed",
        artifact: null,
        error: message.slice(0, 300),
        errorCode: error?.code ?? "export-failed"
      };
      try {
        writeFileSync(
          join(outputDir, "earl-coverage.json"),
          JSON.stringify({
            schemaVersion: "open-scans-earl-coverage/1",
            status: "failed",
            errorCode: error?.code ?? "export-failed",
            error: message.slice(0, 300),
            source: {
              reportArtifact: "report.json",
              observationsArtifact: "observations.json"
            },
            limitation: "The optional EARL export failed; the ordinary report and findings are unchanged. This is not a clean result."
          }, null, 2) + "\n",
          "utf8"
        );
      } catch (writeError) {
        console.error(`[earl] could not write the failure coverage manifest: ${writeError instanceof Error ? writeError.message : String(writeError)}`);
      }
    }
  }

  // Optional technology and component evidence. It is built only from the
  // already-captured rendered HTML snapshot, observations and scan metadata;
  // no extra request, browser launch, script interaction or user fingerprinting
  // happens. Existing report artifacts and default scans are unchanged.
  if (technologyEvidenceRequested) {
    try {
      const technologyArtifact = buildTechnologyObservationArtifact({
        summary,
        observations: observationArtifact,
        domSnapshots: {},
        generatedAt: scannedAt,
        synthetic: false
      });
      const technologyRedaction = { changed: 0 };
      redactStringsDeep(technologyArtifact, technologyRedaction);
      if (technologyRedaction.changed > 0) {
        console.error(`[redact] Sanitized ${technologyRedaction.changed} string(s) in technology-observations.json`);
      }
      const written = writeTechnologyObservationArtifact(outputDir, technologyArtifact);
      summary.technologyEvidence = {
        requested: true,
        generated: true,
        status: technologyArtifact.status,
        schemaVersion: technologyArtifact.schemaVersion,
        detectorVersion: technologyArtifact.detector.version,
        artifact: "technology-observations.json",
        pages: technologyArtifact.summary.pages,
        pagesDetected: technologyArtifact.summary.pagesDetected,
        observations: technologyArtifact.summary.observations,
        observationsWithTechnologyObservationRef: technologyArtifact.summary.observationsWithTechnologyObservationRef,
        componentCandidates: technologyArtifact.summary.componentCandidates,
        sourceHypotheses: technologyArtifact.summary.sourceHypotheses,
        candidateGroups: technologyArtifact.summary.candidateGroups,
        truncated: technologyArtifact.caps.truncated,
        bytes: written.bytes
      };
      markdownContent +=
        `\n\nOptional technology and component evidence: ` +
        `[technology-observations.json](technology-observations.json). ` +
        `${technologyArtifact.summary.pages} page exposure(s), ` +
        `${technologyArtifact.summary.componentCandidates} component candidate(s), ` +
        `status: ${summary.technologyEvidence.status}. ` +
        `A detected technology is page-level context, not ownership or causation.\n`;
      console.error(
        `[technology] wrote ${technologyArtifact.summary.pages} page exposure(s) and ` +
        `${technologyArtifact.summary.componentCandidates} component candidate(s) → ${written.path}`
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`[technology] technology evidence failed: ${message}`);
      summary.technologyEvidence = {
        requested: true,
        generated: false,
        status: "failed",
        artifact: null,
        error: message.slice(0, 300)
      };
      markdownContent +=
        `\n\n**Technology evidence failed:** ${message.slice(0, 200)}. ` +
        `The ordinary report and findings are unchanged; this is not a clean result.\n`;
    }
  }

  // Optional passive user-preference evidence. Its page objects travel on a
  // hidden result symbol and only a bounded page-count summary enters
  // report.json/HTML/Markdown. The sidecar is written only here, after all
  // scans and only with the explicit flag/environment opt-in.
  if (userPreferenceEvidenceRequested) {
    try {
      const partitioned = partitionUserPreferenceEvidenceResults(results);
      const collection = buildUserPreferenceEvidenceCollection({
        ...partitioned,
        generatedAt: scannedAt,
        scan: {
          issueNumber: request.issueNumber,
          issueUrl: request.issueUrl,
          scanTitle: request.scanTitle || request.issueTitle,
          scannedAt,
          browser: scanContext.browser,
          viewport: scanContext.viewport,
          colorScheme: scanContext.colorScheme
        }
      });
      const written = writeUserPreferenceEvidenceCollection(outputDir, collection);
      const reportSummary = buildUserPreferenceEvidenceReportSummary(collection, {
        artifactBytes: written.bytes
      });
      summary.userPreferenceEvidence = reportSummary;
      markdownContent += renderUserPreferenceEvidenceMarkdown(reportSummary);
      console.error(
        `[user-preferences] wrote passive evidence for ${collection.summary.pagesWithEvidence}/${collection.summary.pagesRequested} page(s), ` +
        `${collection.summary.observations} observation(s); ${collection.summary.pagesNotCollected} not collected → ${written.path}`
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      summary.userPreferenceEvidence = {
        requested: true,
        generated: false,
        status: "failed",
        artifact: null,
        error: message.split("\n")[0].slice(0, 300)
      };
      markdownContent += renderUserPreferenceEvidenceMarkdown(summary.userPreferenceEvidence);
      console.error(
        `[user-preferences] optional passive evidence failed: ${message}`
      );
    }
  }

  writeFileSync(summaryPath, JSON.stringify(summary, null, 2) + "\n", "utf8");
  writeFileSync(observationsPath, JSON.stringify(observationArtifact, null, 2) + "\n", "utf8");
  writeFileSync(correlationPath, JSON.stringify(correlationArtifact, null, 2) + "\n", "utf8");
  writeFileSync(actCoveragePath, JSON.stringify(actCoverageArtifact, null, 2) + "\n", "utf8");
  if (reviewStatus) {
    writeFileSync(join(outputDir, "review-status.json"), JSON.stringify(reviewStatus, null, 2) + "\n", "utf8");
  }
  writeFileSync(assessmentCoveragePath, JSON.stringify(summary.assessmentCoverage, null, 2) + "\n", "utf8");
  if (historyComparison) {
    writeFileSync(join(outputDir, "history-comparison.json"), JSON.stringify(historyComparison, null, 2) + "\n", "utf8");
  }

  // ── Trend analysis (inline, based on historical reports now including this one) ──
  let trendData = null;
  if (summary.issueNumber) {
    // outputDir is reports/issues/issue-N/TIMESTAMP — parent is the issue dir,
    // grandparent is reports/issues (the reportsDir expected by loadScanHistory).
    const issueDir = join(outputDir, "..");
    const issuesDir = join(issueDir, "..");
    try {
      const history = loadScanHistory(issuesDir, summary.issueNumber);
      if (history.length >= 1) {
        // Always persist trends.json (used by trends.html) even for single scans
        const trendAnalysis = analyseTrends(history);
        writeFileSync(join(issueDir, "trends.json"), JSON.stringify(trendAnalysis, null, 2) + "\n", "utf8");
        console.error(`[trends] Computed trend analysis over ${history.length} scan(s) → ${join(issueDir, "trends.json")}`);
        // Only surface the trend chart in the report when there are ≥2 scans to compare
        if (history.length >= 2) {
          trendData = trendAnalysis;
        }
      }
    } catch (err) {
      console.error(`[trends] Warning: could not compute trend analysis: ${err.message}`);
    }
  }
  // ─────────────────────────────────────────────────────────────────────────

  writeFileSync(markdownPath, markdownContent, "utf8");
  writeFileSync(htmlPath, generateInteractiveHtml(summary, remediationResult, trendData, {
    historyComparison,
    correlation: correlationArtifact,
    observations: observationArtifact,
    actCoverage: actCoverageArtifact
  }), "utf8");
  writeFileSync(csvPath, toCsv(summary), "utf8");
  writeFileSync(patternsCsvPath, patternInventoryToCsv(patternInventory), "utf8");
  const contextRedaction = { changed: 0 };
  redactStringsDeep(accessibilityContext, contextRedaction);
  if (fullEvidence) {
    writeFileSync(accessibilityContextPath, JSON.stringify(accessibilityContext, null, 2) + "\n", "utf8");
    writeFileSync(accessibilityContextCsvPath, accessibilityContextToCsv(accessibilityContext), "utf8");
  } else {
    console.error("[report] compact profile: full accessibility-context.json/csv omitted (use --full-evidence)");
  }
  writeFileSync(overlapJsonPath, JSON.stringify(overlapReport, null, 2) + "\n", "utf8");
  writeFileSync(overlapMarkdownPath, overlapMarkdownContent, "utf8");

  // The simulated screen reader transcript is opt-in and opens a few pages again.
  // Like the collectors below, it runs after the report is on disk, so a failure
  // here can never unpublish a valid scan.
  if (screenReaderTranscriptRequested) {
    const transcriptRedaction = { changed: 0 };
    try {
      summary.screenReaderTranscript = await writeScreenReaderTranscript({
        outputDir,
        scanContext,
        redact: (value) => redactStringsDeep(value, transcriptRedaction),
        pages: results
          .filter((result) => !result.error && result.finalUrl)
          .map((result) => ({
            url: result.submittedUrl,
            finalUrl: result.finalUrl,
            pageLoadDelayMs: result.timings?.pageLoadDelayMs ?? pageLoadDelayMs
          }))
      });
    } catch (error) {
      summary.screenReaderTranscript = {
        requested: true,
        generated: false,
        status: "failed",
        artifact: null,
        error: String(error?.message ?? error).split("\n")[0].slice(0, 300)
      };
    }
    if (transcriptRedaction.changed > 0) {
      console.error(`[redact] Sanitized ${transcriptRedaction.changed} string(s) in the screen reader transcript`);
    }
    const transcript = summary.screenReaderTranscript;
    console.error(`[screen-reader] ${transcript.status}: ${transcript.pagesRead ?? 0} page(s) read${transcript.error ? ` (${transcript.error})` : ""}`);
    appendFileSync(markdownPath, transcript.generated
      ? `\nSimulated screen reader transcript (optional): [${transcript.artifact}](${transcript.artifact}). ` +
        `${transcript.pagesRead} page(s) read, status: ${transcript.status}. For a person to review; not a finding or a WCAG result.\n`
      : `\n**Screen reader transcript failed:** ${transcript.error}. The report and findings are unchanged; this is not a clean result.\n`, "utf8");
    try {
      const pendingHtmlPath = `${htmlPath}.pending`;
      writeFileSync(pendingHtmlPath, generateInteractiveHtml(summary, remediationResult, trendData, {
        historyComparison,
        correlation: correlationArtifact,
        observations: observationArtifact,
        actCoverage: actCoverageArtifact
      }), "utf8");
      renameSync(pendingHtmlPath, htmlPath);
    } catch (error) {
      console.error(`⚠️ screen reader transcript not linked from report.html: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  // Assisted collectors are opt-in and run after every automated artifact is
  // written, so a collector failure can never unpublish a valid scan. This is
  // the only place in the default path that may open another browser, and only
  // when --assisted or OPEN_SCANS_ASSISTED is set.
  if (assistedRequested) {
    try {
      const collectorRedaction = { changed: 0 };
      const collectorOutcome = await maybeRunAssistedCollectors({
        requested: true,
        redact: (artifact) => redactStringsDeep(artifact, collectorRedaction),
        pages: results
          .filter((result) => !result.error && result.finalUrl)
          .map((result) => ({
            url: result.submittedUrl,
            finalUrl: result.finalUrl,
            statusCode: result.statusCode,
            title: result.pageTitle,
            pageLoadDelayMs: result.timings?.pageLoadDelayMs
          })),
        scanContext,
        catalogue: assessmentCatalogue,
        reportAssociation: buildReportIdentity(summary),
        outputDir,
        pageLoadDelayMs
      });
      const collectorStatus = collectorOutcome?.artifact?.capture?.status ?? collectorOutcome?.status;
      const collectorReason = collectorOutcome?.artifact?.capture?.reason ?? collectorOutcome?.reason;
      if (collectorStatus === "complete" || collectorStatus === "partial") {
        console.error(
          `[collectors] ${collectorStatus}: ${collectorOutcome.artifact.capture.pagesCaptured}/${collectorOutcome.artifact.capture.pagesRequested} pages captured → ${collectorOutcome.artifactPath}`
        );
      }
      if (collectorStatus === "partial") {
        console.error(`⚠️ assisted collectors incomplete: ${collectorReason ?? "some pages were not captured"}`);
      } else if (collectorStatus !== "complete") {
        console.error(`⚠️ assisted collectors did not run: ${collectorReason ?? "unknown reason"}`);
      }
      if (collectorRedaction.changed > 0) {
        console.error(`[redact] Sanitized ${collectorRedaction.changed} string(s) in assessment-collectors.json`);
      }

      // Re-render the report with the inventory. The automated artifacts were
      // already written, so a failure here leaves the valid report in place.
      // The write is atomic: a partial file is never published.
      const collectorArtifact = collectorOutcome?.artifact ?? null;
      if (collectorArtifact) {
        let reportHtmlUpdated = false;
        const pendingHtmlPath = `${htmlPath}.pending`;
        try {
          const reportHtml = generateInteractiveHtml(summary, remediationResult, trendData, {
            correlation: correlationArtifact,
            observations: observationArtifact,
            actCoverage: actCoverageArtifact
          }, collectorArtifact);
          writeFileSync(pendingHtmlPath, reportHtml, "utf8");
          renameSync(pendingHtmlPath, htmlPath);
          reportHtmlUpdated = true;
        } catch (error) {
          console.error(`⚠️ assisted inventory not added to report.html: ${error instanceof Error ? error.message : String(error)}`);
          try {
            if (existsSync(pendingHtmlPath)) unlinkSync(pendingHtmlPath);
          } catch {
            // A stale pending file is not a reason to fail the scan.
          }
        }
        // Keep report.md and report.html consistent: only claim an inventory in
        // the Markdown when the HTML render that contains it succeeded.
        if (reportHtmlUpdated) {
          try {
            const captured = collectorArtifact.capture?.pagesCaptured ?? 0;
            const requested = collectorArtifact.capture?.pagesRequested ?? 0;
            const status = collectorArtifact.capture?.status;
            const line = status === "complete" || status === "partial"
              ? `\nAssisted inventory: ${captured} of ${requested} pages captured; see assessment-collectors.json.\n`
              : `\nAssisted inventory: not captured${collectorArtifact.capture?.reason ? ` (${collectorArtifact.capture.reason})` : ""}.\n`;
            appendFileSync(markdownPath, line, "utf8");
          } catch (error) {
            console.error(`⚠️ assisted inventory line not added to report.md: ${error instanceof Error ? error.message : String(error)}`);
          }
        }
      }
    } catch (error) {
      console.error(`⚠️ assisted collectors failed: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  const profile = buildReportProfile(summary, { fullEvidence });
  if (profile.domSnapshots) {
    const domSnapshotsPath = join(outputDir, "dom-snapshots.json.gz");
    writeFileSync(domSnapshotsPath, serializeDomSnapshots(profile.domSnapshots));
    console.error(`[report] compact profile: ${profile.summary.domSnapshots.pages} DOM snapshot(s) → ${domSnapshotsPath}`);
  }
  writeFileSync(summaryPath, JSON.stringify(profile.summary, null, 2) + "\n", "utf8");
  console.error(`[report] wrote ${profile.profile} report.json`);

  activeDiagnostics?.mark("run-summary");
  console.error("[report] Report artifacts written; emitting the run summary.");

  console.log(JSON.stringify({
    skipped: false,
    issueNumber: summary.issueNumber,
    scanTitle: summary.scanTitle,
    acceptedCount: summary.acceptedCount,
    scannedCount: summary.scannedCount,
    reusedEvaluations: summary.reusedEvaluations,
    interrupted: summary.interrupted,
    checkpointPath: checkpointPath(outputDir),
    scanUrlCap: summary.scanUrlCap,
    skippedDueToTimeout: summary.skippedDueToTimeout,
    skippedDueToPageCap: summary.skippedDueToPageCap,
    skippedDueToErrAborted: summary.skippedDueToErrAborted,
    rejectedCount: summary.rejectedCount,
    scanContext,
    scannedAt,
    patternInventory: patternInventory.summary,
    totalElapsedMs: totalElapsedTime,
    alfaTotals,
    axeTotals,
    equalAccessTotals,
    accesslintTotals,
    duplicateFindingTotals,
    darkModeUrlCount,
    reducedMotionUrlCount,
    highContrastUrlCount,
    forcedColorsUrlCount,
    reducedTransparencyUrlCount,
    discoveredUrls,
    summaryPath,
    reportProfile: profile.profile,
    domSnapshotsPath: profile.domSnapshots ? join(outputDir, "dom-snapshots.json.gz") : null,
    markdownPath,
    htmlPath,
    csvPath,
    overlapJsonPath,
    overlapMarkdownPath,
    fingerprintStorePath,
    fixSuggestionsPath: fixSuggestionsPath ?? null
  }, null, 2));

  // Clean up Equal Access Checker browser pool to prevent "No usable sandbox" errors
  // This is critical when scans timeout or complete to ensure all browser instances are closed
  // The loadEqualAccessChecker() function returns a singleton instance, so this closes
  // the same browser pool that was used throughout the scan
  //
  // Note: When pages are detached due to timeouts, the close operation may throw errors
  // from puppeteer internals. We catch these and log warnings but don't fail the workflow.
  activeDiagnostics?.mark("cleanup");
  try {
    console.error("Cleaning up Equal Access Checker browser pool...");
    const checker = await loadEqualAccessChecker();
    if (checker?.close) {
      try {
        // The report and stdout meta are already written. A stuck browser
        // pool must not hold the job until the workflow timeout, so bound the
        // close and force a clean exit shortly afterwards if it never settles.
        const configuredCleanupTimeout = Number.parseInt(process.env.SCANNER_CLEANUP_TIMEOUT_MS || "30000", 10);
        const cleanupTimeoutMs = Number.isFinite(configuredCleanupTimeout) && configuredCleanupTimeout >= 0
          ? configuredCleanupTimeout
          : 30000;
        const result = await withTimeout(checker.close(), cleanupTimeoutMs);
        if (result.timedOut) {
          console.error(`Warning: Equal Access Checker cleanup exceeded ${cleanupTimeoutMs / 1000}s; forcing exit.`);
          setTimeout(() => process.exit(0), 1000).unref();
        } else {
          console.error("Successfully closed Equal Access Checker browser pool");
        }
      } catch (closeError) {
        // Handle errors from the close() operation specifically
        const closeMsg = closeError instanceof Error ? closeError.message : String(closeError);
        if (closeMsg.includes("Protocol error") || closeMsg.includes("Connection closed") || closeMsg.includes("detached")) {
          console.error("Warning: Some browser pages were already closed or detached (expected after timeouts)");
        } else {
          console.error("Warning: Error during browser close:", closeMsg);
        }
      }
    }
  } catch (error) {
    // Log cleanup errors but don't fail the workflow
    // This outer catch handles errors from loadEqualAccessChecker or unexpected issues
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error("Warning: Failed to clean up Equal Access Checker:", errorMsg);
  }

  activeDiagnostics?.stop("complete");
  activeDiagnostics = null;
}

// Only run main if this file is executed directly, not when imported
if (import.meta.url === `file://${process.argv[1]}`) {
  // GitHub Actions and the workflow's `timeout` wrapper send SIGTERM before a
  // hard kill. Stop acquiring new URLs, keep the results already checkpointed,
  // and let the run publish what it has.
  for (const signal of ["SIGTERM", "SIGINT"]) {
    process.once(signal, () => {
      if (shutdownRequested) return;
      shutdownRequested = true;
      try {
        activeDiagnostics?.snapshot(`signal:${signal}`);
      } catch {
        // Diagnostics must not prevent shutdown.
      }
      console.error(`[shutdown] ${signal} received: finishing the current URL, then publishing available results.`);
    });
  }

  // Handle unhandled promise rejections that may occur during cleanup
  // This is particularly important for accessibility-checker's browser close operations
  // which may throw errors asynchronously when pages are detached
  //
  // Note: This handler is intentionally inside the import guard because:
  // - It's only needed when running as a CLI tool (direct execution)
  // - Tests import functions but don't run main(), so they don't need this handler
  // - Placing it here ensures it doesn't interfere with test error handling
  process.on('unhandledRejection', (reason, promise) => {
    const msg = reason instanceof Error ? reason.message : String(reason);
    // If it's a browser/page close error, log it as a warning but don't crash
    if (msg.includes("Protocol error") || msg.includes("Connection closed") || msg.includes("detached") || msg.includes("Target closed") || msg.includes("Execution context was destroyed")) {
      console.error("Warning: Unhandled browser cleanup error (expected after timeouts):", msg);
    } else {
      // For other unhandled rejections, log and exit
      console.error("Unhandled Promise Rejection:", reason);
      process.exit(1);
    }
  });

  // The report and the JSON on stdout are complete once main() returns, so nothing left open in
  // the background is worth waiting for.
  main().then(() => exitAfterGrace()).catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
