/**
 * URL submission form handler for alfa-scan
 * Parses URLs, validates them, and creates GitHub issues for scanning
 */

import { buildScanContext, formatViewportToken, resolveBrowserChoice, VIEWPORT_SIZE_RE, DEFAULT_BROWSER } from "./scan-context.js";

// Regex to match any case variation of "scan:" prefix with zero or more spaces
// Intentionally uses \s* to handle spaces, tabs, and other whitespace that users might accidentally include
const SCAN_PREFIX_REGEX = /^scan:\s*/i;

// Maximum GitHub URL length to avoid "URL too long" errors
// GitHub's server rejects URLs that exceed ~8192 characters; 8000 provides a safe margin
const MAX_GITHUB_URL_LENGTH = 8000;

// Wait for a pause in typing before announcing the URL count to screen readers
const URL_STATUS_DELAY_MS = 1000;
const ALERT_TEXT_DELAY_MS = 100;

// File extensions that indicate non-web documents which cannot be accessibility-scanned
const NON_WEB_EXTENSIONS = new Set([
  // Documents
  "pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx",
  "odt", "ods", "odp", "rtf", "txt", "csv",
  // Images
  "jpg", "jpeg", "png", "gif", "bmp", "svg", "ico", "webp", "tiff", "tif", "avif",
  // Audio
  "mp3", "wav", "ogg", "flac", "aac", "m4a",
  // Video
  "mp4", "avi", "mov", "wmv", "mkv", "webm", "flv",
  // Archives
  "zip", "tar", "gz", "bz2", "rar", "7z",
  // Executables / packages
  "exe", "dmg", "pkg", "msi", "apk", "deb", "rpm",
  // E-books
  "epub", "mobi", "azw", "azw3", "fb2", "lit",
  // Data / code (not HTML pages)
  "json", "xml", "yaml", "yml", "rss", "atom",
  // Fonts
  "ttf", "otf", "woff", "woff2", "eot"
]);

// Check if URL points to a non-web document that cannot be accessibility-scanned
function isNonWebDocument(url) {
  const path = url.pathname.toLowerCase();
  const lastSegment = path.split("/").pop() || "";
  const dotIndex = lastSegment.lastIndexOf(".");
  if (dotIndex === -1) return false;
  const ext = lastSegment.slice(dotIndex + 1);
  return NON_WEB_EXTENSIONS.has(ext);
}

// Parse URLs from text input (supports line-by-line and CSV formats)
export function parseUrls(rawText) {
  return rawText
    .split(/[\n,]/g)
    .map((value) => value.trim())
    .filter(Boolean)
    .filter((value) => value.startsWith("http://") || value.startsWith("https://"));
}

// Validate URL syntax
export function isValidUrl(urlString) {
  try {
    const url = new URL(urlString);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// Check if URL is localhost
function isLocalhost(url) {
  const hostname = url.hostname.toLowerCase();
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
}

// Check if IPv4 address is in private range
function isPrivateIPv4(hostname) {
  const ipv4Pattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
  const match = hostname.match(ipv4Pattern);
  if (!match) return false;

  const octets = match.slice(1).map(Number);
  
  // 10.0.0.0/8
  if (octets[0] === 10) return true;
  
  // 172.16.0.0/12
  if (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) return true;
  
  // 192.168.0.0/16
  if (octets[0] === 192 && octets[1] === 168) return true;
  
  // 169.254.0.0/16 (link-local)
  if (octets[0] === 169 && octets[1] === 254) return true;
  
  return false;
}

// Check if IPv6 address is in private range
function isPrivateIPv6(hostname) {
  const lower = hostname.toLowerCase();
  
  // Remove brackets if present (URL hostname includes brackets for IPv6)
  const bare = lower.replace(/^\[|\]$/g, '');
  
  // Link-local: fe80::/10
  if (bare.startsWith("fe80:")) return true;
  
  // Unique local: fc00::/7
  if (bare.startsWith("fc") || bare.startsWith("fd")) return true;
  
  // Loopback: ::1
  if (bare === "::1") return true;
  
  return false;
}

// Validate that URL is publicly accessible
export function validateUrl(urlString) {
  if (!isValidUrl(urlString)) {
    return { valid: false, reason: "Invalid URL format" };
  }

  const url = new URL(urlString);

  // Check for localhost
  if (isLocalhost(url)) {
    return { valid: false, reason: "Localhost URLs are not allowed" };
  }

  // Check for private IPv4
  if (isPrivateIPv4(url.hostname)) {
    return { valid: false, reason: "Private IP addresses are not allowed" };
  }

  // Check for private IPv6
  if (isPrivateIPv6(url.hostname)) {
    return { valid: false, reason: "Private IPv6 addresses are not allowed" };
  }

  // Check for non-web document file types
  if (isNonWebDocument(url)) {
    return { valid: false, reason: "Non-web document URLs cannot be accessibility-scanned (e.g. PDFs, images, videos)" };
  }

  return { valid: true, reason: "" };
}

// Validate all URLs and separate into accepted/rejected
export function validateUrls(urls) {
  const accepted = [];
  const rejected = [];

  for (const url of urls) {
    const validation = validateUrl(url);
    if (validation.valid) {
      accepted.push(url);
    } else {
      rejected.push({ url, reason: validation.reason });
    }
  }

  return { accepted, rejected };
}

export function formatScanContextSection(options = {}) {
  const scanContext = buildScanContext(options);
  const rawViewport = typeof options?.viewport === "string" ? options.viewport.trim() : "";
  const viewportToken = VIEWPORT_SIZE_RE.test(rawViewport)
    ? rawViewport.toLowerCase().replace(/\s*[×]\s*/g, "x").replace(/\s+/g, "")
    : formatViewportToken(scanContext);
  return `### Scan context

Viewport: ${viewportToken}
ColorScheme: ${scanContext.colorScheme}
Browser: ${scanContext.browser}
${options.screenReaderTranscript ? "Screen reader transcript: yes\n" : ""}`;
}

// Format issue body for GitHub issue creation
/** Escape typed text before it goes into innerHTML. */
export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function formatIssueBody(scanTitle, urls, options = {}) {
  return `# URLs

${urls.join("\n")}

${formatScanContextSection(options)}
`;
}

// Extract GitHub owner and repo from the current GitHub Pages URL.
// Returns null if the current page is not a GitHub Pages URL.
function getGitHubRepoInfo() {
  const hostname = window.location.hostname;
  const pathname = window.location.pathname;
  const pagesMatch = hostname.match(/^(.+)\.github\.io$/);
  if (!pagesMatch) return null;
  const owner = pagesMatch[1];
  // Extract repo name from pathname (e.g., /open-scans/ -> open-scans)
  // Fallback to "open-scans" matches the deployed GitHub Pages URL path for this project
  const pathMatch = pathname.match(/^\/([^/]+)/);
  const repo = pathMatch ? pathMatch[1] : "open-scans";
  return { owner, repo };
}

// Apply GitHub URL length limit to pre-validated accepted URLs.
// Returns { fitting, tooLong } where tooLong items have { url, reason }.
// URLs are accepted greedily in order; once adding the next URL would exceed
// MAX_GITHUB_URL_LENGTH, it and all remaining URLs go into tooLong.
export function applyGitHubUrlLimit(accepted, owner, repo, scanTitle, options = {}) {
  const issueTitle = `SCAN: ${scanTitle.replace(SCAN_PREFIX_REGEX, "")}`;
  const encodedTitle = encodeURIComponent(issueTitle);
  const baseUrl = `https://github.com/${owner}/${repo}/issues/new?title=${encodedTitle}&body=`;
  const bodyPrefix = encodeURIComponent("# URLs\n\n");
  const bodySuffix = encodeURIComponent(`\n${formatScanContextSection(options)}`);

  let currentLength = baseUrl.length + bodyPrefix.length + bodySuffix.length;
  const fitting = [];
  const tooLong = [];

  for (const url of accepted) {
    const encodedUrl = encodeURIComponent(`${url}\n`);
    if (currentLength + encodedUrl.length <= MAX_GITHUB_URL_LENGTH) {
      fitting.push(url);
      currentLength += encodedUrl.length;
    } else {
      tooLong.push({ url, reason: "URL too long for GitHub issue creation" });
    }
  }

  return { fitting, tooLong };
}

// Create GitHub issue via authenticated API call
export async function createGitHubIssue(scanTitle, urls, options = {}) {
  const repoInfo = getGitHubRepoInfo();
  if (!repoInfo) {
    throw new Error("Could not determine GitHub repository from URL");
  }
  const { owner, repo } = repoInfo;

  // For GitHub Pages, we need to handle authentication differently
  // Since we can't make authenticated API calls from client-side JavaScript,
  // we'll redirect to GitHub's issue creation URL with pre-filled data

  // Prepend "SCAN: " and normalize any existing prefix (case-insensitive)
  // replace() returns the original string if pattern doesn't match
  const issueTitle = `SCAN: ${scanTitle.replace(SCAN_PREFIX_REGEX, "")}`;
  const issueBody = formatIssueBody(scanTitle, urls, options);

  // Encode the issue title and body for URL
  const encodedTitle = encodeURIComponent(issueTitle);
  const encodedBody = encodeURIComponent(issueBody);

  // Construct GitHub issue creation URL
  const githubUrl = `https://github.com/${owner}/${repo}/issues/new?title=${encodedTitle}&body=${encodedBody}`;

  return githubUrl;
}

// Initialize form
function initForm() {
  const form = document.getElementById("scan-form");
  const urlsTextarea = document.getElementById("urls");
  const previewDiv = document.getElementById("preview");
  const urlCountDiv = document.getElementById("url-count");
  const urlListDiv = document.getElementById("url-list");
  const urlStatus = document.getElementById("url-status");
  const submitButton = document.getElementById("submit-button");
  const loadingDiv = document.getElementById("loading");
  const errorDiv = document.getElementById("error-message");
  const successDiv = document.getElementById("success-message");
  const viewportSelect = document.getElementById("scan-viewport");
  const viewportWidthInput = document.getElementById("scan-viewport-width");
  const viewportHeightInput = document.getElementById("scan-viewport-height");
  const customViewportFields = document.getElementById("custom-viewport-fields");
  const colorSchemeSelect = document.getElementById("scan-color-scheme");
  const browserSelect = document.getElementById("scan-browser");
  const transcriptCheckbox = document.getElementById("screen-reader-transcript");
  let resolvedBrowser = null;
  let urlStatusTimer;

  // Show the alert first and add its text a moment later: a region that appears with
  // its text already inside was silent in Orca with Firefox.
  function showError(message) {
    errorDiv.classList.add("visible");
    setTimeout(() => { errorDiv.textContent = message; }, ALERT_TEXT_DELAY_MS);
  }

  function announceUrlStatus(message) {
    clearTimeout(urlStatusTimer);
    if (!message) {
      urlStatus.textContent = "";
      return;
    }
    urlStatusTimer = setTimeout(() => { urlStatus.textContent = message; }, URL_STATUS_DELAY_MS);
  }

  function getBrowserChoice() {
    const browser = browserSelect?.value || DEFAULT_BROWSER;
    if (browser !== "random") {
      resolvedBrowser = browser;
      return browser;
    }

    if (!resolvedBrowser) {
      resolvedBrowser = resolveBrowserChoice(browser) || DEFAULT_BROWSER;
    }

    return resolvedBrowser;
  }

  function getScanOptions() {
    const viewport = viewportSelect?.value === "custom"
      ? `${viewportWidthInput?.value || ""}x${viewportHeightInput?.value || ""}`
      : viewportSelect?.value;
    return {
      viewport,
      colorScheme: colorSchemeSelect?.value,
      browser: getBrowserChoice(),
      screenReaderTranscript: transcriptCheckbox?.checked === true
    };
  }

  function updateViewportInputs() {
    const isCustom = viewportSelect?.value === "custom";
    if (customViewportFields) {
      customViewportFields.hidden = !isCustom;
    }
    if (viewportWidthInput) {
      viewportWidthInput.required = isCustom;
      if (!isCustom) viewportWidthInput.value = "";
    }
    if (viewportHeightInput) {
      viewportHeightInput.required = isCustom;
      if (!isCustom) viewportHeightInput.value = "";
    }
  }

  updateViewportInputs();
  viewportSelect?.addEventListener("change", updateViewportInputs);
  browserSelect?.addEventListener("change", () => {
    resolvedBrowser = browserSelect?.value === "random" ? null : browserSelect?.value;
  });

  // Update preview on input
  urlsTextarea.addEventListener("input", () => {
    const rawText = urlsTextarea.value;
    const urls = parseUrls(rawText);
    
    if (urls.length === 0) {
      previewDiv.classList.remove("visible");
      submitButton.disabled = false;
      announceUrlStatus("");
      return;
    }

    const { accepted: validUrls, rejected } = validateUrls(urls);

    // Apply GitHub URL length limit
    const scanTitle = document.getElementById("scan-title").value.trim() || "Scan";
    const repoInfo = getGitHubRepoInfo();
    let accepted = validUrls;
    let urlsTooLong = [];
    if (repoInfo) {
        const result = applyGitHubUrlLimit(validUrls, repoInfo.owner, repoInfo.repo, scanTitle, getScanOptions());
      accepted = result.fitting;
      urlsTooLong = result.tooLong;
    }

    const total = urls.length;

    // Show preview
    previewDiv.classList.add("visible");

    // Build count message
    let countText = `Total: ${total} URLs (${accepted.length} accepted`;
    if (urlsTooLong.length > 0 && rejected.length === 0) {
      countText += `, ${urlsTooLong.length} rejected — URL${urlsTooLong.length === 1 ? "" : "s"} too long for GitHub`;
    } else if (urlsTooLong.length > 0) {
      countText += `, ${rejected.length} rejected, ${urlsTooLong.length} URL${urlsTooLong.length === 1 ? "" : "s"} too long for GitHub`;
    } else if (rejected.length > 0) {
      countText += `, ${rejected.length} rejected`;
    }
    countText += ")";
    urlCountDiv.textContent = countText;
    
    if (accepted.length === 0) {
      urlCountDiv.className = "url-count invalid";
      urlCountDiv.textContent += " — Enter at least one valid URL to continue";
      submitButton.disabled = true;
    } else if (accepted.length > 500) {
      urlCountDiv.className = "url-count invalid";
      urlCountDiv.textContent += " — Maximum 500 URLs allowed";
      submitButton.disabled = true;
    } else {
      urlCountDiv.className = "url-count valid";
      submitButton.disabled = false;
    }

    announceUrlStatus(urlCountDiv.textContent);

    // Update URL list
    urlListDiv.innerHTML = "";
    
    // Show accepted URLs
    for (const url of accepted) {
      const div = document.createElement("div");
      div.className = "url-item accepted";
      div.textContent = `✓ ${url}`;
      urlListDiv.appendChild(div);
    }
    
    // Show rejected URLs (validation failures)
    for (const { url, reason } of rejected) {
      const div = document.createElement("div");
      div.className = "url-item rejected";
      div.innerHTML = `✗ ${escapeHtml(url)}<div class="reason">${escapeHtml(reason)}</div>`;
      urlListDiv.appendChild(div);
    }

    // Show URLs rejected due to GitHub URL length limit
    for (const { url, reason } of urlsTooLong) {
      const div = document.createElement("div");
      div.className = "url-item rejected";
      div.innerHTML = `✗ ${escapeHtml(url)}<div class="reason">${escapeHtml(reason)}</div>`;
      urlListDiv.appendChild(div);
    }
  });

  // Handle form submission
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // The result of submitting matters more than a pending URL count
    clearTimeout(urlStatusTimer);

    // Hide previous messages
    errorDiv.classList.remove("visible");
    errorDiv.textContent = "";
    successDiv.classList.remove("visible");

    const scanTitle = document.getElementById("scan-title").value.trim();
    const rawText = urlsTextarea.value;
    const urls = parseUrls(rawText);
    const { accepted: validUrls } = validateUrls(urls);

    // Apply GitHub URL length limit so the generated URL doesn't exceed GitHub's limit
    const repoInfo = getGitHubRepoInfo();
      const accepted = (repoInfo && validUrls.length > 0)
      ? applyGitHubUrlLimit(validUrls, repoInfo.owner, repoInfo.repo, scanTitle, getScanOptions()).fitting
      : validUrls;

    // Validate
    if (accepted.length === 0) {
      showError("No valid URLs to scan. Please enter at least one public HTTP/HTTPS URL.");
      return;
    }

    if (accepted.length > 500) {
      showError(`Too many URLs. Maximum 500 URLs allowed, but ${accepted.length} were provided.`);
      return;
    }

    // Show loading state
    submitButton.disabled = true;
    loadingDiv.classList.add("visible");

    try {
      // Create GitHub issue URL
      const githubUrl = await createGitHubIssue(scanTitle, accepted, getScanOptions());
      
      // Show success message with redirect info
      // One short paragraph, added once the region is visible, so that it is announced once.
      successDiv.classList.add("visible");
      successDiv.innerHTML = `<p>Redirecting to GitHub, where you can review and submit <strong>SCAN: ${escapeHtml(scanTitle)}</strong>. <a href="${githubUrl}" target="_blank">Continue to GitHub</a></p>`;
      
      // Redirect to GitHub after a short delay
      setTimeout(() => {
        window.location.href = githubUrl;
      }, 2000);
      
    } catch (error) {
      console.error("Error creating scan request:", error);
      showError(`Error: ${error.message}`);
      submitButton.disabled = false;
      loadingDiv.classList.remove("visible");
    }
  });
}

// Initialize when DOM is ready (only in browser, not during testing)
if (typeof document !== 'undefined') {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initForm);
  } else {
    initForm();
  }
}
