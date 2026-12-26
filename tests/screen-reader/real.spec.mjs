/**
 * The same key tasks heard through a real screen reader: VoiceOver on macOS or
 * NVDA on Windows. This is automation, not a session with a screen reader user.
 *
 * Wording differs between screen readers and versions, so expectations match
 * the information a person needs, not exact phrases. NVDA says "UR Ls" for "URLs".
 *
 * Run with: npm run test:screen-reader:real (after `npx guidepup setup` and `npx guidepup install`)
 */
import assert from "node:assert/strict";
import { screenReaderTest as test } from "@guidepup/playwright";
import { knownBarrier } from "./known-barriers.mjs";
import { REPORT_URL, SUBMIT_URL, renderReport, saveTranscript, serveWorkingTree } from "./pages.mjs";

const NAME = process.platform === "darwin" ? "voiceover" : "nvda";
const METHOD = NAME === "voiceover" ? "Guidepup driving VoiceOver with Playwright WebKit" : "Guidepup driving NVDA with Playwright Chromium";

// Polite announcements wait for current speech to finish, which can take seconds.
const SPEECH_MS = 8000;

test.use({ screenReaderStartOptions: { capture: true } });
test.beforeAll(() => renderReport());
test.beforeEach(({ page }) => serveWorkingTree(page));

/** Perform an action and return everything spoken because of it. */
async function listen(page, screenReader, label, action) {
  await screenReader.clearSpokenPhraseLog();
  const { spokenPhrase } = await screenReader.capture(async () => {
    await action();
    await page.waitForTimeout(SPEECH_MS);
  });
  const phrases = [spokenPhrase, ...await screenReader.spokenPhraseLog()].filter(Boolean);
  saveTranscript(`${NAME}-${label}`, METHOD, phrases);
  return phrases.join(" | ");
}

test("submit a scan: the URL field is announced by name", async ({ page, screenReader }) => {
  await page.goto(SUBMIT_URL);
  await screenReader.navigateToWebContent();
  const spoken = await listen(page, screenReader, "submit-field", () => page.locator("#urls").focus());
  assert.match(spoken, /UR ?Ls to Scan/i);
});

test("submit a scan: a submission error is announced", async ({ page, screenReader }, testInfo) => {
  await page.goto(SUBMIT_URL);
  await screenReader.navigateToWebContent();
  await page.fill("#scan-title", "Pilot");
  await page.fill("#urls", ",");
  const button = page.locator("#submit-button");
  const spoken = await listen(page, screenReader, "submit-error", async () => {
    await button.focus();
    await page.waitForTimeout(1500);
    await button.press("Enter");
  });
  assert.match(await page.locator("#error-message").innerText(), /No valid URLs/);
  // Hearing the button proves speech was captured, so silence about the error means something.
  if (!/Create Scan Request/i.test(spoken)) throw new Error(`Speech was not captured: ${spoken}`);
  await knownBarrier("submit-error-silent", (message) => {
    testInfo.annotations.push({ type: "known barrier", description: message });
    console.log(message);
  }, () => assert.match(spoken, /No valid|at least one public/i));
});

test("filter a report: the result count is announced", async ({ page, screenReader }) => {
  await page.goto(REPORT_URL);
  await screenReader.navigateToWebContent();
  await page.locator("#remediation-backlog > summary").press("Enter");
  await page.locator("#filter-priority").focus();
  await page.waitForTimeout(SPEECH_MS);
  const spoken = await listen(page, screenReader, "report-filter", () => page.selectOption("#filter-priority", "P0"));
  assert.match(spoken, /Showing \d+ of \d+ remediation groups/i);
});

test("open a finding: its evidence link is announced", async ({ page, screenReader }) => {
  await page.goto(REPORT_URL);
  await screenReader.navigateToWebContent();
  const link = page.locator("article.priority-fix").first().getByRole("link", { name: "Open evidence and affected pages" });
  const spoken = await listen(page, screenReader, "finding-link", () => link.focus());
  assert.match(spoken, /Open evidence and affected pages/i);
});
