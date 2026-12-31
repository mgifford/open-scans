/**
 * Text contrast on the project's own pages, in light and dark, with and without
 * `prefers-contrast: more`.
 *
 * The shared site check covers the same modes, but passes problems that the live
 * site already has. This test fails on them, and also runs locally. Dark mode
 * with more contrast once had unreadable text.
 *
 * WCAG 2.2 AA (4.5:1, or 3:1 for large text) must pass. Text below AAA (7:1, or
 * 4.5:1 for large text) is reported as a diagnostic and does not fail.
 */
import test from "node:test";
import { strict as assert } from "node:assert";
import { fileURLToPath } from "node:url";

import { resolvePlaywrightExecutable } from "../../scanner/playwright-executable.mjs";

const PAGES = ["index.html", "reports.html", "trends.html", "methodology.html", "act-lab/index.html"];
const MODES = ["light", "dark"].flatMap((colorScheme) =>
  ["no-preference", "more"].map((contrast) => ({ colorScheme, contrast }))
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
        const context = await browser.newContext({ colorScheme, contrast, reducedMotion: "reduce" });
        try {
          for (const path of PAGES) {
            const page = await context.newPage();
            await page.goto(new URL(`../../${path}`, import.meta.url).href);
            const { violations } = await new AxeBuilder({ page })
              .withRules(["color-contrast", "color-contrast-enhanced"])
              .analyze();
            const failures = describe(violations.find(({ id }) => id === "color-contrast"));
            const belowAaa = describe(violations.find(({ id }) => id === "color-contrast-enhanced"));
            if (belowAaa.length > 0) {
              mode.diagnostic(`${path}: ${belowAaa.length} below AAA, for example ${belowAaa[0]}`);
            }
            assert.deepEqual(failures.slice(0, 5), [], `${path}: ${failures.length} below AA`);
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
