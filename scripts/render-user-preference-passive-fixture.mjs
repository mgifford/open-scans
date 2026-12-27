#!/usr/bin/env node
/**
 * Render the synthetic P1a/P1b passive-evidence collection example.
 *
 * This runs the real passive collector in Chromium against the committed
 * fixture. The example.invalid URL is fulfilled by Playwright routing, so no
 * request leaves the browser. This is an example generator, not a public-site
 * scan; it performs no extra navigation after page load.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

import {
  buildUserPreferenceEvidenceCollection,
  collectUserPreferenceEvidenceFromPage
} from "../scanner/user-preference-passive.mjs";

const fixturePath = fileURLToPath(
  new URL("../scanner/data/user-preference-passive-fixture.html", import.meta.url)
);
const output =
  process.argv[2] ||
  fileURLToPath(new URL("../docs/examples/user-preference-evidence/passive-sample.json", import.meta.url));
const html = readFileSync(fixturePath, "utf8");

const url = "https://example.invalid/passive-fixture";

const browser = await chromium.launch({ headless: true });
let context;
try {
  context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
  await context.route("https://example.invalid/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html })
  );
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load" });
  const pageEvidence = await collectUserPreferenceEvidenceFromPage(page, {
    pageUrl: url,
    browser: "chromium",
    browserVersion: browser.version(),
    viewport: { width: 1280, height: 800 },
    requestedPreferenceProfile: "color-scheme:light",
    generatedAt: "2026-12-27T00:00:00.000Z",
    synthetic: true,
    provenance: "synthetic loopback fixture; no public-site scan"
  });
  const collection = buildUserPreferenceEvidenceCollection({
    pages: [pageEvidence],
    generatedAt: "2026-12-27T00:00:00.000Z",
    scan: {
      issueNumber: null,
      issueUrl: null,
      scanTitle: "Synthetic P1a/P1b passive user-preference fixture",
      scannedAt: "2026-12-27T00:00:00.000Z",
      browser: "chromium",
      viewport: { width: 1280, height: 800 },
      colorScheme: "light"
    }
  });
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify(collection, null, 2)}\n`);
  console.error(`Wrote synthetic P1a/P1b passive evidence fixture: ${output}`);
} finally {
  if (context) await context.close();
  await browser.close();
}
