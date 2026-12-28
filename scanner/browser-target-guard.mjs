/**
 * Playwright navigation guard. The preflight fetch already revalidates every
 * HTTP redirect; this closes the remaining browser-side gap for a document
 * navigation whose server answers differently to the browser.
 */
import { validateTarget, validateTargetWithDns } from "./validate-targets.mjs";

/**
 * Install a page-level route handler that validates document navigation
 * requests, including browser-generated redirect requests, before they are
 * sent. Subresource requests remain the documented browser-scan boundary.
 *
 * @param {import("playwright").Page} page
 * @param {{initialUrl?: string, lookup?: Function, timeoutMs?: number}} [options]
 */
export async function installTargetNavigationGuard(page, options = {}) {
  // The production caller has already accepted this initial URL through the
  // DNS-aware validator. Skip inline/file fixtures that the public scan path
  // cannot reach (and never replace the initial URL check).
  if (options.initialUrl && !validateTarget(options.initialUrl).accepted) return;
  await page.route("**/*", async (route) => {
    const request = route.request();
    if (!request.isNavigationRequest?.()) {
      await route.continue();
      return;
    }
    let check;
    try {
      check = await validateTargetWithDns(request.url(), options);
    } catch (error) {
      check = { accepted: false, reason: error instanceof Error ? error.message : String(error) };
    }
    if (!check.accepted) {
      await route.abort("blockedbyclient").catch(() => {});
      return;
    }
    await route.continue();
  });
}
