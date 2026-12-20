import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { parseScanIssue } from "../../scanner/parse-issue.mjs";

function loadFixture(number) {
  return JSON.parse(
    readFileSync(new URL(`../fixtures/issue-${number}-explicit-target.json`, import.meta.url), "utf8")
  );
}

function issuePayload(body, title = "SCAN: explicit target scope") {
  return {
    issue: {
      number: 9001,
      html_url: "https://github.com/example/repo/issues/9001",
      title,
      created_at: "2026-12-19T00:00:00Z",
      user: { login: "octocat" },
      body
    }
  };
}

function assertExactScope(result, expectedUrls) {
  assert.equal(result.ok, true, `expected ok, got: ${result.errors.join("; ")}`);
  assert.deepEqual(result.value.requestedUrls, expectedUrls);
  assert.equal(result.needsCrawl, false);
  assert.equal(result.crawlBaseUrl, null);
  assert.equal(result.crawlPageCount, null);
}

test("issue 494 fixture scans only its explicit target, not the reference links", () => {
  const payload = loadFixture(494);
  const result = parseScanIssue(payload);

  assert.match(payload.issue.body, /## Target website/);
  assert.match(payload.issue.body, /- Scope: Explicit target page\./);
  assert.match(payload.issue.body, /after_u\.html/);
  assert.match(payload.issue.body, /projects\.accesscomputing\.uw\.edu/);

  assertExactScope(result, ["https://openassessittoolkit.github.io/accessible_u/before_u.html"]);
});

test("issue 497 fixture scans only its explicit target, not the reference links", () => {
  const payload = loadFixture(497);
  const result = parseScanIssue(payload);

  assert.match(payload.issue.body, /## Target website/);
  assert.match(payload.issue.body, /- Scope: Explicit target page\./);
  assert.match(payload.issue.body, /basic-accessible-webpage/);
  assert.match(payload.issue.body, /gist\.github\.com/);

  assertExactScope(result, ["https://www.atomica11y.com/demos/basic-inaccessible-webpage/"]);
});

test("an explicit two-target list preserves order and deduplicates without crawling", () => {
  const body = [
    "## Target website",
    "",
    "- https://example.com/start",
    "- https://example.com/second",
    "- https://example.com/start",
    "- https://www.google.com/search?q=https://example.com/second",
    "",
    "## Scan configuration",
    "",
    "- Scope: Explicit target pages.",
    "",
    "## References",
    "",
    "- https://example.com/reference-only"
  ].join("\n");

  assertExactScope(parseScanIssue(issuePayload(body)), [
    "https://example.com/start",
    "https://example.com/second"
  ]);
});

test("an explicit URLS section is exact and ignores reference links", () => {
  const body = [
    "## URLs",
    "",
    "https://example.com/one",
    "https://example.com/two",
    "",
    "## Scan configuration",
    "",
    "- Scope: Explicit target page.",
    "",
    "## References",
    "",
    "https://example.com/reference"
  ].join("\n");

  assertExactScope(parseScanIssue(issuePayload(body)), [
    "https://example.com/one",
    "https://example.com/two"
  ]);
});

test("an invalid explicit target list is rejected instead of falling back to references", () => {
  const body = [
    "## Target website",
    "",
    "not a valid URL",
    "",
    "## Scan configuration",
    "",
    "- Scope: Explicit target page.",
    "",
    "## References",
    "",
    "https://example.com/reference-only"
  ].join("\n");

  const result = parseScanIssue(issuePayload(body));
  assert.equal(result.ok, false);
  assert.equal(result.value, null);
  assert.ok(result.errors.some((error) => /invalid URL/i.test(error)));
  assert.equal(result.needsCrawl, false);
  assert.equal(result.crawlBaseUrl, null);
});

test("an empty explicit target list is rejected instead of falling back to references", () => {
  const body = [
    "## URLs",
    "",
    "## Scan configuration",
    "",
    "- Scope: Explicit target page.",
    "",
    "## References",
    "",
    "https://example.com/reference-only"
  ].join("\n");

  const result = parseScanIssue(issuePayload(body));
  assert.equal(result.ok, false);
  assert.equal(result.value, null);
  assert.ok(result.errors.some((error) => /empty/i.test(error)));
  assert.equal(result.needsCrawl, false);
  assert.equal(result.crawlBaseUrl, null);
});

test("an explicit target declaration without a target section is rejected", () => {
  const body = [
    "## Scan configuration",
    "",
    "- Scope: Explicit target page.",
    "",
    "## References",
    "",
    "https://example.com/reference-only"
  ].join("\n");

  const result = parseScanIssue(issuePayload(body));
  assert.equal(result.ok, false);
  assert.equal(result.value, null);
  assert.ok(result.errors.some((error) => /requires a "Target website" or "URLs" section/i.test(error)));
  assert.equal(result.needsCrawl, false);
  assert.equal(result.crawlBaseUrl, null);
});

test("conflicting explicit target and URLS sections are rejected", () => {
  const body = [
    "## Target website",
    "",
    "https://example.com/one",
    "",
    "## URLs",
    "",
    "https://example.com/two",
    "",
    "## Scan configuration",
    "",
    "- Scope: Explicit target page.",
    "",
    "## References",
    "",
    "https://example.com/reference-only"
  ].join("\n");

  const result = parseScanIssue(issuePayload(body));
  assert.equal(result.ok, false);
  assert.equal(result.value, null);
  assert.ok(result.errors.some((error) => /conflict/i.test(error)));
  assert.equal(result.needsCrawl, false);
  assert.equal(result.crawlBaseUrl, null);
});

test("matching explicit target and URLS sections are accepted once", () => {
  const body = [
    "## Target website",
    "",
    "https://example.com/one",
    "",
    "## URLs",
    "",
    "https://example.com/one",
    "",
    "## Scan configuration",
    "",
    "- Scope: Explicit target page."
  ].join("\n");

  assertExactScope(parseScanIssue(issuePayload(body)), ["https://example.com/one"]);
});

test("ordinary single-URL issues still crawl without an explicit target declaration", () => {
  const result = parseScanIssue(issuePayload("# URLs\nhttps://example.com", "SCAN: ordinary scan"));

  assert.equal(result.ok, true, `expected ok, got: ${result.errors.join("; ")}`);
  assert.deepEqual(result.value.requestedUrls, ["https://example.com"]);
  assert.equal(result.needsCrawl, true);
  assert.equal(result.crawlBaseUrl, "https://example.com");
});

test("ordinary multi-URL issues still do not crawl", () => {
  const result = parseScanIssue(issuePayload(
    "# URLs\nhttps://example.com/one\nhttps://example.com/two",
    "SCAN: ordinary scan"
  ));

  assert.equal(result.ok, true, `expected ok, got: ${result.errors.join("; ")}`);
  assert.deepEqual(result.value.requestedUrls, [
    "https://example.com/one",
    "https://example.com/two"
  ]);
  assert.equal(result.needsCrawl, false);
  assert.equal(result.crawlBaseUrl, null);
});

test("legacy issues with a target section but no explicit declaration keep whole-body behaviour", () => {
  const body = [
    "## Target website",
    "",
    "https://example.com/target",
    "",
    "## Scan configuration",
    "",
    "- Scope: Accessible and inaccessible demonstration pages.",
    "",
    "## References",
    "",
    "https://example.com/reference"
  ].join("\n");

  const result = parseScanIssue(issuePayload(body));
  assert.equal(result.ok, true, `expected ok, got: ${result.errors.join("; ")}`);
  assert.deepEqual(result.value.requestedUrls, [
    "https://example.com/target",
    "https://example.com/reference"
  ]);
  assert.equal(result.needsCrawl, false);
  assert.equal(result.crawlBaseUrl, null);
});
