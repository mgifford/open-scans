/**
 * Key tasks heard through Guidepup's Virtual Screen Reader in Chromium.
 *
 * The Virtual Screen Reader is a simulation. It does not show how NVDA, JAWS or
 * VoiceOver behave, and it reads content inside closed <details>, so visibility
 * is checked with the browser instead. See docs/SCREEN-READER-PILOT.md.
 *
 * Run with: npm run test:screen-reader
 */
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { resolvePlaywrightExecutable } from "../../scanner/playwright-executable.mjs";
import {
  REPORT_URL, SUBMIT_URL, renderReport, saveTranscript, serveWorkingTree, startVirtualScreenReader
} from "./pages.mjs";

const METHOD = "Guidepup Virtual Screen Reader (simulation) in Chromium";
let browser;

before(async () => {
  renderReport();
  browser = await chromium.launch({ executablePath: resolvePlaywrightExecutable("chromium") });
});
after(() => browser?.close());

async function open(t, url) {
  const context = await browser.newContext();
  t.after(() => context.close());
  await serveWorkingTree(context);
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load" });
  return page;
}

const heard = (phrases, pattern) => assert.ok(
  phrases.some((phrase) => pattern.test(phrase)),
  `Expected ${pattern} in: ${JSON.stringify(phrases)}`
);

// Live regions are announced asynchronously; give them time before calling them silent.
const settle = (page) => page.waitForTimeout(400);

test("submit a scan: headings and fields are announced by name", async (t) => {
  const page = await open(t, SUBMIT_URL);
  const reader = await startVirtualScreenReader(page);

  heard(await reader.walk("moveToNextHeading", 4), /^heading, Submit a New Scan, level 2$/);

  await reader.clear();
  for (const id of ["scan-title", "urls", "scan-viewport", "scan-color-scheme", "scan-browser", "submit-button"]) {
    await page.locator(`#${id}`).focus();
  }
  const phrases = await reader.log();
  saveTranscript("submit-fields", METHOD, phrases);
  heard(phrases, /^textbox, Scan Title,.*required/s);
  heard(phrases, /^textbox, URLs to Scan,.*one per line.*Maximum 500 URLs.*required/s);
  heard(phrases, /^combobox, Viewport,/);
  heard(phrases, /^combobox, Color scheme,/);
  heard(phrases, /^combobox, Browser,/);
  heard(phrases, /^button, Create Scan Request/);
});

test("submit a scan: the URL check result is announced", async (t) => {
  const page = await open(t, SUBMIT_URL);
  const reader = await startVirtualScreenReader(page);
  await page.locator("#urls").focus();
  await reader.clear();
  await page.locator("#urls").pressSequentially("http://localhost/private", { delay: 20 });
  await page.waitForTimeout(1500); // The count is announced after a pause in typing.

  assert.match(await page.locator("#url-count").innerText(), /1 rejected/, "the result is on screen");
  assert.equal(await page.locator("#submit-button").isDisabled(), true);
  const phrases = await reader.log();
  saveTranscript("submit-url-check", METHOD, phrases);
  assert.equal(phrases.filter((phrase) => /rejected/.test(phrase)).length, 1, "announced once, not on every key");
  heard(phrases, /^polite: .*1 rejected.*Enter at least one valid URL/);
});

test("submit a scan: a submission error is announced", async (t) => {
  const page = await open(t, SUBMIT_URL);
  const reader = await startVirtualScreenReader(page);
  await page.fill("#scan-title", "Pilot");
  await page.fill("#urls", ","); // Not empty, so the browser allows it, but it holds no URL.
  await reader.clear();
  await page.locator("#submit-button").press("Enter");
  await settle(page);

  assert.match(await page.locator("#error-message").innerText(), /No valid URLs/, "the error is on screen");
  const phrases = await reader.log();
  saveTranscript("submit-error", METHOD, phrases);
  heard(phrases, /^assertive: No valid URLs/);
});

test("submit a scan: success is announced before GitHub opens", async (t) => {
  const page = await open(t, SUBMIT_URL);
  const reader = await startVirtualScreenReader(page);
  await page.fill("#scan-title", "Pilot");
  await page.fill("#urls", "https://example.com/");
  await reader.clear();
  await page.locator("#submit-button").press("Enter");
  await settle(page);

  assert.equal(await page.locator("#success-message").isVisible(), true, "the message is on screen");
  const phrases = await reader.log();
  saveTranscript("submit-success", METHOD, phrases);
  heard(phrases, /^polite: .*Redirecting to GitHub/s);
});

test("filter a report: controls are named and the result count is announced", async (t) => {
  const page = await open(t, REPORT_URL);
  await page.locator("#remediation-backlog > summary").press("Enter");
  const reader = await startVirtualScreenReader(page);
  await reader.clear();
  await page.locator("#filter-priority").focus();
  await page.selectOption("#filter-priority", "P0");
  await settle(page);

  const visible = await page.locator("article.backlog-group:visible").count();
  const phrases = await reader.log();
  saveTranscript("report-filter", METHOD, phrases);
  heard(phrases, /^combobox, Priority,/);
  assert.ok(visible > 0);
  heard(phrases, new RegExp(`Showing ${visible} of \\d+ remediation groups`));
});

test("open a finding: it is reachable by heading and its evidence opens", async (t) => {
  const page = await open(t, REPORT_URL);
  const finding = page.locator("article.priority-fix").first();
  const title = (await finding.locator("h3").innerText()).trim();
  const reader = await startVirtualScreenReader(page);

  const headings = await reader.walk("moveToNextHeading", 8);
  saveTranscript("report-headings", METHOD, headings);
  assert.ok(headings.includes("heading, Start here: priority fixes, level 2"), JSON.stringify(headings));
  assert.ok(headings.includes(`heading, ${title}, level 3`), JSON.stringify(headings));

  const link = finding.getByRole("link", { name: "Open evidence and affected pages" });
  const target = (await link.getAttribute("href")).slice(1);
  await reader.clear();
  await link.focus();
  heard(await reader.log(), /^link, Open evidence and affected pages/);
  await link.press("Enter");
  await settle(page);
  assert.equal(new URL(page.url()).hash, `#${target}`);
  assert.equal(await page.locator(`[id="${target}"]`).isVisible(), true, "the evidence is not left inside a closed section");

  // The next Tab must continue from the evidence, not from the top of the page.
  await page.keyboard.press("Tab");
  const inside = await page.evaluate((id) => {
    const el = document.getElementById(id);
    const container = el.closest("details, article, section") ?? el;
    return el.contains(document.activeElement) || container.contains(document.activeElement);
  }, target);
  assert.equal(inside, true, "keyboard position moved to the evidence");
});
