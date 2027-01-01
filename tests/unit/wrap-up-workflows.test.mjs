import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const unitTests = readFileSync(
  new URL("../../.github/workflows/unit-tests.yml", import.meta.url),
  "utf8"
);
const draftPr = readFileSync(
  new URL("../../.github/workflows/draft-pr.yml", import.meta.url),
  "utf8"
);

test("unit tests run lint and tests for pushes to every branch", () => {
  assert.match(unitTests, /pull_request:/);
  assert.match(unitTests, /push:\s*\n\s*branches:\s*\n\s*-\s*"\*\*"/);
  assert.match(unitTests, /run: npm run lint/);
  assert.match(unitTests, /run: npm test/);
  assert.match(
    unitTests,
    /github\.event_name != 'pull_request' \|\| github\.event\.pull_request\.head\.repo\.full_name != github\.repository/,
    "same-repository PRs reuse the push run; forks still get pull_request"
  );
});

test("pushed branches get a draft pull request without extra write powers", () => {
  assert.match(draftPr, /branches-ignore:\s*\n\s*-\s*main/);
  assert.match(draftPr, /pull-requests: write/);
  assert.match(draftPr, /contents: read/);
  assert.doesNotMatch(draftPr, /contents: write/, "the workflow must not push commits");
  assert.match(draftPr, /pulls\.list\(/);
  assert.match(draftPr, /pulls\.create\(/);
  assert.match(draftPr, /draft: true/);
  assert.match(draftPr, /startsWith\("dependabot\/"\)/);
  assert.match(draftPr, /Open pull request already exists/, "existing PRs are not replaced");
  assert.doesNotMatch(draftPr, /pulls\.merge\(|auto-merge|--auto/, "draft PRs are never merged");
  assert.doesNotMatch(draftPr, /git push|force-push/, "the workflow never pushes commits");
});
