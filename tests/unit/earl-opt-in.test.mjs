import test from "node:test";
import assert from "node:assert/strict";

import { parseScanIssue, validateScanRequest } from "../../scanner/parse-issue.mjs";

function issueEvent(body = "# URLs\nhttps://example.com", title = "SCAN: Homepage") {
  return {
    issue: {
      number: 926,
      html_url: "https://github.com/example/repo/issues/926",
      title,
      created_at: "2026-01-02T00:00:00Z",
      user: { login: "octocat" },
      body
    }
  };
}

test("EARL export opt-in defaults to false", () => {
  const result = parseScanIssue(issueEvent());
  assert.equal(result.ok, true);
  assert.equal(result.earlExport, false);
  assert.equal(result.value.earlExport, false);
});

test("EARL title keyword strips only the keyword and enables the export", () => {
  const result = parseScanIssue(issueEvent("# URLs\nhttps://example.com", "SCAN: EARL: Homepage"));
  assert.equal(result.ok, true);
  assert.equal(result.earlExport, true);
  assert.equal(result.value.earlExport, true);
  assert.equal(result.value.scanTitle, "Homepage");
});

test("EARL export reads its named body opt-in and ignores an unchecked box", () => {
  const named = parseScanIssue(issueEvent("# URLs\nhttps://example.com\n\nEarl export: yes"));
  assert.equal(named.ok, true);
  assert.equal(named.earlExport, true);
  assert.equal(named.value.earlExport, true);

  const unchecked = parseScanIssue(issueEvent("# URLs\nhttps://example.com\n\n### EARL export\n- [ ] Build earl.jsonld"));
  assert.equal(unchecked.ok, true);
  assert.equal(unchecked.earlExport, false);
  assert.equal(unchecked.value.earlExport, false);

  const checked = parseScanIssue(issueEvent("# URLs\nhttps://example.com\n\n### EARL export\n- [X] Build earl.jsonld"));
  assert.equal(checked.ok, true);
  assert.equal(checked.earlExport, true);
  assert.equal(checked.value.earlExport, true);
});

test("validateScanRequest rejects a non-boolean earlExport value", () => {
  const result = validateScanRequest({
    requestId: "123-abc",
    issueNumber: 1,
    issueUrl: "https://github.com/example/repo/issues/1",
    submittedBy: "octocat",
    submittedAt: "2026-03-27T00:00:00Z",
    requestedUrls: ["https://example.com"],
    earlExport: "yes"
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes("earlExport must be a boolean")));
});
