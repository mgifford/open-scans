/**
 * Optional simulated screen reader transcript.
 *
 * When a scan request opts in, open a few of the scanned pages once more and
 * record what Guidepup's Virtual Screen Reader announces from top to bottom.
 * The result is something for a person to read. It adds no findings, counts or
 * conformance results, and nothing here runs in a default scan.
 *
 * @module screen-reader-transcript
 */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { resolvePlaywrightExecutable } from "./playwright-executable.mjs";

export const TRANSCRIPT_FILE = "screen-reader-transcript.txt";
export const TRANSCRIPT_LIMITS = Object.freeze({
  maxPages: 10,
  maxPhrases: 1500,
  maxPhraseChars: 300,
  pageMs: 60_000,
  totalMs: 300_000
});

// Announced on its own, one of these means the control or image has no name.
const NAMED_ROLES = new Set([
  "button", "checkbox", "combobox", "image", "img", "link", "listbox", "menuitem",
  "radio", "searchbox", "slider", "spinbutton", "switch", "tab", "textbox"
]);

/** Count announcements that consist only of a role, such as "link". */
export function countUnnamed(phrases) {
  const counts = {};
  for (const phrase of phrases) {
    if (NAMED_ROLES.has(phrase)) counts[phrase] = (counts[phrase] ?? 0) + 1;
  }
  return counts;
}

/** Runs in the page: read from the start until the end, a limit or the deadline. */
async function readPage({ source, maxPhrases, maxPhraseChars, budgetMs }) {
  const deadline = Date.now() + budgetMs;
  const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
  const { virtual } = await import(url);
  URL.revokeObjectURL(url);
  await virtual.start({ container: document.body });
  const phrases = [];
  let complete = false;
  try {
    while (phrases.length < maxPhrases && Date.now() < deadline) {
      const phrase = (await virtual.lastSpokenPhrase()).replace(/\s+/g, " ").trim();
      if (phrase) phrases.push(phrase.length > maxPhraseChars ? `${phrase.slice(0, maxPhraseChars)}…` : phrase);
      if (phrase === "end of document") {
        complete = true;
        break;
      }
      await virtual.next();
    }
  } finally {
    await virtual.stop();
  }
  return { title: document.title, phrases, complete };
}

function withDeadline(promise, ms) {
  let timer;
  const expired = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`no transcript within ${Math.round(ms / 1000)} seconds`)), ms);
  });
  return Promise.race([promise, expired]).finally(() => clearTimeout(timer));
}

/**
 * Record transcripts. Page failures are returned as failures, never as silence.
 *
 * @param {{ pages: Array<{ url: string, finalUrl?: string, pageLoadDelayMs?: number }>, scanContext?: object, limits?: object, env?: object }} options
 */
export async function captureTranscripts({ pages, scanContext = {}, limits = {}, env = process.env }) {
  const caps = { ...TRANSCRIPT_LIMITS, ...limits };
  const targets = [...new Map(pages.map((page) => [page.finalUrl || page.url, page])).entries()];
  const selected = targets.slice(0, caps.maxPages);
  // Always Chromium: every scan workflow installs it, and one browser keeps
  // transcripts comparable when the scan itself picked a browser at random.
  const browserName = "chromium";
  const source = readFileSync(
    createRequire(import.meta.url).resolve("@guidepup/virtual-screen-reader/browser.js"),
    "utf8"
  );
  const { chromium } = await import("playwright");
  const browser = await chromium.launch({
    headless: true,
    timeout: caps.pageMs,
    executablePath: resolvePlaywrightExecutable(browserName, env)
  });
  const started = Date.now();
  const captured = [];
  try {
    for (const [url, target] of selected) {
      const remaining = Math.min(caps.pageMs, caps.totalMs - (Date.now() - started));
      if (remaining <= 0) {
        captured.push({ url, error: "time limit reached before this page" });
        continue;
      }
      let context;
      try {
        const read = async () => {
          context = await browser.newContext({
            bypassCSP: true, // The simulator is injected; many sites block added scripts.
            viewport: scanContext.viewport ?? { width: 1280, height: 800 },
            colorScheme: scanContext.colorScheme === "dark" ? "dark" : "light"
          });
          const page = await context.newPage();
          await page.goto(url, { waitUntil: "load", timeout: remaining });
          await page.waitForTimeout(target.pageLoadDelayMs ?? 2000);
          return page.evaluate(readPage, {
            source,
            maxPhrases: caps.maxPhrases,
            maxPhraseChars: caps.maxPhraseChars,
            budgetMs: Math.round(remaining / 2)
          });
        };
        const result = await withDeadline(read(), remaining);
        captured.push({ url, ...result, unnamed: countUnnamed(result.phrases) });
      } catch (error) {
        captured.push({ url, error: String(error?.message ?? error).split("\n")[0].slice(0, 300) });
      } finally {
        // A hung page can also hang its own close; the browser close below ends it.
        if (context) await withDeadline(context.close(), 5000).catch(() => {});
      }
    }
  } finally {
    await withDeadline(browser.close(), 10_000).catch(() => {});
  }
  return { browser: browserName, pages: captured, notAttempted: targets.length - selected.length };
}

export function formatTranscript({ browser, pages, notAttempted }) {
  const lines = [
    "Simulated screen reader transcript",
    "",
    `Method: Guidepup Virtual Screen Reader in ${browser}, reading each page from top to bottom.`,
    "This is a simulation, not NVDA, JAWS or VoiceOver. It is not a list of accessibility",
    "findings or a WCAG result, and does not replace testing with screen reader users.",
    "It can read content inside closed <details> elements that people would not hear.",
    "",
    "While reading, check: do names make sense out of context? Is the order logical?",
    "Is anything repeated, missing or announced only as \"link\", \"button\" or \"image\"?"
  ];
  if (notAttempted > 0) lines.push("", `${notAttempted} more scanned page(s) were not read because of the page limit.`);
  for (const page of pages) {
    lines.push("", "=".repeat(72), page.url);
    if (page.error) {
      lines.push(`NOT READ: ${page.error}`);
      continue;
    }
    lines.push(`Title: ${page.title || "(none)"}`);
    const unnamed = Object.entries(page.unnamed).map(([role, count]) => `${count} ${role}`);
    lines.push(`Announced by role only: ${unnamed.length ? unnamed.join(", ") : "none found"}`);
    if (!page.complete) lines.push("INCOMPLETE: reading stopped at a limit before the end of the page.");
    lines.push("", ...page.phrases);
  }
  return `${lines.join("\n")}\n`;
}

/** Capture, redact and write the transcript. Returns the summary for report.json. */
export async function writeScreenReaderTranscript({ outputDir, redact, ...options }) {
  const result = await captureTranscripts(options);
  redact?.(result);
  const read = result.pages.filter((page) => !page.error);
  const summary = {
    requested: true,
    generated: read.length > 0,
    status: read.length === 0
      ? "failed"
      : read.length === result.pages.length && read.every((page) => page.complete) && result.notAttempted === 0
        ? "complete"
        : "partial",
    method: "Guidepup Virtual Screen Reader (simulation)",
    browser: result.browser,
    artifact: read.length > 0 ? TRANSCRIPT_FILE : null,
    pagesRead: read.length,
    pagesFailed: result.pages.length - read.length,
    pagesNotAttempted: result.notAttempted
  };
  if (read.length === 0) {
    summary.error = result.pages[0]?.error ?? "no scanned pages to read";
  } else {
    writeFileSync(join(outputDir, TRANSCRIPT_FILE), formatTranscript(result), "utf8");
  }
  return summary;
}
