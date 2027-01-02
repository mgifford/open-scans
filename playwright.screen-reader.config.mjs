/**
 * Real screen reader runs: VoiceOver on macOS, NVDA on Windows, Orca on Linux.
 * WebKit is the default browser for VoiceOver and Chromium for the others. Set
 * SCREEN_READER_BROWSER to chromium, firefox, webkit or msedge to use another.
 */
import { devices } from "@playwright/test";
import { withGuidepup } from "@guidepup/playwright";

// Screen readers behave differently in each browser, so the browser can be chosen.
const BROWSERS = {
  chromium: devices["Desktop Chrome"],
  firefox: devices["Desktop Firefox"],
  webkit: devices["Desktop Safari"],
  msedge: { ...devices["Desktop Edge"], channel: "msedge" }
};
const reader = { darwin: "voiceover", linux: "orca" }[process.platform] ?? "nvda";
const browser = process.env.SCREEN_READER_BROWSER || (reader === "voiceover" ? "webkit" : "chromium");
if (!BROWSERS[browser]) throw new Error(`SCREEN_READER_BROWSER must be one of: ${Object.keys(BROWSERS).join(", ")}`);

const project = {
  name: `${reader}-${browser}`,
  use: {
    ...BROWSERS[browser],
    // Chromium on Linux does not always notice Orca, so turn its accessibility tree on.
    ...(reader === "orca" && browser === "chromium" && { launchOptions: { args: ["--force-renderer-accessibility"] } }),
    // Firefox on Linux needs the same push.
    ...(reader === "orca" && browser === "firefox" && { launchOptions: { env: { ...process.env, GNOME_ACCESSIBILITY: "1" } } })
  }
};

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
