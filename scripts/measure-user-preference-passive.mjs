#!/usr/bin/env node
/**
 * Measure the opt-in P1a/P1b passive collector on the committed local fixture.
 * This is a repeatable local measurement, not a public-site benchmark or a
 * promise about full-scan overhead.
 *
 * Usage:
 *   node scripts/measure-user-preference-passive.mjs [--runs=5] [--out=path]
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";

import { chromium } from "playwright";

import {
  buildUserPreferenceEvidenceCollection,
  collectUserPreferenceEvidenceFromPage
} from "../scanner/user-preference-passive.mjs";

const args = process.argv.slice(2);
const runsArg = args.find((argument) => argument.startsWith("--runs="));
const outArg = args.find((argument) => argument.startsWith("--out="));
const runs = Math.max(1, Math.min(30, Number(runsArg?.split("=")[1] ?? 5) || 5));
const outPath = outArg?.split("=").slice(1).join("=") || null;
const fixturePath = fileURLToPath(
  new URL("../scanner/data/user-preference-passive-fixture.html", import.meta.url)
);
const html = readFileSync(fixturePath, "utf8");

let requests = 0;
const url = "https://example.invalid/passive-fixture";

const browser = await chromium.launch({ headless: true });
let context;
try {
  context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: "light" });
  await context.route("https://example.invalid/**", (route) =>
    route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: html })
  );
  const page = await context.newPage();
  page.on("request", () => {
    requests += 1;
  });
  await page.goto(url, { waitUntil: "load" });
  const requestsAfterLoad = requests;
  const timings = [];
  let pageEvidence = null;
  for (let index = 0; index < runs; index += 1) {
    const started = performance.now();
    pageEvidence = await collectUserPreferenceEvidenceFromPage(page, {
      pageUrl: url,
      browser: "chromium",
      browserVersion: browser.version(),
      viewport: { width: 1280, height: 800 },
      requestedPreferenceProfile: "color-scheme:light",
      generatedAt: "2026-12-27T00:00:00.000Z",
      synthetic: true,
      provenance: "synthetic loopback fixture measurement"
    });
    timings.push(performance.now() - started);
  }
  timings.sort((a, b) => a - b);
  const collection = buildUserPreferenceEvidenceCollection({
    pages: [pageEvidence],
    generatedAt: "2026-12-27T00:00:00.000Z",
    scan: {
      issueNumber: null,
      issueUrl: null,
      scanTitle: "Synthetic P1a/P1b passive user-preference measurement",
      scannedAt: "2026-12-27T00:00:00.000Z",
      browser: "chromium",
      viewport: { width: 1280, height: 800 },
      colorScheme: "light"
    }
  });
  const result = {
    measurementVersion: "user-preference-passive-measurement/1",
    capturedAt: new Date().toISOString(),
    runtime: { node: process.version, browser: browser.version() },
    fixture: "scanner/data/user-preference-passive-fixture.html",
    runs,
    captureMs: {
      median: Number(timings[Math.floor(timings.length / 2)].toFixed(3)),
      min: Number(timings[0].toFixed(3)),
      max: Number(timings[timings.length - 1].toFixed(3))
    },
    networkRequestsDuringCapture: requests - requestsAfterLoad,
    artifact: {
      pages: collection.summary.pagesWithEvidence,
      inspections: collection.summary.inspections,
      observations: collection.summary.observations,
      notCollected: collection.summary.pagesNotCollected,
      bytes: Buffer.byteLength(JSON.stringify(collection, null, 2) + "\n")
    },
    note: "Local Chromium fixture measurement only. It excludes browser/page-launch and full-scan costs and is not an accessibility or performance score."
  };
  const output = `${JSON.stringify(result, null, 2)}\n`;
  if (outPath) {
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, output, "utf8");
  }
  process.stdout.write(output);
} finally {
  if (context) await context.close();
  await browser.close();
}
