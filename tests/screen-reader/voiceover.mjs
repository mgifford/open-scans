/**
 * A Playwright `test` whose `screenReader` is one VoiceOver for the whole run.
 *
 * Guidepup's own fixture restarts VoiceOver for every test. On GitHub's macOS
 * runners a restart often times out ("VoiceOver cannot be started"), so fewer
 * starts mean fewer tool failures. Playwright replaces its worker after a
 * failed test, so a retry still gets a freshly started VoiceOver.
 */
import { test as base } from "@playwright/test";
import { voiceOver } from "@guidepup/guidepup";
// Not part of the package's public API, so check it when updating Guidepup.
import { applicationIdMap } from "@guidepup/playwright/lib/applicationIdMap.js";
import { navigateVoiceOverToWebContent } from "@guidepup/playwright/lib/navigateVoiceOverToWebContent.js";

export const voiceOverOnceTest = base.extend({
  runningVoiceOver: [async ({}, use) => {
    await voiceOver.start({ capture: true });
    try {
      await use(voiceOver);
    } finally {
      await voiceOver.stop().catch((error) => console.warn(`VoiceOver did not stop: ${error.message}`));
    }
  }, { scope: "worker", timeout: 2 * 60 * 1000 }],

  screenReader: async ({ browserName, page, runningVoiceOver }, use) => {
    runningVoiceOver.navigateToWebContent = ({ capture } = {}) => navigateVoiceOverToWebContent({
      voiceOver: runningVoiceOver,
      page,
      applicationId: applicationIdMap[browserName],
      capture
    });
    await use(runningVoiceOver);
  }
});
