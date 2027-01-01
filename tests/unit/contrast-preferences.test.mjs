/**
 * Text contrast on the project's own pages, in light and dark, each with the
 * default, more and less contrast.
 *
 * The shared site check covers most of these modes, but passes problems that the live
 * site already has. This test fails on them, and also runs locally. Dark mode
 * with more contrast once had unreadable text.
 *
 * WCAG 2.2 AA (4.5:1, or 3:1 for large text) must pass in every mode. AAA (7:1,
 * or 4.5:1 for large text) must pass with `prefers-contrast: more` only.
 */
import test from "node:test";
import { strict as assert } from "node:assert";
import { fileURLToPath } from "node:url";

import { resolvePlaywrightExecutable } from "../../scanner/playwright-executable.mjs";

const PAGES = ["index.html", "reports.html", "trends.html", "methodology.html", "act-lab/index.html"];
const MODES = ["light", "dark"].flatMap((colorScheme) =>
  ["no-preference", "more", "less"].map((contrast) => ({ colorScheme, contrast }))
);

const describe = (rule) =>
  (rule?.nodes ?? []).map((node) => {
    const { fgColor, bgColor, contrastRatio } = node.any[0]?.data ?? {};
    return `${node.target.join(" ")}: ${fgColor} on ${bgColor} is ${contrastRatio}:1`;
  });

test("own pages keep readable text in every contrast preference", async (t) => {
  let browser;
  let AxeBuilder;
  try {
    const { chromium } = await import("playwright");
    AxeBuilder = (await import("@axe-core/playwright")).default;
    browser = await chromium.launch({ executablePath: resolvePlaywrightExecutable("chromium") });
  } catch (error) {
    t.skip(`Skipping contrast test: ${error.message}`);
    return;
  }

  try {
    for (const { colorScheme, contrast } of MODES) {
      await t.test(`${colorScheme}, contrast ${contrast}`, async (mode) => {
        const context = await browser.newContext();
        try {
          for (const path of PAGES) {
            const page = await context.newPage();
            // Playwright does not accept contrast: "less", so set the media features directly.
            const cdp = await context.newCDPSession(page);
            await cdp.send("Emulation.setEmulatedMedia", {
              features: [
                { name: "prefers-color-scheme", value: colorScheme },
                { name: "prefers-contrast", value: contrast },
                { name: "prefers-reduced-motion", value: "reduce" }
              ]
            });
            await page.goto(new URL(`../../${path}`, import.meta.url).href);
            const applied = await page.evaluate((value) => matchMedia(`(prefers-contrast: ${value})`).matches, contrast);
            assert.ok(applied, `contrast ${contrast} was not applied`);
            const { violations, passes } = await new AxeBuilder({ page })
              .withRules(["color-contrast", "color-contrast-enhanced"])
              .analyze();
            const measured = [...passes, ...violations]
              .filter(({ id }) => id === "color-contrast")
              .flatMap(({ nodes }) => nodes.map((node) => node.any[0]?.data?.contrastRatio))
              .filter((ratio) => ratio > 0);
            mode.diagnostic(`${path}: lowest measured contrast ${Math.min(...measured)}:1 in ${measured.length} elements`);
            const failures = describe(violations.find(({ id }) => id === "color-contrast"));
            const belowAaa = describe(violations.find(({ id }) => id === "color-contrast-enhanced"));
            assert.deepEqual(failures.slice(0, 5), [], `${path}: ${failures.length} below AA`);
            if (contrast === "more") {
              assert.deepEqual(belowAaa.slice(0, 5), [], `${path}: ${belowAaa.length} below AAA`);
            }
            await page.close();
          }
        } finally {
          await context.close();
        }
      });
    }
  } finally {
    await browser.close();
  }
});
