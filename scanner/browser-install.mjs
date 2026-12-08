/**
 * Decide which Playwright browsers a scan workflow must install.
 *
 * The issue form stores the browser as a `### Browser` section. The scanner
 * reads that section with `parse-issue.mjs` and resolves "random" per scan.
 * Workflows that duplicate the parsing with an inline `Browser:` regex install
 * only Chromium, while the scanner may pick Firefox or WebKit, dropping axe,
 * AccessLint and reflow-risk for that run (the failure class fixed in #400 and
 * reintroduced by #460).
 *
 * Keep the workflow decision in one place and make it cover the full request:
 * a random request needs every browser it can resolve to.
 */

import { extractRequestedBrowser } from "./parse-issue.mjs";

/**
 * Browsers a workflow must install in addition to Chromium.
 *
 * @param {string} body - Issue body
 * @param {string} [title] - Issue title
 * @returns {string[]} `firefox` and/or `webkit`; empty when Chromium is enough
 */
export function browsersToInstall(body, title = "") {
  const requested = extractRequestedBrowser(body, title);
  if (requested === "random") {
    return ["firefox", "webkit"];
  }
  if (requested === "firefox" || requested === "webkit") {
    return [requested];
  }
  return [];
}
