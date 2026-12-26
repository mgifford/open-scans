/** Real screen reader runs: VoiceOver with WebKit on macOS, NVDA with Chromium on Windows. */
import { devices } from "@playwright/test";
import { withGuidepup } from "@guidepup/playwright";

const project = process.platform === "darwin"
  ? { name: "voiceover-webkit", use: { ...devices["Desktop Safari"] } }
  : { name: "nvda-chromium", use: { ...devices["Desktop Chrome"] } };

export default withGuidepup({
  testDir: "./tests/screen-reader",
  testMatch: "real.spec.mjs",
  outputDir: ".tmp/screen-reader/playwright",
  timeout: 3 * 60 * 1000,
  // VoiceOver sometimes fails to start on hosted runners. A retry is reported as "flaky", not hidden.
  retries: 2,
  reporter: [["list"]],
  use: { trace: "off" },
  projects: [project]
});
