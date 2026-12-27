import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { buildScanContext, normalizeBrowser, normalizeColorScheme } from "../scan-context.js";

const schemaPath = new URL("./schemas/scan-request.schema.json", import.meta.url);
const scanRequestSchema = JSON.parse(readFileSync(schemaPath, "utf8"));

/**
 * The non-axe engines available for random selection when no engines are specified.
 * axe is always included in the default selection; one of these is chosen at random.
 */
// QualWeb has been removed from the supported engine list because the upstream
// dependency chain has recurring audit issues and is not a secure default.
export const NON_AXE_ENGINES = ["alfa", "equalaccess", "accesslint"];

/** All valid engine names accepted by the scanner (including the "all" alias). */
const KNOWN_ENGINES = new Set(["axe", "alfa", "equalaccess", "accesslint", "sa11y", "all"]);

/**
 * Returns the default engines to use when none are specified:
 * always axe plus one randomly selected engine from NON_AXE_ENGINES.
 * @returns {string[]} Array of two engine names
 */
export function getDefaultEngines() {
  const randomIndex = Math.floor(Math.random() * NON_AXE_ENGINES.length);
  return ["axe", NON_AXE_ENGINES[randomIndex]];
}

/**
 * Parse engine names from an "Engine: ..." line at the start of an issue body,
 * or from an "### Accessibility engines" section rendered by the issue form template.
 * @param {string} body - The issue body text
 * @returns {string[]|null} Array of valid engine names, or null if not found
 */
function extractBodyEngines(body) {
  if (!body) return null;

  // Check for "Engine: ..." on the first line (manually written issues)
  const firstLine = body.split("\n")[0].trim();
  const match = firstLine.match(/^Engine:\s*(.+)$/i);
  if (match) {
    const engineList = match[1]
      .split(/[\s,]+/)
      .map((e) => e.trim().toLowerCase())
      .filter((e) => Boolean(e) && KNOWN_ENGINES.has(e));
    if (engineList.length > 0) return engineList;
  }

  // Check for the "Accessibility engines" section rendered by the issue form template.
  // GitHub renders the dropdown selection as the section content (e.g. "ALL" or "axe").
  const engineSection = extractSection(body, "Accessibility engines");
  if (engineSection) {
    const engineList = engineSection
      .split(/[\s,]+/)
      .map((e) => e.trim().toLowerCase())
      .filter((e) => Boolean(e) && KNOWN_ENGINES.has(e));
    if (engineList.length > 0) return engineList;
  }

  return null;
}

function splitUrls(rawText) {
  return rawText
    .split(/[\n,]/g)
    .map((value) => value.trim().replace(/^[-*+]\s+/, ""))
    .filter(Boolean);
}

/**
 * Extract URLs from HTML anchor href attributes, e.g. <a href="https://example.com">.
 * @param {string} text - Text potentially containing HTML anchor tags
 * @returns {string[]} Array of URLs found in href attributes
 */
function extractHrefUrls(text) {
  const urls = [];
  const pattern = /href=["']([^"']+)["']/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

/**
 * Extract URLs from Markdown link syntax [text](URL).
 * @param {string} text - Text potentially containing Markdown links
 * @returns {string[]} Array of URLs found in Markdown links
 */
function extractMarkdownLinkUrls(text) {
  const urls = [];
  const pattern = /\[[^\]]*\]\(([^)\s"]+)(?:\s+"[^"]*")?\)/g;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    urls.push(match[1]);
  }
  return urls;
}

/**
 * Unwrap a Google search wrapper URL to extract the actual target URL.
 * Handles: https://www.google.com/search?q=https://example.com
 * @param {string} url - Potentially a Google wrapper URL
 * @returns {string} The actual URL, or the original if not a Google wrapper
 */
function unwrapGoogleUrl(url) {
  try {
    const parsed = new URL(url);
    if (
      (parsed.hostname === "www.google.com" || parsed.hostname === "google.com") &&
      parsed.pathname === "/search"
    ) {
      const q = parsed.searchParams.get("q");
      if (q && (q.startsWith("http://") || q.startsWith("https://"))) {
        return q;
      }
    }
  } catch {
    // Not a valid URL — return unchanged
  }
  return url;
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Extract the content of a Markdown section (e.g. "### URLs") from an issue body.
 * Exported so the performance-request parser can reuse the same section format.
 * @param {string} body - Issue body
 * @param {string} sectionName - Heading text without the leading #
 * @returns {string} Section content, or "" when absent
 */
export function extractSection(body, sectionName) {
  const escaped = escapeRegExp(sectionName.trim());
  const sectionPattern = new RegExp(`(?:^|\\n)#{1,6}\\s*${escaped}\\s*\\n([\\s\\S]*?)(?=\\n#{1,6}\\s|$)`, "i");
  const match = body.match(sectionPattern);
  return match ? match[1].trim() : "";
}

/**
 * Return a section's content, or null when the heading is absent. This is
 * different from extractSection(): an empty section is "", which lets the
 * explicit-scope parser reject it instead of falling back to the whole body.
 */
function extractPresentSection(body, sectionName) {
  const escaped = escapeRegExp(sectionName.trim());
  const headingPattern = new RegExp(`(?:^|\\n)#{1,6}[ \\t]*${escaped}[ \\t]*(?=\\r?\\n|$)`, "i");
  const heading = headingPattern.exec(body);
  if (!heading) return null;
  const rest = body.slice(heading.index + heading[0].length).replace(/^\r?\n/, "");
  const nextHeading = rest.search(/\r?\n#{1,6}[ \t]/);
  return (nextHeading === -1 ? rest : rest.slice(0, nextHeading)).trim();
}

const EXPLICIT_TARGET_SCOPE_PATTERN = /\bexplicit\b/i;

/**
 * Parse an opt-in exact target scope.
 *
 * A "Scope: Explicit target page." declaration (the wording used by the
 * benchmark issues) means only URLs under the dedicated "Target website" or
 * "URLs" section are scan targets. Reference links elsewhere in the issue are
 * documentation and must not be scanned. Absent the declaration, the legacy
 * whole-body collection and single-URL crawl discovery are unchanged.
 *
 * Explicit scope is strict: an empty, missing, invalid or conflicting
 * declaration is an error, never a reason to fall back to the body.
 *
 * @param {string} body
 * @returns {{declared: boolean, urls: string[], errors: string[]}}
 */
function parseExplicitTargetScope(body) {
  const scanConfiguration = extractSection(body, "Scan configuration");
  const scopeSource = scanConfiguration || body;
  const scopePattern = /^[ \t]*(?:[-*+][ \t]+)?Scope[ \t]*:[ \t]*(.+)$/im;
  const scopeMatch = scopeSource.match(scopePattern)
    ?? (scopeSource === body ? null : body.match(scopePattern));
  const scopeValue = scopeMatch?.[1]?.trim() ?? "";
  if (!EXPLICIT_TARGET_SCOPE_PATTERN.test(scopeValue) || /\bnon[\s-]*explicit\b/i.test(scopeValue)) {
    return { declared: false, urls: [], errors: [] };
  }

  const sections = ["Target website", "URLs"]
    .map((name) => ({ name, content: extractPresentSection(body, name) }))
    .filter((section) => section.content !== null);

  if (sections.length === 0) {
    return {
      declared: true,
      urls: [],
      errors: ['Explicit target scope requires a "Target website" or "URLs" section.']
    };
  }

  const errors = [];
  const parsedSections = [];
  for (const section of sections) {
    const items = splitUrls(section.content);
    if (items.length === 0) {
      errors.push(`Explicit target scope section "${section.name}" is empty.`);
      continue;
    }
    const urls = [];
    const seen = new Set();
    const invalid = [];
    for (const raw of items) {
      const url = unwrapGoogleUrl(raw);
      if (!validateUriLike(url)) {
        invalid.push(raw);
      } else if (!seen.has(url)) {
        seen.add(url);
        urls.push(url);
      }
    }
    if (invalid.length > 0) {
      errors.push(
        `Explicit target scope section "${section.name}" contains an invalid URL: ${invalid.join(", ")}`
      );
    }
    parsedSections.push({ name: section.name, urls });
  }
  if (errors.length > 0) {
    return { declared: true, urls: [], errors };
  }

  if (parsedSections.length > 1) {
    const [first, ...rest] = parsedSections;
    const firstSet = new Set(first.urls);
    const conflicting = rest.some((section) => {
      const otherSet = new Set(section.urls);
      return otherSet.size !== firstSet.size || [...firstSet].some((url) => !otherSet.has(url));
    });
    if (conflicting) {
      return {
        declared: true,
        urls: [],
        errors: [
          `Explicit target scope is conflicting: the "${first.name}" and "${rest[0].name}" sections list different URLs.`
        ]
      };
    }
  }

  return { declared: true, urls: parsedSections[0].urls, errors: [] };
}

/**
 * Extract a "Label: value" line from free text.
 * @param {string} text - Text to search
 * @param {string} label - Label text before the colon
 * @returns {string|null}
 */
export function extractNamedValue(text, label) {
  if (!text) return null;
  const escaped = escapeRegExp(label.trim());
  const match = text.match(new RegExp(`(?:^|\\n)${escaped}:\\s*(.+)$`, "im"));
  return match?.[1]?.trim() || null;
}

function parseAssistedValue(value) {
  const normalized = String(value ?? "").trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "off"].includes(normalized)) return false;
  return null;
}

/**
 * Read the optional assisted-inventory opt-in from the issue form checkbox or a
 * manually written "Assisted: yes" line. Absence is false; the default scan must
 * not collect.
 */
export function extractBodyAssisted(body) {
  if (!body) return false;
  const named = parseAssistedValue(extractNamedValue(body, "Assisted"));
  if (named !== null) return named;
  const section = extractSection(body, "Assisted element inventory");
  if (section) {
    return /^\s*[-*]\s*\[[xX]\]/m.test(section);
  }
  return false;
}

/**
 * Read the optional full-evidence opt-in. Full evidence keeps the rendered
 * DOM, full accessibility context, derived JSON projections and larger
 * artifacts. Absence is false: compact is the default.
 */
export function extractBodyFullEvidence(body) {
  if (!body) return false;
  const named = parseAssistedValue(extractNamedValue(body, "Full evidence"));
  if (named !== null) return named;
  const section = extractSection(body, "Full evidence");
  if (section) {
    return /^\s*[-*]\s*\[[xX]\]/m.test(section);
  }
  return false;
}

/**
 * Read the optional EARL 1.0 JSON-LD export opt-in. Absence is false: no new
 * artifacts are written unless the request or the CLI/environment opts in.
 */
export function extractBodyEarlExport(body) {
  if (!body) return false;
  const named = parseAssistedValue(extractNamedValue(body, "Earl export"));
  if (named !== null) return named;
  const section = extractSection(body, "EARL export");
  if (section) {
    return /^\s*[-*]\s*\[[xX]\]/m.test(section);
  }
  return false;
}

/**
 * Read the optional technology-evidence opt-in. Absence is false: the default
 * scan must not write a technology observation artifact.
 */
export function extractBodyTechnologyEvidence(body) {
  if (!body) return false;
  const named = parseAssistedValue(extractNamedValue(body, "Technology evidence"));
  if (named !== null) return named;
  const section = extractSection(body, "Technology evidence");
  if (section) {
    return /^\s*[-*]\s*\[[xX]\]/m.test(section);
  }
  return false;
}

/**
 * Read the optional simulated screen reader transcript opt-in. Absence is
 * false: the default scan must not open pages again to read them.
 */
export function extractBodyScreenReaderTranscript(body) {
  if (!body) return false;
  const named = parseAssistedValue(extractNamedValue(body, "Screen reader transcript"));
  if (named !== null) return named;
  const section = extractSection(body, "Screen reader transcript");
  return Boolean(section) && /^\s*[-*]\s*\[[xX]\]/m.test(section);
}

function extractBodyScanContext(body) {
  if (!body) return {};
  const scanContextSection = extractSection(body, "Scan context");
  const source = scanContextSection || body;
  const viewport = extractNamedValue(source, "Viewport") || extractSection(body, "Viewport");
  const colorScheme = extractNamedValue(source, "ColorScheme")
    || extractNamedValue(source, "Color scheme")
    || extractSection(body, "Color scheme")
    || extractSection(body, "ColorScheme");
  const browser = extractNamedValue(source, "Browser") || extractSection(body, "Browser");
  return {
    ...(viewport ? { viewport } : {}),
    ...(colorScheme ? { colorScheme } : {}),
    ...(browser ? { browser } : {})
  };
}

/**
 * Return the browser requested by an issue without resolving "random".
 *
 * The scanner resolves "random" to a concrete browser when it parses the scan
 * request. Workflows that need to install browsers must make the same decision
 * with the same parser, but a second random choice would diverge. They should
 * use this function to read the raw request and install every browser the
 * request can resolve to.
 *
 * @param {string} body - Issue body
 * @param {string} [title] - Issue title
 * @returns {"chromium"|"firefox"|"webkit"|"random"|null}
 */
export function extractRequestedBrowser(body, title = "") {
  const bodyScanContext = extractBodyScanContext(body ?? "");
  const titleInfo = extractScanTitle(title ?? "");
  const raw = bodyScanContext.browser ?? titleInfo.browser ?? null;
  if (String(raw ?? "").trim().toLowerCase() === "random") {
    return "random";
  }
  return normalizeBrowser(raw);
}

/**
 * Parse a page/URL count from a text like "Page: 50" or "Pages: 20".
 * Used when the issue body specifies how many URLs to discover via crawling.
 * @param {string} text - Text to search (typically the URLs section content)
 * @param {number} defaultCount - Default count if not found
 * @returns {number}
 */
export function extractPageCount(text, defaultCount = 50) {
  if (!text) return defaultCount;
  const match = text.match(/\bpages?:\s*(\d+)/i);
  if (match) {
    const count = parseInt(match[1], 10);
    if (count >= 1 && count <= 500) return count;
  }
  return defaultCount;
}


function extractFirstUrl(text) {
  const match = String(text ?? "").match(/https?:\/\/[^\s<>"']+/i);
  return match ? match[0].replace(/[),.;]+$/, "") : null;
}

function extractScanTitle(issueTitle) {
  const title = issueTitle ?? "";
  const match = title.match(/^\s*#?\s*(SCAN|WEEKLY|MONTHLY|QUARTERLY|MONDAYS?|TUESDAYS?|WEDNESDAYS?|THURSDAYS?|FRIDAYS?|SATURDAYS?|SUNDAYS?):\s*(.+?)\s*$/i);
  if (!match || !match[2]) {
    return {
      isScanIssue: false,
      isTimedIssue: false,
      isRunnableIssue: false,
      triggerType: "none",
      scanTitle: "",
      engines: ["all"],
      viewport: null,
      colorScheme: null,
      browser: null,
      assisted: false,
      fullEvidence: false,
      earlExport: false,
      technologyEvidence: false,
      screenReaderTranscript: false
    };
  }

  const normalizedPrefix = match[1].toUpperCase();
  const isScanIssue = normalizedPrefix === "SCAN";
  const remainingTitle = match[2].trim();
  
  // Extract engine specifications from the title.
  // QualWeb is intentionally ignored because it is no longer a supported engine.
  const engineKeywords = ["AXE", "ALFA", "ACCESSLINT", "EQUALACCESS", "ALL"];
  const foundEngines = [];
  let scanTitle = remainingTitle;

  // Strip unsupported legacy keywords so stale issue titles do not leak into the
  // scan title and default engine resolution still works as intended.
  scanTitle = scanTitle.replace(/\bQUALWEB\b/gi, "").trim();

  // Check for engine keywords in the title
  for (const keyword of engineKeywords) {
    const regex = new RegExp(`\\b${keyword}\\b`, "i");
    if (regex.test(scanTitle)) {
      foundEngines.push(keyword.toLowerCase());
      // Remove the keyword from the title
      scanTitle = scanTitle.replace(regex, "").trim();
    }
  }

  // Extract REMEDIATE keyword — opt-in flag for AI-powered fix suggestions
  let remediate = false;
  if (/\bREMEDIATE\b/i.test(scanTitle)) {
    remediate = true;
    scanTitle = scanTitle.replace(/\bREMEDIATE\b/i, "").trim();
  }

  // Extract ASSISTED: keyword — opt-in flag for the assisted element inventory.
  // The colon is required so a site title like "Assisted Living" does not opt in.
  let assisted = false;
  if (/\bASSISTED:\s*/i.test(scanTitle)) {
    assisted = true;
    scanTitle = scanTitle.replace(/\bASSISTED:\s*/i, "").trim();
  }

  // Extract FULL-EVIDENCE: keyword — opt-in for the large evidence profile.
  let fullEvidence = false;
  if (/\bFULL[- ]EVIDENCE:\s*/i.test(scanTitle)) {
    fullEvidence = true;
    scanTitle = scanTitle.replace(/\bFULL[- ]EVIDENCE:\s*/i, "").trim();
  }

  // Extract EARL: keyword — opt-in for the optional EARL 1.0 JSON-LD export.
  let earlExport = false;
  if (/\bEARL:\s*/i.test(scanTitle)) {
    earlExport = true;
    scanTitle = scanTitle.replace(/\bEARL:\s*/i, "").trim();
  }

  // Extract TECH: keyword — opt-in for the optional technology observation evidence.
  let technologyEvidence = false;
  if (/\bTECH:\s*/i.test(scanTitle)) {
    technologyEvidence = true;
    scanTitle = scanTitle.replace(/\bTECH:\s*/i, "").trim();
  }

  // Extract SCREEN-READER: keyword — opt-in for the simulated screen reader transcript.
  let screenReaderTranscript = false;
  if (/\bSCREEN[- ]READER:\s*/i.test(scanTitle)) {
    screenReaderTranscript = true;
    scanTitle = scanTitle.replace(/\bSCREEN[- ]READER:\s*/i, "").trim();
  }

  // Extract TIME:N delay specification from the title (e.g. "TIME:5" = 5 second delay)
  // Default delay is 2 seconds to allow slow-loading pages to fully render
  const DEFAULT_PAGE_LOAD_DELAY = 2;
  let pageLoadDelay = DEFAULT_PAGE_LOAD_DELAY;
  const timeMatch = scanTitle.match(/\bTIME:(\d+)\b/i);
  if (timeMatch) {
    const requestedSeconds = parseInt(timeMatch[1], 10);
    pageLoadDelay = Math.min(Math.max(requestedSeconds, 0), 300);
    scanTitle = scanTitle.replace(/\bTIME:\d+\b/i, "").trim();
  }

  let viewport = null;
  const viewportMatch = scanTitle.match(/\bVIEWPORT:\s*([a-z-]+|\d+\s*[x×]\s*\d+)\b/i);
  if (viewportMatch) {
    viewport = viewportMatch[1].trim();
    scanTitle = scanTitle.replace(/\bVIEWPORT:\s*([a-z-]+|\d+\s*[x×]\s*\d+)\b/i, "").trim();
  }

  let colorScheme = null;
  const colorSchemeMatch = scanTitle.match(/\bCOLORSCHEME:\s*(light|dark|both)\b/i);
  if (colorSchemeMatch) {
    colorScheme = colorSchemeMatch[1].trim();
    scanTitle = scanTitle.replace(/\bCOLORSCHEME:\s*(light|dark|both)\b/i, "").trim();
  }

  let browser = null;
  const browserMatch = scanTitle.match(/\bBROWSER:\s*(chromium|firefox|webkit)\b/i);
  if (browserMatch) {
    browser = browserMatch[1].trim();
    scanTitle = scanTitle.replace(/\bBROWSER:\s*(chromium|firefox|webkit)\b/i, "").trim();
  }
  
  // Clean up extra whitespace
  scanTitle = scanTitle.replace(/\s+/g, " ").trim();
  
  // Return engines found in the title, or empty array if none — caller resolves the default
  const engines = [...foundEngines];

  return {
    isScanIssue,
    isTimedIssue: !isScanIssue,
    isRunnableIssue: true,
    triggerType: normalizedPrefix,
    scanTitle,
    engines,
    pageLoadDelay,
    remediate,
    viewport,
    colorScheme,
    browser,
    assisted,
    fullEvidence,
    earlExport,
    technologyEvidence,
    screenReaderTranscript
  };
}

export function parseScanIssue(issueEvent) {
  if (!issueEvent?.issue) {
    return {
      ok: false,
      errors: ["Missing issue payload."],
      value: null
    };
  }

  const issue = issueEvent.issue;
  const body = issue.body ?? "";
  const issueTitle = issue.title ?? "";
  const titleInfo = extractScanTitle(issueTitle);
  const explicitScope = parseExplicitTargetScope(body);

  let requestedUrls = [];
  let needsCrawl = false;
  let crawlBaseUrl = null;
  let crawlPageCount = null;
  let finalRequestedUrls = requestedUrls;
  let scopeErrors = [];

  if (explicitScope.declared) {
    // An explicit "Scope: Explicit target page." declaration opts out of the
    // legacy whole-body fallback and of crawl discovery. Only its dedicated
    // "Target website" or "URLs" section is authoritative.
    scopeErrors = explicitScope.errors;
    requestedUrls = explicitScope.urls;
    finalRequestedUrls = requestedUrls;
  } else {
    const urlsSection = extractSection(body, "URLs");

    // Collect candidate URLs from all text formats present in the body,
    // then unwrap Google search wrappers and deduplicate (preserving order).
    const isHttpUrl = (v) => v.startsWith("http://") || v.startsWith("https://");
    const plainBodyUrls = splitUrls(body).filter(isHttpUrl);
    const hrefBodyUrls = extractHrefUrls(body).filter(isHttpUrl);
    const mdLinkBodyUrls = extractMarkdownLinkUrls(body).filter(isHttpUrl);
    const seenBody = new Set();
    const fallbackUrls = [];
    for (const raw of [...plainBodyUrls, ...hrefBodyUrls, ...mdLinkBodyUrls]) {
      const url = unwrapGoogleUrl(raw);
      if (!seenBody.has(url)) {
        seenBody.add(url);
        fallbackUrls.push(url);
      }
    }

    // Prefer the explicit # URLs section when it has content; otherwise use the full-body fallback.
    const urlsSectionItems = splitUrls(urlsSection);
    const urlsSectionCandidates = urlsSectionItems.length > 0
      ? urlsSectionItems
      : fallbackUrls;
    const seen = new Set();
    for (const raw of urlsSectionCandidates) {
      const url = unwrapGoogleUrl(raw);
      if (validateUriLike(url) && !seen.has(url)) {
        seen.add(url);
        requestedUrls.push(url);
      }
    }

    // Determine if crawl mode is needed.
    // Crawl mode triggers when only a single URL is available to scan, so the scanner
    // can discover more URLs via sitemap.xml or page crawl before running accessibility checks.
    // This covers two cases:
    //   1. The scan title is itself a URL and the body has no URLs (original behavior).
    //   2. Exactly one valid URL is provided in the body (new: expand single-URL submissions).
    // When multiple URLs are provided in the body, the user has explicitly chosen the URL list
    // and crawl mode does not apply.
    // A title may contain display text after the URL (for example
    // "SCAN: https://example.com/ SUNDAY"). Strip that text before using the URL
    // as a crawl target so the crawler never receives a malformed value such as
    // "https://example.com/ SUNDAY".
    const titleUrl = extractFirstUrl(titleInfo.scanTitle);
    const scanTitleIsUrl = Boolean(titleUrl) && titleUrl === String(titleInfo.scanTitle).trim();
    const validBodyUrls = requestedUrls.filter((v) => validateUriLike(v));
    needsCrawl = validBodyUrls.length <= 1 && (scanTitleIsUrl || validBodyUrls.length === 1 || Boolean(titleUrl));
    finalRequestedUrls = requestedUrls;

    if (needsCrawl) {
      // Prefer the title URL as the crawl base when the title is a URL (it represents the
      // site root); otherwise fall back to the single body URL.
      crawlBaseUrl = validBodyUrls[0] || titleUrl;
      crawlPageCount = extractPageCount(urlsSection);
      // Use the base URL as the sole requested URL so schema validation passes.
      // run-scan.mjs will replace this list with the crawled URLs before scanning.
      finalRequestedUrls = [crawlBaseUrl];
    }
  }

  // Engine selection priority: body "Engine:" line > title keywords > default (axe + random)
  const bodyEngines = extractBodyEngines(body);
  const titleEngines = titleInfo.engines;
  const engines = bodyEngines ?? (titleEngines.length > 0 ? titleEngines : getDefaultEngines());
  const bodyScanContext = extractBodyScanContext(body);
  const assisted = titleInfo.assisted === true || extractBodyAssisted(body);
  const fullEvidence = titleInfo.fullEvidence === true || extractBodyFullEvidence(body);
  const earlExport = titleInfo.earlExport === true || extractBodyEarlExport(body);
  const technologyEvidence = titleInfo.technologyEvidence === true || extractBodyTechnologyEvidence(body);
  const screenReaderTranscript = titleInfo.screenReaderTranscript === true || extractBodyScreenReaderTranscript(body);
  const scanContext = buildScanContext({
    viewport: bodyScanContext.viewport ?? titleInfo.viewport,
    colorScheme: bodyScanContext.colorScheme ?? titleInfo.colorScheme,
    browser: bodyScanContext.browser ?? titleInfo.browser
  });

  const requestId = `${issue.number}-${randomUUID()}`;
  const request = {
    requestId,
    issueNumber: issue.number,
    issueUrl: issue.html_url,
    submittedBy: issue.user?.login ?? "unknown",
    submittedAt: issue.created_at ?? new Date().toISOString(),
    requestLabel: extractSection(body, "Request Label") || "scan-request",
    issueTitle,
    scanTitle: titleInfo.scanTitle,
    requestedUrls: finalRequestedUrls,
    engines,
    pageLoadDelay: titleInfo.pageLoadDelay ?? 2,
    viewport: scanContext.viewport,
    colorScheme: scanContext.colorScheme,
    browser: scanContext.browser,
    assisted,
    fullEvidence,
    earlExport,
    technologyEvidence,
    screenReaderTranscript
  };

  const validation = validateScanRequest(request);
  const errors = [...scopeErrors, ...validation.errors];
  const ok = errors.length === 0;
  return {
    ok,
    errors,
    value: ok ? request : null,
    isScanIssue: titleInfo.isScanIssue,
    isTimedIssue: titleInfo.isTimedIssue,
    isRunnableIssue: titleInfo.isRunnableIssue,
    triggerType: titleInfo.triggerType,
    engines,
    pageLoadDelay: titleInfo.pageLoadDelay ?? 2,
    remediate: titleInfo.remediate ?? false,
    viewport: scanContext.viewport,
    colorScheme: scanContext.colorScheme,
    browser: scanContext.browser,
    assisted,
    fullEvidence,
    earlExport,
    technologyEvidence,
    screenReaderTranscript,
    scanContext,
    needsCrawl,
    crawlBaseUrl,
    crawlPageCount
  };
}

export function validateUriLike(value) {
  try {
    const parsed = new URL(value);
    return ["http:", "https:"].includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function validateScanRequest(candidate) {
  const errors = [];

  for (const key of scanRequestSchema.required) {
    if (candidate[key] === undefined || candidate[key] === null || candidate[key] === "") {
      errors.push(`Missing required field: ${key}`);
    }
  }

  if (candidate.issueNumber !== undefined && (!Number.isInteger(candidate.issueNumber) || candidate.issueNumber < 1)) {
    errors.push("issueNumber must be an integer >= 1");
  }

  if (candidate.issueUrl && !validateUriLike(candidate.issueUrl)) {
    errors.push("issueUrl must be a valid http/https URL");
  }

  if (!Array.isArray(candidate.requestedUrls)) {
    errors.push("requestedUrls must be an array");
  } else {
    if (candidate.requestedUrls.length < 1 || candidate.requestedUrls.length > 500) {
      errors.push("requestedUrls must contain between 1 and 500 URLs");
    }

    candidate.requestedUrls.forEach((value, index) => {
      if (!validateUriLike(value)) {
        errors.push(`requestedUrls[${index}] is not a valid http/https URL`);
      }
    });
  }

  if (candidate.viewport !== undefined) {
    const width = Number(candidate.viewport?.width);
    const height = Number(candidate.viewport?.height);
    if (!Number.isInteger(width) || width < 1 || !Number.isInteger(height) || height < 1) {
      errors.push("viewport must include integer width and height >= 1");
    }
  }

  if (candidate.colorScheme !== undefined && !normalizeColorScheme(candidate.colorScheme)) {
    errors.push("colorScheme must be one of: light, dark, both");
  }

  if (candidate.browser !== undefined && !normalizeBrowser(candidate.browser)) {
    errors.push("browser must be one of: chromium, firefox, webkit");
  }

  if (candidate.assisted !== undefined && typeof candidate.assisted !== "boolean") {
    errors.push("assisted must be a boolean");
  }

  if (candidate.fullEvidence !== undefined && typeof candidate.fullEvidence !== "boolean") {
    errors.push("fullEvidence must be a boolean");
  }

  if (candidate.earlExport !== undefined && typeof candidate.earlExport !== "boolean") {
    errors.push("earlExport must be a boolean");
  }

  if (candidate.technologyEvidence !== undefined && typeof candidate.technologyEvidence !== "boolean") {
    errors.push("technologyEvidence must be a boolean");
  }

  if (candidate.screenReaderTranscript !== undefined && typeof candidate.screenReaderTranscript !== "boolean") {
    errors.push("screenReaderTranscript must be a boolean");
  }

  const knownKeys = new Set(Object.keys(scanRequestSchema.properties));
  for (const key of Object.keys(candidate)) {
    if (!knownKeys.has(key)) {
      errors.push(`Unexpected field: ${key}`);
    }
  }

  return {
    ok: errors.length === 0,
    errors
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const samplePath = process.argv[2];
  if (!samplePath) {
    console.error("Usage: node scanner/parse-issue.mjs <issue-event-json-file>");
    process.exitCode = 1;
  } else {
    const payload = JSON.parse(readFileSync(samplePath, "utf8"));
    const result = parseScanIssue(payload);
    process.stdout.write(JSON.stringify(result, null, 2));
  }
}
