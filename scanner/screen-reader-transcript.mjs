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

// Controls and images that need a name to make sense when announced.
const NAMED_ROLES = [
  "button", "checkbox", "combobox", "image", "img", "link", "listbox", "menuitem",
  "radio", "searchbox", "slider", "spinbutton", "switch", "tab", "textbox"
];

// The simulator passes over these without a word, so the transcript says so.
const UNREAD_INPUTS = ["color", "date", "datetime-local", "file", "month", "password", "time", "week"];

/** Leading URL parts, from the whole site down to the page itself. */
function urlSections(url) {
  const { origin, pathname } = new URL(url);
  const parts = pathname.split("/").filter(Boolean);
  return [origin, ...parts.map((_, index) => `${origin}/${parts.slice(0, index + 1).join("/")}`)];
}

/**
 * Choose pages from as many parts of the site as possible.
 *
 * Starts with the first page scanned, then keeps taking the page whose sections
 * have been used least, so ten near-identical news pages do not fill the list.
 * Ties go to the page scanned first.
 */
export function selectPages(urls, maxPages) {
  const used = new Map();
  const waiting = urls.map((url) => ({ url, sections: urlSections(url) }));
  const chosen = [];
  while (chosen.length < maxPages && waiting.length > 0) {
    let best = 0;
    for (let index = 1; index < waiting.length; index += 1) {
      const a = waiting[index].sections;
      const b = waiting[best].sections;
      for (let depth = 0; depth < Math.max(a.length, b.length); depth += 1) {
        const difference = (used.get(a[depth]) ?? 0) - (used.get(b[depth]) ?? 0);
        if (difference < 0) best = index;
        if (difference !== 0) break;
      }
    }
    const [{ url, sections }] = waiting.splice(best, 1);
    for (const section of sections) used.set(section, (used.get(section) ?? 0) + 1);
    chosen.push(url);
  }
  return chosen;
}

/** Runs in the page: read from the start until the end, a limit or the deadline. */
async function readPage({ source, namedRoles, unreadInputs, maxPhrases, maxPhraseChars, budgetMs }) {
  const deadline = Date.now() + budgetMs;
  const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
  const { virtual } = await import(url);
  URL.revokeObjectURL(url);
  await virtual.start({ container: document.body });
  const phrases = [];
  const unnamed = {};
  const placeholderOnly = {};
  // The simulator reads a field's value where a missing name would be, so a
  // field whose only text is its value has no name. Elsewhere, such as a checkbox
  // labelled "Parks" with the value "Parks", a match means nothing.
  const valueRoles = ["combobox", "listbox", "searchbox", "spinbutton", "textbox"];
  const hasName = async (role) => {
    const text = await virtual.itemText();
    return text !== "" && !(valueRoles.includes(role) && text === virtual.activeNode?.value);
  };
  const shown = (element) => {
    for (let node = element; node; node = node.parentElement) {
      if (getComputedStyle(node).display === "none" || node.getAttribute("aria-hidden") === "true" || node.inert) return false;
    }
    return getComputedStyle(element).visibility === "visible";
  };
  const skipped = {};
  const waiting = [...document.querySelectorAll("input:not([role])")]
    .filter((input) => unreadInputs.includes(input.type) && shown(input));
  // Add a note for each skipped field that comes before the item being read.
  const noteSkippedFields = (phrase) => {
    const node = virtual.activeNode;
    const passed = (input) => phrase === "end of document" || (node?.contains(input)
      ? phrase.startsWith("end")
      : Boolean(node && input.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING));
    while (waiting.length > 0 && passed(waiting[0])) {
      const { type } = waiting.shift();
      skipped[type] = (skipped[type] ?? 0) + 1;
      phrases.push(`[${type} field: not read by the simulator]`);
    }
  };
  let complete = false;
  try {
    while (phrases.length < maxPhrases && Date.now() < deadline) {
      const phrase = (await virtual.lastSpokenPhrase()).replace(/\s+/g, " ").trim();
      noteSkippedFields(phrase);
      const role = phrase.split(", ", 1)[0];
      let note = "";
      if (namedRoles.includes(role) && !(await hasName(role))) {
        const placeholder = virtual.activeNode?.getAttribute?.("placeholder")?.trim();
        const counts = placeholder ? placeholderOnly : unnamed;
        counts[role] = (counts[role] ?? 0) + 1;
        note = placeholder ? " [placeholder only]" : " [no name]";
      }
      if (phrase) phrases.push((phrase.length > maxPhraseChars ? `${phrase.slice(0, maxPhraseChars)}…` : phrase) + note);
      if (phrase === "end of document") {
        complete = true;
        break;
      }
      await virtual.next();
    }
  } finally {
    await virtual.stop();
  }
  return { title: document.title, phrases, complete, unnamed, placeholderOnly, skipped };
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
  const targets = new Map(pages.map((page) => [page.finalUrl || page.url, page]));
  const selected = selectPages([...targets.keys()], caps.maxPages);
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
    for (const url of selected) {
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
          await page.waitForTimeout(targets.get(url).pageLoadDelayMs ?? 2000);
          return page.evaluate(readPage, {
            source,
            namedRoles: NAMED_ROLES,
            unreadInputs: UNREAD_INPUTS,
            maxPhrases: caps.maxPhrases,
            maxPhraseChars: caps.maxPhraseChars,
            budgetMs: Math.round(remaining / 2)
          });
        };
        const result = await withDeadline(read(), remaining);
        captured.push({ url, ...result });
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
  return { browser: browserName, pages: captured, notAttempted: targets.size - selected.length };
}

const formatCounts = (counts = {}) =>
  Object.entries(counts).map(([role, count]) => `${count} ${role}`).join(", ") || "none found";

export function formatTranscript({ browser, pages, notAttempted }) {
  const lines = [
    "Simulated screen reader transcript",
    "",
    `Method: Guidepup Virtual Screen Reader in ${browser}, reading each page from top to bottom.`,
    "This is a simulation, not NVDA, JAWS or VoiceOver. It is not a list of accessibility",
    "findings or a WCAG result, and does not replace testing with screen reader users.",
    "It can read content inside closed <details> elements that people would not hear.",
    "",
    "Open Scans adds these notes, which are not announced. Check each one by hand:",
    "[no name]           a control or image with no name",
    "[placeholder only]  a field whose only name is its placeholder text",
    "[... field: not read by the simulator]",
    "                    a field on the page that the simulator skips; real screen readers",
    "                    may announce it",
    "",
    "While reading, check: do names make sense out of context? Is the order logical?",
    "Is anything repeated, missing or announced only as \"link\", \"button\" or \"image\"?"
  ];
  if (notAttempted > 0) lines.push("", `${notAttempted} more scanned page(s) were not read because of the page limit.`,
    "Pages were chosen from as many parts of the site as possible.");
  for (const page of pages) {
    lines.push("", "=".repeat(72), page.url);
    if (page.error) {
      lines.push(`NOT READ: ${page.error}`);
      continue;
    }
    lines.push(`Title: ${page.title || "(none)"}`);
    lines.push(`Controls and images with no name: ${formatCounts(page.unnamed)}`);
    lines.push(`Fields named only by a placeholder: ${formatCounts(page.placeholderOnly)}`);
    lines.push(`Fields the simulator cannot read: ${formatCounts(page.skipped)}`);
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
