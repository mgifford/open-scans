import { promises as dns } from "node:dns";
import { BlockList, isIP } from "node:net";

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

export function isNonWebDocument(parsedUrl) {
  // Extract the pathname (ignore query string / fragment)
  const path = parsedUrl.pathname.toLowerCase();
  const lastSegment = path.split("/").pop() || "";
  const dotIndex = lastSegment.lastIndexOf(".");
  if (dotIndex === -1) return false;
  const ext = lastSegment.slice(dotIndex + 1);
  return NON_WEB_EXTENSIONS.has(ext);
}

function normalizeUrl(rawUrl) {
  const parsed = new URL(rawUrl);
  parsed.hash = "";
  return parsed;
}

const BLOCKED_IPV4 = new BlockList();
for (const [network, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.88.99.0", 24],
  ["192.168.0.0", 16],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4]
]) {
  BLOCKED_IPV4.addSubnet(network, prefix, "ipv4");
}

// These include mapped/compatible IPv4, NAT64, Teredo/6to4, unique-local,
// link-local, site-local, multicast, documentation and benchmark ranges.
const BLOCKED_IPV6 = new BlockList();
for (const [network, prefix] of [
  ["::", 96],
  ["::ffff:0:0", 96],
  ["64:ff9b::", 96],
  ["64:ff9b:1::", 48],
  ["100::", 64],
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["3fff::", 20],
  ["fc00::", 7],
  ["fe80::", 10],
  ["fec0::", 10],
  ["ff00::", 8]
]) {
  BLOCKED_IPV6.addSubnet(network, prefix, "ipv6");
}

const BLOCKED_HOST_SUFFIXES = Object.freeze([
  ".localhost",
  ".local",
  ".internal",
  ".localdomain",
  ".home.arpa"
]);

function bareHostname(hostname) {
  const value = String(hostname ?? "").trim().toLowerCase();
  const unbracketed = value.startsWith("[") && value.endsWith("]")
    ? value.slice(1, -1)
    : value;
  return unbracketed.replace(/\.+$/, "");
}

/**
 * Explain whether a literal IPv4/IPv6 address is private, loopback, link-local,
 * multicast, documentation-only or another non-public range. Hostnames must be
 * resolved separately with validateTargetWithDns before a request is made.
 * @param {string} address
 * @returns {string|null}
 */
export function reasonForBlockedAddress(address) {
  const bare = bareHostname(address);
  if (!bare) return "empty hostname";
  if (bare.includes("%")) return "IPv6 zone identifiers are blocked";
  const version = isIP(bare);
  if (version === 4) {
    return BLOCKED_IPV4.check(bare, "ipv4") ? "private/internal IPv4 target is blocked" : null;
  }
  if (version === 6) {
    return BLOCKED_IPV6.check(bare, "ipv6") ? "private/internal IPv6 target is blocked" : null;
  }
  return null;
}

/**
 * Explain why a host is not a permitted public scan target, or null when it is
 * not blocked by the private-network rules. Exported so request parsers that
 * accept non-page URLs (for example evidence API locations) can reuse the same
 * host policy without treating a .json endpoint as a non-web document.
 * @param {string} hostname - URL hostname (brackets allowed for IPv6)
 * @returns {string|null}
 */
export function reasonForBlockedHost(hostname) {
  const bareHost = bareHostname(hostname);
  if (bareHost === "localhost" || bareHost.endsWith(".localhost")) {
    return "localhost targets are blocked";
  }
  if (BLOCKED_HOST_SUFFIXES.some((suffix) => bareHost === suffix.slice(1) || bareHost.endsWith(suffix))) {
    return "local network hostnames are blocked";
  }
  const ipVersion = isIP(bareHost);
  if (ipVersion === 0 && bareHost && !bareHost.includes(".")) {
    return "single-label hostnames are blocked";
  }
  const blockedAddress = reasonForBlockedAddress(bareHost);
  if (blockedAddress) return blockedAddress;
  return null;
}

const DEFAULT_DNS_TIMEOUT_MS = 5000;

function normalizeLookupResults(records) {
  if (!records) return [];
  const list = Array.isArray(records) ? records : [records];
  return list.map((record) => (
    typeof record === "string" ? record : record?.address
  )).filter((address) => typeof address === "string" && address.length > 0);
}

async function resolveHostname(hostname, lookup, timeoutMs) {
  let timer;
  try {
    return await Promise.race([
      lookup(hostname, { all: true, verbatim: true }),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("DNS lookup timed out")), timeoutMs);
      })
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Validate a URL and resolve a hostname before any request. Every address must
 * be public; unresolved hosts and mixed public/private answers are rejected.
 * Literal IP addresses do not need a lookup.
 *
 * @param {unknown} rawUrl
 * @param {{lookup?: Function, timeoutMs?: number}} [options]
 * @returns {Promise<ReturnType<typeof validateTarget>>}
 */
export async function validateTargetWithDns(rawUrl, options = {}) {
  const base = validateTarget(rawUrl, { allowNonWebDocuments: options.allowNonWebDocuments === true });
  if (!base.accepted) return base;
  const host = bareHostname(new URL(base.normalizedUrl).hostname);
  if (isIP(host)) {
    const blockedAddress = reasonForBlockedAddress(host);
    return blockedAddress
      ? { ...base, accepted: false, reason: blockedAddress }
      : base;
  }

  const lookup = options.lookup ?? dns.lookup;
  const timeoutMs = options.timeoutMs ?? DEFAULT_DNS_TIMEOUT_MS;
  let records;
  try {
    records = await resolveHostname(host, lookup, timeoutMs);
  } catch (error) {
    return {
      ...base,
      accepted: false,
      reason: `hostname could not be resolved: ${error instanceof Error ? error.message : String(error)}`
    };
  }
  const addresses = normalizeLookupResults(records);
  if (addresses.length === 0) {
    return { ...base, accepted: false, reason: "hostname did not resolve to a public address" };
  }
  for (const address of addresses) {
    if (isIP(address) === 0) {
      return { ...base, accepted: false, reason: `hostname resolved to an invalid address '${address}'` };
    }
    const blockedAddress = reasonForBlockedAddress(address);
    if (blockedAddress) {
      return {
        ...base,
        accepted: false,
        reason: `hostname resolves to a blocked address (${address}): ${blockedAddress}`
      };
    }
  }
  return base;
}

export function validateTarget(rawUrl, { allowNonWebDocuments = false } = {}) {
  try {
    const parsed = normalizeUrl(rawUrl);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      return {
        accepted: false,
        reason: "only http/https targets are allowed",
        submittedUrl: rawUrl
      };
    }

    const blockedReason = reasonForBlockedHost(parsed.hostname);
    if (blockedReason) {
      return {
        accepted: false,
        reason: blockedReason,
        submittedUrl: rawUrl,
        normalizedUrl: parsed.toString()
      };
    }

    if (!allowNonWebDocuments && isNonWebDocument(parsed)) {
      return {
        accepted: false,
        reason: "non-web document URLs cannot be accessibility-scanned",
        submittedUrl: rawUrl,
        normalizedUrl: parsed.toString()
      };
    }

    return {
      accepted: true,
      reason: null,
      submittedUrl: rawUrl,
      normalizedUrl: parsed.toString()
    };
  } catch {
    return {
      accepted: false,
      reason: "invalid URL format",
      submittedUrl: rawUrl
    };
  }
}

export function validateTargets(rawUrls) {
  const accepted = [];
  const rejected = [];

  for (const rawUrl of rawUrls) {
    const result = validateTarget(rawUrl);
    if (result.accepted) {
      accepted.push(result);
    } else {
      rejected.push(result);
    }
  }

  return {
    accepted,
    rejected
  };
}

export async function validateTargetsWithDns(rawUrls, options = {}) {
  const lookups = new Map();
  const lookup = options.lookup ?? dns.lookup;
  const cachedLookup = (hostname, lookupOptions) => {
    if (!lookups.has(hostname)) lookups.set(hostname, lookup(hostname, lookupOptions));
    return lookups.get(hostname);
  };
  const results = await Promise.all(
    rawUrls.map((rawUrl) => validateTargetWithDns(rawUrl, {
      ...options,
      lookup: cachedLookup
    }))
  );
  return {
    accepted: results.filter((result) => result.accepted),
    rejected: results.filter((result) => !result.accepted)
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const urls = process.argv.slice(2);
  process.stdout.write(JSON.stringify(await validateTargetsWithDns(urls), null, 2));
}
