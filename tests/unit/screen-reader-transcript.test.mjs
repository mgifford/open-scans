import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { resolveScanArgs } from "../../scanner/assessment/collectors/capture.mjs";
import { parseScanIssue } from "../../scanner/parse-issue.mjs";
import {
  TRANSCRIPT_FILE, countUnnamed, formatTranscript, writeScreenReaderTranscript
} from "../../scanner/screen-reader-transcript.mjs";
import { formatIssueBody } from "../../submit.js";

const URLS = "# URLs\nhttps://example.com";
const parse = (title, body = URLS) => parseScanIssue({
  issue: {
    number: 1, title, body,
    html_url: "https://github.com/example/repo/issues/1",
    created_at: "2026-02-03T00:00:00Z",
    user: { login: "octocat" }
  }
});

test("the transcript is off unless it is requested", () => {
  assert.equal(parse("SCAN: Homepage").value.screenReaderTranscript, false);
  assert.equal(parse("SCAN: Screen reader guide").value.screenReaderTranscript, false);
  assert.equal(parse("SCAN: Homepage", `${URLS}\n\n### Screen reader transcript\n- [ ] Publish it`).value.screenReaderTranscript, false);
  assert.equal(resolveScanArgs(["event.json"], {}).screenReaderTranscript, false);
  assert.doesNotMatch(formatIssueBody("Homepage", ["https://example.com"]), /screen reader/i);
});

test("the title, issue form, submit form, flag and environment opt in", () => {
  const titled = parse("SCAN: SCREEN-READER: Homepage");
  assert.equal(titled.value.screenReaderTranscript, true);
  assert.equal(titled.value.scanTitle, "Homepage");
  assert.equal(parse("SCAN: Homepage", `${URLS}\n\n### Screen reader transcript\n- [X] Publish it`).value.screenReaderTranscript, true);
  const submitted = formatIssueBody("Homepage", ["https://example.com"], { screenReaderTranscript: true });
  const parsed = parse("SCAN: Homepage", submitted);
  assert.equal(parsed.value.screenReaderTranscript, true);
  assert.deepEqual(parsed.value.requestedUrls, ["https://example.com"]);
  assert.equal(resolveScanArgs(["event.json", "--screen-reader-transcript"], {}).screenReaderTranscript, true);
  assert.equal(resolveScanArgs(["event.json"], { OPEN_SCANS_SCREEN_READER_TRANSCRIPT: "1" }).screenReaderTranscript, true);
});

test("only announcements with no name are counted", () => {
  assert.deepEqual(countUnnamed(["link", "link, Home", "button", "link", "paragraph"]), { link: 2, button: 1 });
});

test("the file states its limits and never hides an unread page", () => {
  const text = formatTranscript({
    browser: "chromium",
    notAttempted: 3,
    pages: [
      { url: "https://example.com/a", error: "net::ERR_FAILED" },
      { url: "https://example.com/b", title: "B", phrases: ["document"], unnamed: {}, complete: false }
    ]
  });
  assert.match(text, /simulation, not NVDA, JAWS or VoiceOver/);
  assert.match(text, /NOT READ: net::ERR_FAILED/);
  assert.match(text, /INCOMPLETE/);
  assert.match(text, /3 more scanned page\(s\) were not read/);
});

test("a page is read in a real browser, even when it blocks added scripts", async (t) => {
  const server = createServer((request, response) => {
    if (request.url === "/hang") return; // Never answers.
    response.setHeader("content-type", "text/html");
    response.setHeader("content-security-policy", "default-src 'none'; require-trusted-types-for 'script'");
    response.end('<!doctype html><html lang="en"><title>Sample</title><h1>Hello</h1><a href="/x"></a><button>Save</button>');
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const outputDir = mkdtempSync(join(tmpdir(), "sr-transcript-"));
  t.after(() => {
    server.closeAllConnections();
    server.close();
    rmSync(outputDir, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  const summary = await writeScreenReaderTranscript({
    outputDir,
    pages: [`${base}/`, `${base}/hang`].map((url) => ({ url, pageLoadDelayMs: 0 })),
    limits: { pageMs: 15_000, totalMs: 18_000 }
  });

  assert.equal(summary.status, "partial");
  assert.equal(summary.pagesRead, 1);
  assert.equal(summary.pagesFailed, 1);
  const text = readFileSync(join(outputDir, TRANSCRIPT_FILE), "utf8");
  assert.match(text, /^heading, Hello, level 1$/m);
  assert.match(text, /^button, Save$/m);
  assert.match(text, /Announced by role only: 1 link/);
  assert.match(text, /^end of document$/m);
  assert.match(text, /NOT READ/);

  rmSync(join(outputDir, TRANSCRIPT_FILE));
  const failed = await writeScreenReaderTranscript({
    outputDir, pages: [{ url: `${base}/hang` }], limits: { pageMs: 2000 }
  });
  assert.equal(failed.status, "failed");
  assert.equal(failed.artifact, null);
  assert.ok(failed.error);
  assert.equal(existsSync(join(outputDir, TRANSCRIPT_FILE)), false);
});
