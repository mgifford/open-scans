/**
 * Serves the working tree to a test browser at the published site's address.
 *
 * Requests under SITE are answered from local files and every other request is
 * blocked, so a run tests the change under review, needs no server and sends
 * nothing to GitHub or to scanned sites. The real address matters: the submit
 * form works out the repository from the `github.io` hostname.
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
export const OUTPUT_DIR = resolve(ROOT, ".tmp/screen-reader");
export const SITE = "https://mgifford.github.io/open-scans/";
export const SUBMIT_URL = SITE;
export const REPORT_URL = `${SITE}screen-reader-fixture/report.html`;

// Saved scan evidence, rendered with the current report generator.
const REPORT_DIR = "reports/issues/issue-401/2026-12-13T10-33-29-109Z";
const REPORT_FILE = resolve(OUTPUT_DIR, "report.html");
const VSR_PATH = "__virtual-screen-reader.js";
const VSR_FILE = resolve(ROOT, "node_modules/@guidepup/virtual-screen-reader/lib/esm/index.browser.js");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

export function renderReport() {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const result = spawnSync(
    process.execPath,
    ["scripts/render-report-fixture.mjs", `--report-dir=${REPORT_DIR}`, `--out=${REPORT_FILE}`],
    { cwd: ROOT, encoding: "utf8" }
  );
  if (result.status !== 0) throw new Error(`Report fixture failed: ${result.stderr || result.error}`);
}

/** @returns {string|null} The local file for a request, or null when it must be blocked. */
export function resolveRequest(href) {
  if (!href.startsWith(SITE)) return null;
  if (href.split(/[?#]/)[0] === REPORT_URL) return REPORT_FILE;
  const path = decodeURIComponent(new URL(href).pathname).slice("/open-scans/".length) || "index.html";
  if (path === VSR_PATH) return VSR_FILE;
  const file = resolve(ROOT, path);
  return file.startsWith(ROOT + sep) ? file : null;
}

/** @param {{ route: Function }} target - A Playwright page or browser context. */
export async function serveWorkingTree(target) {
  await target.route("**/*", async (route) => {
    const file = resolveRequest(route.request().url());
    if (!file) return route.abort();
    try {
      return await route.fulfill({
        body: readFileSync(file),
        contentType: TYPES[extname(file)] ?? "application/octet-stream"
      });
    } catch {
      return route.fulfill({ status: 404, body: "" });
    }
  });
}

/** Start the simulated screen reader inside an open page. */
export async function startVirtualScreenReader(page) {
  await page.evaluate(async (url) => {
    const { virtual } = await import(url);
    window.__vsr = virtual;
    await virtual.start({ container: document.body });
  }, SITE + VSR_PATH);

  return {
    log: () => page.evaluate(() => window.__vsr.spokenPhraseLog()),
    clear: () => page.evaluate(() => window.__vsr.clearSpokenPhraseLog()),
    /** Phrases heard by repeating one navigation command. */
    walk: (command, limit) => page.evaluate(async ([name, max]) => {
      const heard = [];
      for (let i = 0; i < max; i += 1) {
        await window.__vsr.perform(window.__vsr.commands[name]);
        heard.push(await window.__vsr.lastSpokenPhrase());
      }
      return heard;
    }, [command, limit])
  };
}

/** Save what was spoken, with the method, so a person can review it. */
export function saveTranscript(name, method, phrases) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(resolve(OUTPUT_DIR, `${name}.json`), `${JSON.stringify({
    method,
    caveat: "Automated observation. Not a session with a screen reader user and not a WCAG conformance result.",
    name,
    phrases
  }, null, 2)}\n`);
}
