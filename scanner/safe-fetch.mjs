/**
 * Fetch a public target while revalidating every redirect hop before the next
 * request. Node's default fetch follows redirects internally without exposing
 * each hop to the caller, so this wrapper uses manual redirects.
 */
import { validateTargetWithDns } from "./validate-targets.mjs";

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);
const DEFAULT_MAX_REDIRECTS = 20;

/**
 * @param {string} url
 * @param {string} reason
 * @param {string} code
 */
function blockedError(url, reason, code) {
  const error = new Error(`Blocked target '${url}': ${reason}`);
  error.code = code;
  error.url = url;
  return error;
}

/**
 * Fetch with manual redirect handling. Every initial and redirect URL is
 * validated, including DNS resolution, before a request is sent to it.
 *
 * @param {string|URL} input
 * @param {RequestInit} [init]
 * @param {{fetchImpl?: Function, lookup?: Function, timeoutMs?: number, maxRedirects?: number}} [options]
 * @returns {Promise<Response>}
 */
export async function fetchWithValidatedRedirects(input, init = {}, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const lookup = options.lookup;
  const timeoutMs = options.timeoutMs;
  const maxRedirects = options.maxRedirects ?? DEFAULT_MAX_REDIRECTS;
  let current;
  try {
    current = new URL(String(input)).toString();
  } catch {
    throw blockedError(String(input), "invalid URL format", "BLOCKED_TARGET");
  }
  let method = String(init.method ?? "GET").toUpperCase();
  let body = init.body;
  const baseHeaders = init.headers;

  for (let redirects = 0; ; redirects += 1) {
    const check = await validateTargetWithDns(current, {
      lookup,
      timeoutMs,
      allowNonWebDocuments: options.allowNonWebDocuments === true
    });
    if (!check.accepted) {
      throw blockedError(current, check.reason, "BLOCKED_TARGET");
    }

    const headers = redirects === 0 ? baseHeaders : withoutRedirectBodyHeaders(baseHeaders);
    const response = await fetchImpl(current, {
      ...init,
      method,
      ...(body === undefined ? {} : { body }),
      headers,
      redirect: "manual"
    });

    if (!REDIRECT_STATUSES.has(response.status)) return response;
    const location = response.headers.get("location");
    if (!location) return response;
    if (response.body) await response.body.cancel().catch(() => {});

    if (redirects >= maxRedirects) {
      throw blockedError(current, `more than ${maxRedirects} redirects`, "TOO_MANY_REDIRECTS");
    }

    let next;
    try {
      next = new URL(location, current).toString();
    } catch {
      throw blockedError(current, `redirect Location is not a valid URL`, "BLOCKED_TARGET");
    }

    const methodStillAllowed = method === "GET" || method === "HEAD";
    if (response.status === 303 || ((response.status === 301 || response.status === 302) && !methodStillAllowed)) {
      method = "GET";
      body = undefined;
    }
    current = next;
  }
}

function withoutRedirectBodyHeaders(headers) {
  if (!headers) return headers;
  const copy = new Headers(headers);
  copy.delete("content-length");
  copy.delete("content-type");
  return copy;
}
