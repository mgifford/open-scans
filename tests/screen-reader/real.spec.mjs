/**
 * The same key tasks heard through a real screen reader: VoiceOver on macOS,
 * NVDA on Windows or Orca on Linux. This is automation, not a session with a screen reader user.
 *
 * Wording differs between screen readers and versions, so expectations match
 * the information a person needs, not exact phrases. NVDA says "UR Ls" for "URLs".
 *
 * Run with: npm run test:screen-reader:real (after `npx guidepup setup` and `npx guidepup install`)
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { screenReaderTest } from "@guidepup/playwright";
import { REPORT_URL, SUBMIT_URL, renderReport, saveTranscript, serveWorkingTree } from "./pages.mjs";
import { voiceOverOnceTest } from "./voiceover.mjs";

const NAME = { darwin: "voiceover", linux: "orca" }[process.platform] ?? "nvda";
const READER = { voiceover: "VoiceOver", nvda: "NVDA", orca: "Orca" }[NAME];

// Polite announcements wait for current speech to finish, which can take seconds.
const SPEECH_MS = 8000;

const test = NAME === "voiceover"
  ? voiceOverOnceTest
  : screenReaderTest.extend({ screenReaderStartOptions: { capture: true } });

test.beforeAll(() => renderReport());
test.beforeEach(({ page }) => serveWorkingTree(page));

/**
 * Move the screen reader into the page. Guidepup does this with an Orca caret
 * command, and Orca ignores focus changes until the next real key press
 * ("Event ignored: Last command was caret nav"), so press one.
 */
async function enterPage(page, screenReader) {
  await screenReader.navigateToWebContent();
  if (NAME !== "orca") return;
  execFileSync("xdotool", ["key", "Tab"]);
  await page.waitForTimeout(1500);
}

/**
 * Perform an action and return what was spoken because of it. VoiceOver only
 * exposes its latest phrase, so sample often or a later usage hint replaces
 * the phrase that matters. NVDA is silenced at the start of every capture, so
 * its first one must stay open until the announcement comes: by default it ends
 * after 1 second, just when the submit form announces its URL check.
 */
async function listen(page, screenReader, label, action) {
  await screenReader.clearSpokenPhraseLog();
  const phrases = [];
  const sample = async (step, options) => {
    const { spokenPhrase } = await screenReader.capture(step, options);
    if (spokenPhrase && spokenPhrase !== phrases.at(-1)) phrases.push(spokenPhrase);
  };
  await sample(action, NAME === "nvda" ? { captureOptions: { initialTimeout: SPEECH_MS } } : undefined);
  const end = Date.now() + SPEECH_MS;
  while (Date.now() < end) await sample(() => page.waitForTimeout(250));
  const browser = page.context().browser();
  const project = test.info().project.name;
  saveTranscript(`${project}-${label}`, `Guidepup driving ${READER} with Playwright ${project.slice(NAME.length + 1)} ${browser.version()}`, phrases);
  return phrases.join(" | ");
}

test("submit a scan: the URL field is announced by name", async ({ page, screenReader }) => {
  await page.goto(SUBMIT_URL);
  await enterPage(page, screenReader);
  const spoken = await listen(page, screenReader, "submit-field", () => page.locator("#urls").focus());
  assert.match(spoken, /UR ?Ls to Scan/i);
});

test("submit a scan: a submission error is announced", async ({ page, screenReader }) => {
  await page.goto(SUBMIT_URL);
  await enterPage(page, screenReader);
  await page.fill("#scan-title", "Pilot");
  await page.fill("#urls", ",");
  const button = page.locator("#submit-button");
  await button.focus();
  await page.waitForTimeout(SPEECH_MS);
  const spoken = await listen(page, screenReader, "submit-error", () => button.press("Enter"));
  assert.match(await page.locator("#error-message").innerText(), /No valid URLs/);
  assert.match(spoken, /No valid|at least one public/i);
});

test("submit a scan: the URL check result is announced", async ({ page, screenReader }) => {
  await page.goto(SUBMIT_URL);
  await enterPage(page, screenReader);
  await page.locator("#urls").focus();
  await page.waitForTimeout(SPEECH_MS);
  const spoken = await listen(page, screenReader, "submit-url-check", () => page.fill("#urls", "http://localhost/private"));
  assert.match(spoken, /1 rejected/i);
});

test("submit a scan: success is announced before GitHub opens", async ({ page, screenReader }) => {
  await page.goto(SUBMIT_URL);
  await enterPage(page, screenReader);
  await page.fill("#scan-title", "Pilot");
  await page.fill("#urls", "https://example.com/");
  const button = page.locator("#submit-button");
  await button.focus();
  await page.waitForTimeout(SPEECH_MS);
  const spoken = await listen(page, screenReader, "submit-success", () => button.press("Enter"));
  assert.match(spoken, /Redirecting to Git ?Hub/i);
});

test("filter a report: the result count is announced", async ({ page, screenReader }) => {
  await page.goto(REPORT_URL);
  await enterPage(page, screenReader);
  await page.locator("#remediation-backlog > summary").press("Enter");
  await page.locator("#filter-priority").focus();
  await page.waitForTimeout(SPEECH_MS);
  const spoken = await listen(page, screenReader, "report-filter", () => page.selectOption("#filter-priority", "P0"));
  assert.match(spoken, /Showing \d+ of \d+ remediation groups/i);
});

test("open a finding: its evidence link is announced", async ({ page, screenReader }) => {
  await page.goto(REPORT_URL);
  await enterPage(page, screenReader);
  const link = page.locator("article.priority-fix").first().getByRole("link", { name: "Open evidence and affected pages" });
  const spoken = await listen(page, screenReader, "finding-link", () => link.focus());
  assert.match(spoken, /Open evidence and affected pages/i);
});
