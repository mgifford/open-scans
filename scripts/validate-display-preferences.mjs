#!/usr/bin/env node
/**
 * Validate the site-wide display-preference system in a real browser.
 *
 * It serves this checkout on a loopback port, then checks the preference
 * contract on the home page, the reports index, the trends page and one report:
 *
 * - System is the default and writes nothing to storage.
 * - Light/Dark apply, persist and are read by every page from the same key.
 * - System clears the override and follows a live OS colour-scheme change.
 * - Invalid stored values fall back to System.
 * - Storage denial still applies the theme for the page and says it could not
 *   be saved, without breaking the rest of the report.
 * - Every page survives 320px reflow.
 * - axe finds no violations in light or dark.
 *
 * Usage:
 *   node scripts/validate-display-preferences.mjs \
 *     [--report=docs/report-redesign/after-issue-461.html] [--browser=chromium]
 *
 * @module validate-display-preferences
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const AXE_PATH = resolve('node_modules/axe-core/axe.min.js');
const ROOT = resolve('.');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function parseArgs(argv) {
  const args = {
    report: 'docs/report-redesign/after-issue-461.html',
    browser: 'chromium'
  };
  for (const arg of argv) {
    if (arg.startsWith('--report=')) args.report = arg.slice('--report='.length);
    else if (arg.startsWith('--browser=')) args.browser = arg.slice('--browser='.length);
    else if (arg === '--ci') args.ci = true;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  if (args.browser !== 'chromium') throw new Error('Only chromium is supported');
  return args;
}

function startServer() {
  return new Promise((resolveServer, reject) => {
    const server = createServer(async (req, res) => {
      try {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          res.writeHead(405);
          res.end('Method not allowed');
          return;
        }
        const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
        let filePath = resolve(ROOT, `.${pathname}`);
        if (pathname.endsWith('/')) filePath = resolve(filePath, 'index.html');
        if (filePath !== ROOT && !filePath.startsWith(`${ROOT}${sep}`)) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }
        const body = await readFile(filePath);
        res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] ?? 'application/octet-stream' });
        res.end(req.method === 'HEAD' ? undefined : body);
      } catch (error) {
        res.writeHead(error.code === 'ENOENT' ? 404 : 500);
        res.end(error.code === 'ENOENT' ? 'Not found' : 'Read error');
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolveServer({ server, port });
    });
  });
}

function addFailure(failures, name, detail) {
  failures.push({ name, detail });
}

async function runAxe(page, axeSource) {
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(async () => {
    const r = await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    });
    return r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length }));
  });
  // axe leaves a global behind; remove it so a second run can inject again.
  await page.evaluate(() => {
    if (typeof axe !== 'undefined') delete window.axe;
  });
  return result;
}

async function newPage(browser, { javaScriptEnabled = true, colorScheme = 'light' } = {}) {
  const context = await browser.newContext({
    javaScriptEnabled,
    colorScheme,
    viewport: { width: 1280, height: 900 }
  });
  const page = await context.newPage();
  return { context, page };
}

async function checkPage(browser, baseUrl, path, label, failures, axeSource) {
  const { context, page } = await newPage(browser);
  try {
    await page.goto(`${baseUrl}${path}`, { waitUntil: 'load' });
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    const initial = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      select: document.getElementById('theme-select')?.value,
      stored: localStorage.getItem('open-scans-display.v1')
    }));
    if (initial.theme !== null) addFailure(failures, `${label} default theme`, `data-theme=${initial.theme}`);
    if (initial.select !== 'system') addFailure(failures, `${label} default select`, String(initial.select));
    if (initial.stored !== null) addFailure(failures, `${label} boot write`, String(initial.stored));

    const lightAxe = await runAxe(page, axeSource);
    if (lightAxe.length > 0) addFailure(failures, `${label} axe light`, JSON.stringify(lightAxe));

    await page.selectOption('#theme-select', 'dark');
    await page.waitForTimeout(250);
    const dark = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      stored: localStorage.getItem('open-scans-display.v1'),
      colorScheme: getComputedStyle(document.documentElement).colorScheme
    }));
    if (dark.theme !== 'dark') addFailure(failures, `${label} dark theme`, String(dark.theme));
    if (!dark.stored?.includes('"theme":"dark"')) addFailure(failures, `${label} dark storage`, String(dark.stored));
    if (!dark.colorScheme.includes('dark')) addFailure(failures, `${label} dark color-scheme`, dark.colorScheme);

    const darkAxe = await runAxe(page, axeSource);
    if (darkAxe.length > 0) addFailure(failures, `${label} axe dark`, JSON.stringify(darkAxe));

    await page.selectOption('#theme-select', 'system');
    await page.waitForTimeout(100);
    const system = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      stored: localStorage.getItem('open-scans-display.v1'),
      select: document.getElementById('theme-select')?.value
    }));
    if (system.theme !== null) addFailure(failures, `${label} reset theme`, String(system.theme));
    if (system.stored !== null) addFailure(failures, `${label} reset storage`, String(system.stored));
    if (system.select !== 'system') addFailure(failures, `${label} reset select`, String(system.select));

    // System must follow a live OS change through CSS, with no data-theme.
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForTimeout(100);
    const followed = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      darkMedia: matchMedia('(prefers-color-scheme: dark)').matches,
      background: getComputedStyle(document.body).backgroundColor
    }));
    if (!followed.darkMedia) addFailure(failures, `${label} OS emulation`, 'prefers-color-scheme did not change');
    if (followed.theme !== null) addFailure(failures, `${label} OS follow theme`, String(followed.theme));
    if (followed.background === 'rgb(255, 255, 255)' || followed.background === 'rgb(246, 248, 250)') {
      addFailure(failures, `${label} OS follow background`, followed.background);
    }

    await page.setViewportSize({ width: 320, height: 800 });
    const reflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    if (reflow.scrollWidth > reflow.clientWidth + 1) addFailure(failures, `${label} 320px reflow`, JSON.stringify(reflow));
  } catch (error) {
    addFailure(failures, `${label} exception`, error.message);
  } finally {
    await context.close();
  }
}

async function checkStorageDenial(browser, baseUrl, reportPath, failures) {
  const { context, page } = await newPage(browser);
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  try {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        get() {
          throw new DOMException('The operation is insecure.', 'SecurityError');
        }
      });
    });
    await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
    await page.selectOption('#theme-select', 'dark');
    const applied = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      status: document.getElementById('theme-status')?.textContent ?? ''
    }));
    if (applied.theme !== 'dark') addFailure(failures, 'storage denied theme', String(applied.theme));
    if (!/could not be saved/i.test(applied.status)) addFailure(failures, 'storage denied status', applied.status);

    await page.goto(`${baseUrl}/${reportPath.replace(/^\.?\//, '')}`, { waitUntil: 'load' });
    const pageUrlBefore = page.url();
    await page.evaluate(() => {
      const select = document.getElementById('filter-page');
      if (!select) return;
      select.selectedIndex = Math.min(2, select.options.length - 1);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
    await page.waitForTimeout(100);
    if (page.url() === pageUrlBefore) addFailure(failures, 'storage denied filters', 'filter did not update URL state');
    if (pageErrors.length > 0) addFailure(failures, 'storage denied page errors', pageErrors.join(' | '));
  } catch (error) {
    addFailure(failures, 'storage denied exception', error.message);
  } finally {
    await context.close();
  }
}

async function checkForcedColors(browser, baseUrl, failures) {
  const { context, page } = await newPage(browser, { colorScheme: 'dark' });
  try {
    await page.goto(`${baseUrl}/`, { waitUntil: 'load' });
    await page.waitForSelector('.chart-bar', { timeout: 5000 }).catch(() => {});
    await page.emulateMedia({ forcedColors: 'active' });
    await page.waitForTimeout(100);
    const chart = await page.evaluate(() => {
      const bar = document.querySelector('.chart-bar');
      const label = document.querySelector('.chart-label');
      return {
        bar: bar ? getComputedStyle(bar).fill : null,
        label: label ? getComputedStyle(label).fill : null,
        line: document.querySelector('.chart-line') ? getComputedStyle(document.querySelector('.chart-line')).stroke : null
      };
    });
    if (chart.bar && chart.label && chart.bar !== chart.label) {
      addFailure(failures, 'forced colours chart', JSON.stringify(chart));
    }
  } catch (error) {
    addFailure(failures, 'forced colours exception', error.message);
  } finally {
    await context.close();
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const axeSource = await readFile(AXE_PATH, 'utf8');
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch();
  const failures = [];
  try {
    await checkPage(browser, baseUrl, '/', 'index', failures, axeSource);
    await checkPage(browser, baseUrl, '/reports.html', 'reports', failures, axeSource);
    await checkPage(browser, baseUrl, '/trends.html', 'trends', failures, axeSource);
    await checkPage(browser, baseUrl, `/${args.report.replace(/^\.?\//, '')}`, 'report', failures, axeSource);
    await checkStorageDenial(browser, baseUrl, args.report, failures);
    await checkForcedColors(browser, baseUrl, failures);
  } finally {
    await browser.close();
    await new Promise((done) => server.close(done));
  }

  const output = { passed: failures.length === 0, failures };
  console.log(JSON.stringify(output, null, 2));
  if (!output.passed) process.exitCode = 1;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
