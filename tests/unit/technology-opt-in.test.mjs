import test from "node:test";
import assert from "node:assert/strict";

import { parseScanIssue, validateScanRequest } from "../../scanner/parse-issue.mjs";

function issueEvent(body = "# URLs\nhttps://example.com", title = "SCAN: Homepage") {
  return {
    issue: {
      number: 9527,
      html_url: "https://github.com/example/repo/issues/9527",
      title,
      created_at: "2026-02-03T00:00:00Z",
      user: { login: "octocat" },
      body
    }
  };
}

test("technology evidence opt-in defaults to false", () => {
  const result = parseScanIssue(issueEvent());
  assert.equal(result.ok, true);
  assert.equal(result.technologyEvidence, false);
  assert.equal(result.value.technologyEvidence, false);
});

test("TECH title keyword enables technology evidence and strips only that keyword", () => {
  const result = parseScanIssue(issueEvent("# URLs\nhttps://example.com", "SCAN: TECH: Homepage"));
  assert.equal(result.ok, true);
  assert.equal(result.technologyEvidence, true);
  assert.equal(result.value.technologyEvidence, true);
  assert.equal(result.value.scanTitle, "Homepage");
});

test("technology evidence reads its named body opt-in and checkbox", () => {
  const named = parseScanIssue(issueEvent("# URLs\nhttps://example.com\n\nTechnology evidence: yes"));
  assert.equal(named.ok, true);
  assert.equal(named.technologyEvidence, true);

  const unchecked = parseScanIssue(issueEvent("# URLs\nhttps://example.com\n\n### Technology evidence\n- [ ] Build technology-observations.json"));
  assert.equal(unchecked.ok, true);
  assert.equal(unchecked.technologyEvidence, false);

  const checked = parseScanIssue(issueEvent("# URLs\nhttps://example.com\n\n### Technology evidence\n- [X] Build technology-observations.json"));
  assert.equal(checked.ok, true);
  assert.equal(checked.technologyEvidence, true);
  assert.equal(checked.value.technologyEvidence, true);
});

test("validateScanRequest rejects a non-boolean technologyEvidence value", () => {
  const result = validateScanRequest({
    requestId: "123-abc",
    issueNumber: 1,
    issueUrl: "https://github.com/example/repo/issues/1",
    submittedBy: "octocat",
    submittedAt: "2026-03-27T00:00:00Z",
    requestedUrls: ["https://example.com"],
    technologyEvidence: "yes"
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes("technologyEvidence must be a boolean")));
});
