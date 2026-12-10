/**
 * Website scope for discovered URLs.
 *
 * A GitHub Pages *origin* can host many unrelated projects:
 *
 *   https://mgifford.github.io/record-a-goose-sighting/
 *   https://mgifford.github.io/dot-gov-scans/
 *
 * The historical crawler filtered only by origin, so a scan of the first site
 * could enqueue pages from the second (see issue #401 and the 2026-12-09 run
 * log, which scanned `/dot-gov-scans/domains.html`). Scope is therefore an
 * origin **and** path-prefix decision.
 *
 * Existing SSRF validation in `scanner/validate-targets.mjs` is unchanged and
 * still runs on every accepted target. This module answers only "is this URL
 * part of the website the audit was asked to cover?".
 *
 * @module scope
 */

/**
 * Normalise a path prefix so the boundary comparison is unambiguous:
 * leading slash, no duplicate slashes, trailing slash.
 *
 * @param {string} prefix
 * @returns {string}
 */
export function normalizePathPrefix(prefix) {
  let value = String(prefix ?? "/").trim();
  if (!value.startsWith("/")) value = `/${value}`;
  value = value.replace(/\/{2,}/g, "/");
  if (!value.endsWith("/")) value = `${value}/`;
  return value;
}

/**
 * Derive the narrowest sensible scope for a seed URL.
 *
 * The seed's directory is the prefix, so a project page
 * (`/record-a-goose-sighting/`) does not include sibling projects, while an
 * origin-root seed (`/`) still covers the whole site. A seed that names a file
 * (`/report.html`) scopes to its directory.
 *
 * @param {string} seedUrl
 * @returns {{seedUrl: string, allowedOrigins: string[], allowedPathPrefixes: string[]}|null}
 */
export function deriveScope(seedUrl) {
  let url;
  try {
    url = new URL(seedUrl);
  } catch {
    return null;
  }
  if (!["http:", "https:"].includes(url.protocol)) return null;
  if (url.username || url.password) return null;

  const path = url.pathname || "/";
  const prefix = path.endsWith("/")
    ? path
    : path.slice(0, path.lastIndexOf("/") + 1) || "/";

  return {
    seedUrl: url.toString(),
    allowedOrigins: [url.origin],
    allowedPathPrefixes: [normalizePathPrefix(prefix)]
  };
}

const ENCODED_SEGMENT_RE = /%(?:2e|2f|5c)/i;

function hasEncodedPathControl(pathname) {
  // `%2e%2e`, `%2f` and `%5c` can be decoded by a server into `..`, `/` or `\`.
  // Reject them rather than trying to normalise an attacker-controlled path.
  return ENCODED_SEGMENT_RE.test(pathname);
}

function prefixesForOrigin(scope, origin) {
  if (Array.isArray(scope?.origins)) {
    const entry = scope.origins.find((item) => item?.origin === origin);
    if (!entry) return null;
    return Array.isArray(entry.allowedPathPrefixes) && entry.allowedPathPrefixes.length > 0
      ? entry.allowedPathPrefixes.map(normalizePathPrefix)
      : ["/"];
  }
  const prefixes = Array.isArray(scope?.allowedPathPrefixes) ? scope.allowedPathPrefixes : [];
  return prefixes.length > 0 ? prefixes.map(normalizePathPrefix) : ["/"];
}

/**
 * @param {string} candidate
 * @param {{allowedOrigins?: string[], allowedPathPrefixes?: string[], origins?: {origin: string, allowedPathPrefixes?: string[]}[]}} scope
 * @returns {boolean}
 */
export function isUrlInScope(candidate, scope) {
  let url;
  try {
    url = new URL(String(candidate));
  } catch {
    return false;
  }

  if (!["http:", "https:"].includes(url.protocol)) return false;
  if (url.username || url.password) return false;
  if (!scope || typeof scope !== "object") return false;
  if (!Array.isArray(scope.allowedOrigins) || !scope.allowedOrigins.includes(url.origin)) {
    return false;
  }

  const pathname = url.pathname || "/";
  if (hasEncodedPathControl(pathname)) return false;

  const prefixes = prefixesForOrigin(scope, url.origin);
  if (!prefixes) return false;

  return prefixes.some((prefix) => {
    if (prefix === "/") return true;
    const withoutTrailing = prefix.slice(0, -1);
    return pathname === withoutTrailing || pathname.startsWith(prefix);
  });
}

/**
 * Keep the URLs that belong to the audit's website, preserving order and
 * removing duplicates.
 *
 * @param {string[]} urls
 * @param {Parameters<typeof isUrlInScope>[1]} scope
 * @returns {string[]}
 */
export function filterUrlsInScope(urls, scope) {
  const seen = new Set();
  const kept = [];
  for (const url of Array.isArray(urls) ? urls : []) {
    if (typeof url !== "string" || seen.has(url)) continue;
    seen.add(url);
    if (isUrlInScope(url, scope)) kept.push(url);
  }
  return kept;
}

/**
 * Explain why a URL was excluded. Used in crawl logs so an operator can see
 * that a sibling project was removed on purpose rather than missing by
 * accident.
 *
 * @param {string} candidate
 * @param {Parameters<typeof isUrlInScope>[1]} scope
 * @returns {string|null} null when in scope
 */
export function explainOutOfScope(candidate, scope) {
  if (isUrlInScope(candidate, scope)) return null;
  let url;
  try {
    url = new URL(String(candidate));
  } catch {
    return "invalid URL";
  }
  if (!["http:", "https:"].includes(url.protocol)) return "unsupported protocol";
  if (url.username || url.password) return "URL contains credentials";
  if (!scope?.allowedOrigins?.includes(url.origin)) return "different origin";
  if (hasEncodedPathControl(url.pathname)) return "encoded path control characters";
  return "outside the audit path prefix";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [seed, ...candidates] = process.argv.slice(2);
  if (!seed) {
    console.error("Usage: node scanner/scope.mjs <seed-url> [candidate-url ...]");
    process.exitCode = 1;
  } else {
    const scope = deriveScope(seed);
    const results = candidates.map((candidate) => ({
      url: candidate,
      inScope: isUrlInScope(candidate, scope),
      reason: explainOutOfScope(candidate, scope)
    }));
    process.stdout.write(JSON.stringify({ scope, results }, null, 2) + "\n");
  }
}
