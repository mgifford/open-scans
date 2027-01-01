/**
 * Text contrast on the project's own pages and on a generated report, in light
 * and dark, each with the default, more and less contrast.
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
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { resolvePlaywrightExecutable } from "../../scanner/playwright-executable.mjs";

const PAGES = ["index.html", "reports.html", "trends.html", "methodology.html", "act-lab/index.html"];
const ROOT = fileURLToPath(new URL("../../", import.meta.url));
// A saved scan, rendered with the current report generator.
const REPORT_DIR = "reports/issues/issue-401/2026-12-13T10-33-29-109Z";
const MODES = ["light", "dark"].flatMap((colorScheme) =>
  ["no-preference", "more", "less"].map((contrast) => ({ colorScheme, contrast }))
);

function renderReport(directory) {
  const file = join(directory, "report.html");
  const args = ["scripts/render-report-fixture.mjs", `--report-dir=${REPORT_DIR}`, `--out=${file}`];
  const result = spawnSync(process.execPath, args, { cwd: ROOT, encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  return pathToFileURL(file).href;
}

/** Open every section, and keep two of each kind of repeated item, so that a long report is quick to check. */
function prepareReport() {
  for (const details of document.querySelectorAll("details")) details.open = true;
  const seen = new Map();
  for (const item of document.querySelectorAll("li, tr, details, article")) {
    const classes = new Set([...item.querySelectorAll("[class]")].map((element) => element.getAttribute("class")));
    const kind = [item.tagName, item.parentElement.className, ...[...classes].sort()].join("|");
    seen.set(kind, (seen.get(kind) ?? 0) + 1);
    if (seen.get(kind) > 2) item.remove();
  }
}

const describe = (rule) =>
  (rule?.nodes ?? []).map((node) => {
    const { fgColor, bgColor, contrastRatio } = node.any[0]?.data ?? {};
    return `${node.target.join(" ")}: ${fgColor} on ${bgColor} is ${contrastRatio}:1`;
  });

test("own pages and reports keep readable text in every contrast preference", { concurrency: 3 }, async (t) => {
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

  const directory = mkdtempSync(join(tmpdir(), "open-scans-contrast-"));
  try {
    const targets = PAGES.map((path) => [path, new URL(`../../${path}`, import.meta.url).href]);
    targets.push(["generated report", renderReport(directory)]);
    await Promise.all(MODES.map(({ colorScheme, contrast }) =>
      t.test(`${colorScheme}, contrast ${contrast}`, async (mode) => {
        const context = await browser.newContext();
        try {
          for (const [path, url] of targets) {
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
            await page.goto(url);
            if (path === "generated report") await page.evaluate(prepareReport);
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
      })
    ));
  } finally {
    rmSync(directory, { recursive: true, force: true });
    await browser.close();
  }
});
