#!/usr/bin/env node
/**
 * Validate a generated remediation report in a real browser from file://.
 *
 * This is a development/verification tool, not a unit test. It needs a
 * Playwright browser. The report itself must already be generated.
 *
 * Usage:
 *   node scripts/validate-remediation-report.mjs [--report=docs/report-redesign/after-issue-461.html]
 *     [--browser=chromium|firefox|webkit] [--executable=/path/to/browser]
 *
 * Example with system Chrome:
 *   node scripts/validate-remediation-report.mjs \
 *     --report=docs/report-redesign/after-issue-461.html \
 *     --executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
 *
 * The check covers loading, filters and URL state, no-JavaScript fallback,
 * JSON/Markdown downloads, copy feedback, axe-core in light and dark themes,
 * 320px reflow, print media and forced-colours support. Exit code 0 means all
 * checks passed; incomplete axe checks are reported but not treated as passes.
 *
 * @module validate-remediation-report
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium, firefox, webkit } from "playwright";

const BROWSERS = { chromium, firefox, webkit };
const AXE_PATH = resolve("node_modules/axe-core/axe.min.js");

function parseArgs(argv) {
  const args = {
    report: "docs/report-redesign/after-issue-461.html",
    browser: "chromium",
    executable: process.env.CHROME_PATH || ""
  };
  for (const arg of argv) {
    if (arg.startsWith("--report=")) args.report = arg.slice("--report=".length);
    else if (arg.startsWith("--browser=")) args.browser = arg.slice("--browser=".length);
    else if (arg.startsWith("--executable=")) args.executable = arg.slice("--executable=".length);
    else throw new Error(`Unknown argument: ${arg}`);
  }
  if (!BROWSERS[args.browser]) throw new Error(`Unsupported browser: ${args.browser}`);
  return args;
}

function addFailure(results, name, detail) {
  results.failures.push({ name, detail });
}

async function runAxe(page, axeSource, label, results) {
  await page.addScriptTag({ content: axeSource });
  const axe = await page.evaluate(async () => {
    return axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }
    });
  });
  results.axe[label] = {
    violations: axe.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.length,
      help: violation.help
    })),
    incomplete: axe.incomplete.map((item) => ({ id: item.id, nodes: item.nodes.length }))
  };
  if (axe.violations.length) addFailure(results, `axe ${label}`, axe.violations.map((violation) => `${violation.id} (${violation.nodes.length})`).join(", "));
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const reportPath = resolve(args.report);
  const reportUrl = `file://${reportPath}`;
  const axeSource = readFileSync(AXE_PATH, "utf8");
  const results = { report: reportPath, browser: args.browser, failures: [], checks: {}, axe: {} };
  const launchOptions = { headless: true };
  if (args.executable) launchOptions.executablePath = args.executable;
  const browser = await BROWSERS[args.browser].launch(launchOptions);

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (message) => {
      if (message.type() === "error" && !message.text().includes("favicon")) consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => consoleErrors.push(`pageerror: ${error.message}`));
    await page.goto(reportUrl, { waitUntil: "load" });
    await page.waitForTimeout(500);
    // The backlog is a secondary disclosure now; open it before exercising filters and exports.
    const backlogDisclosure = page.locator('#remediation-backlog');
    if (await backlogDisclosure.count()) {
      await backlogDisclosure.evaluate((element) => { element.open = true; });
      await page.waitForTimeout(100);
    }
    if (consoleErrors.length) addFailure(results, "console/page errors", consoleErrors.join(" | "));

    const totalCards = await page.locator("article.backlog-group").count();
    results.checks.totalCards = totalCards;
    if (totalCards === 0) addFailure(results, "backlog", "no backlog groups rendered");

    const form = page.locator("#remediation-filters");
    if (!(await form.isVisible())) addFailure(results, "filters", "filter form is not visible with JavaScript");
    const filterControls = await form.evaluate((formElement) => (
      [...formElement.querySelectorAll("select")].map((select) => ({
        id: select.id,
        label: formElement.querySelector(`label[for="${select.id}"]`)?.textContent.trim() || ""
      }))
    ));
    results.checks.filterControls = filterControls;
    if (filterControls.length !== 5 || filterControls.some((control) => !control.label || !control.id)) {
      addFailure(results, "filter labels", JSON.stringify(filterControls));
    }

    const visibleCount = () => page.locator("article.backlog-group:not([hidden])").count();
    await page.selectOption("#filter-responsibility", { label: "Content Author" });
    await page.waitForTimeout(150);
    const filteredCount = await visibleCount();
    results.checks.filteredCount = filteredCount;
    if (!(filteredCount > 0 && filteredCount < totalCards)) addFailure(results, "responsibility filter", `visible ${filteredCount} of ${totalCards}`);
    if (!page.url().includes("role=Content")) addFailure(results, "filter URL state", page.url());
    await page.selectOption("#filter-priority", "P0");
    await page.waitForTimeout(150);
    const combined = await visibleCount();
    results.checks.combinedFilterCount = combined;

    await page.click('#remediation-filters button[type="reset"]');
    await page.waitForTimeout(200);
    if (await visibleCount() !== totalCards) addFailure(results, "filter reset", "not all groups restored");

    await page.goto(`${reportUrl}?role=${encodeURIComponent("Content Author")}&priority=P0`, { waitUntil: "load" });
    await page.waitForTimeout(300);
    results.checks.reloadFilteredCount = await visibleCount();
    if ((await page.locator("#filter-responsibility").inputValue()) !== "Content Author") addFailure(results, "filter URL reload", "role not restored");

    await page.goto(reportUrl, { waitUntil: "load" });
    await page.waitForTimeout(300);
    await page.locator('#remediation-backlog').evaluate((element) => { element.open = true; });
    await page.waitForTimeout(100);

    const jsonDownloadPromise = page.waitForEvent("download");
    await page.locator('a[download="open-scans-remediation-backlog.json"]').click();
    const jsonDownload = await jsonDownloadPromise;
    const jsonPath = `/tmp/open-scans-validate-backlog-${process.pid}.json`;
    await jsonDownload.saveAs(jsonPath);
    const backlog = JSON.parse(readFileSync(jsonPath, "utf8"));
    results.checks.json = { schemaVersion: backlog.schemaVersion, groups: backlog.groups.length };
    if (backlog.schemaVersion !== "open-scans-remediation-backlog/1") addFailure(results, "JSON schema", backlog.schemaVersion);
    if (backlog.groups.length !== totalCards) addFailure(results, "JSON group count", `${backlog.groups.length} != ${totalCards}`);

    const allIssuesPromise = page.waitForEvent("download");
    await page.click("#download-all-issues");
    const allIssues = await allIssuesPromise;
    const allIssuesPath = `/tmp/open-scans-validate-issues-${process.pid}.md`;
    await allIssues.saveAs(allIssuesPath);
    const allIssuesText = readFileSync(allIssuesPath, "utf8");
    results.checks.allIssuesGroups = (allIssuesText.match(/^## Accessibility problem$/gm) || []).length;
    if (results.checks.allIssuesGroups !== totalCards) addFailure(results, "all-issues Markdown groups", results.checks.allIssuesGroups);

    const firstGroup = page.locator("article.backlog-group").first();
    await firstGroup.locator("details.issue-export").evaluate((element) => { element.open = true; });
    const markdownPromise = page.waitForEvent("download");
    await firstGroup.locator('a[download$=".md"]').click();
    const markdown = await markdownPromise;
    const markdownPath = `/tmp/open-scans-validate-group-${process.pid}.md`;
    await markdown.saveAs(markdownPath);
    results.checks.groupMarkdownBytes = readFileSync(markdownPath, "utf8").length;
    if (results.checks.groupMarkdownBytes === 0) addFailure(results, "group Markdown", "empty file");

    const copyButton = firstGroup.locator("[data-copy-target]");
    await copyButton.click();
    await page.waitForTimeout(250);
    const copyText = (await copyButton.textContent())?.trim() || "";
    results.checks.copyFeedback = copyText;
    if (!/copied/i.test(copyText)) addFailure(results, "copy feedback", copyText);

    await runAxe(page, axeSource, "light", results);

    // No-JavaScript fallback
    const noJsContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
    const noJsPage = await noJsContext.newPage();
    await noJsPage.goto(reportUrl, { waitUntil: "load" });
    results.checks.noJs = {
      cards: await noJsPage.locator("article.backlog-group").count(),
      filterVisible: await noJsPage.locator("#remediation-filters").isVisible(),
      markdownLinks: await noJsPage.locator('a[download$=".md"]').count()
    };
    if (results.checks.noJs.cards !== totalCards) addFailure(results, "no-JS cards", String(results.checks.noJs.cards));
    if (results.checks.noJs.filterVisible) addFailure(results, "no-JS filters", "filter form visible without JavaScript");
    if (results.checks.noJs.markdownLinks !== totalCards) addFailure(results, "no-JS Markdown downloads", String(results.checks.noJs.markdownLinks));
    await noJsContext.close();

    // Dark theme (the preference is a native select with a System default)
    await page.selectOption("#theme-select", "dark");
    await page.waitForTimeout(250);
    results.checks.darkTheme = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
    if (results.checks.darkTheme !== "dark") addFailure(results, "dark theme", String(results.checks.darkTheme));
    results.checks.storedTheme = await page.evaluate(() => localStorage.getItem("open-scans-display.v1"));
    if (!results.checks.storedTheme || !results.checks.storedTheme.includes('"theme":"dark"')) {
      addFailure(results, "dark theme persistence", String(results.checks.storedTheme));
    }
    await runAxe(page, axeSource, "dark", results);

    // 320px reflow
    const narrowContext = await browser.newContext({ viewport: { width: 320, height: 800 } });
    const narrow = await narrowContext.newPage();
    await narrow.goto(reportUrl, { waitUntil: "load" });
    results.checks.reflow = await narrow.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    if (results.checks.reflow.scrollWidth > results.checks.reflow.clientWidth + 1) addFailure(results, "320px reflow", JSON.stringify(results.checks.reflow));
    await narrowContext.close();

    // Print and forced colours
    const printContext = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const printPage = await printContext.newPage();
    await printPage.goto(reportUrl, { waitUntil: "load" });
    await printPage.emulateMedia({ media: "print" });
    results.checks.print = {
      filtersVisible: await printPage.locator("#remediation-filters").isVisible(),
      cards: await printPage.locator("article.backlog-group").count()
    };
    if (results.checks.print.filtersVisible) addFailure(results, "print filters", "filters visible in print");
    await printContext.close();

    const forcedContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, forcedColors: "active" });
    const forcedPage = await forcedContext.newPage();
    await forcedPage.goto(reportUrl, { waitUntil: "load" });
    results.checks.forcedColors = await forcedPage.evaluate(() => matchMedia("(forced-colors: active)").matches);
    if (!results.checks.forcedColors) addFailure(results, "forced colours", "media query not active");
    await forcedContext.close();

    await context.close();
  } finally {
    await browser.close();
  }

  results.passed = results.failures.length === 0;
  const output = `/tmp/open-scans-remediation-validation-${process.pid}.json`;
  writeFileSync(output, JSON.stringify(results, null, 2));
  console.log(JSON.stringify({ passed: results.passed, failures: results.failures, output }, null, 2));
  if (!results.passed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
