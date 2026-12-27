import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { resolveScanArgs } from "../../scanner/assessment/collectors/capture.mjs";
import { parseScanIssue } from "../../scanner/parse-issue.mjs";
import {
  TRANSCRIPT_FILE, formatTranscript, selectPages, writeScreenReaderTranscript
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

test("pages come from different parts of the site, starting with the first scanned", () => {
  const site = "https://example.com";
  const alerts = Array.from({ length: 9 }, (_, index) => `${site}/alert/${index}`);
  assert.deepEqual(
    selectPages([`${site}/`, ...alerts, `${site}/parks/a`, `${site}/parks/b`, `${site}/tax`], 5),
    [`${site}/`, `${site}/alert/0`, `${site}/parks/a`, `${site}/tax`, `${site}/alert/1`]
  );
  // A shared language folder does not hide the sections below it.
  assert.deepEqual(
    selectPages([`${site}/en/news/a`, `${site}/en/news/b`, `${site}/en/parks/a`], 2),
    [`${site}/en/news/a`, `${site}/en/parks/a`]
  );
  assert.deepEqual(selectPages(alerts, 10), alerts);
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
    response.end('<!doctype html><html lang="en"><title>Sample</title><h1>Hello</h1><a href="/x"></a><button>Save</button><input type="submit" value="Send">'
      + '<select><option value="">Pick one</option></select><select><option value="on">On</option></select>'
      + '<select aria-label="Theme"><option value="dark">Dark</option></select>'
      + '<label>City <input value="Hamilton"></label><input value="Hamilton"><input placeholder="Search">'
      + '<div role="slider" tabindex="0" aria-valuenow="5"></div><input type="checkbox">'
      + '<label><input type="checkbox" value="Agree"> Agree</label><img src="data:," alt="">'
      + '<form aria-label="Report"><label for="d">Date</label><input id="d" type="date"></form><p>After</p>'
      + ["color", "datetime-local", "file", "month", "password", "time", "week"].map((type) => `<input type="${type}" aria-label="${type}">`).join("")
      + '<div style="display:none"><input type="date"></div><input type="file" aria-hidden="true">');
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
  assert.match(text, /Controls and images with no name: 1 link, 2 combobox, 1 textbox, 1 slider, 1 checkbox$/m);
  assert.match(text, /Fields named only by a placeholder: 1 textbox$/m);
  assert.match(text, /^link \[no name\]$/m);
  assert.match(text, /^Date\n(?:Date\n)?\[date field: not read by the simulator\]\nend of form, Report$/m);
  assert.match(text, /cannot read: 1 date, 1 color, 1 datetime-local, 1 file, 1 month, 1 password, 1 time, 1 week$/m);
  // If the simulator starts reading one of these, the note would be wrong.
  assert.doesNotMatch(text, /^\w+, (?:Date|color|datetime-local|file|month|password|time|week)\b/m);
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
