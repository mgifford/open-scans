import test from "node:test";
import assert from "node:assert/strict";

import {
  compareControlEvidence,
  renderControlHistoryHtml,
  renderControlHistoryMarkdown
} from "../../scanner/control-history.mjs";

function comparison(overrides = {}) {
  const observation = {
    observationId: "obs-1",
    engine: { name: "axe", label: "axe", version: "4.14.0", ruleId: "image-alt" },
    outcome: "failed",
    nativeOutcome: "failed",
    url: "https://mgifford.github.io/record-a-goose-sighting/resources/",
    target: { nativeLocator: "#resources-hero-illustration", locatorType: "css", resolution: "resolved" },
    testContext: { browser: "chromium", viewport: { width: 1280, height: 800 }, colorScheme: "light" },
    interactionState: null,
    ...(overrides.observation ?? {})
  };
  return {
    id: "comparison:control:resources-decorative-goose:1.1.1:obs-1",
    referenceDigest: overrides.referenceDigest ?? "a".repeat(64),
    fixtureRevision: "control:resources-decorative-goose:1.1.1",
    expectation: {
      id: "control:resources-decorative-goose:1.1.1",
      controlId: "resources-decorative-goose",
      expected: overrides.expected ?? "passed",
      ...(overrides.expectation ?? {})
    },
    observation,
    match: { mappingStatus: overrides.mappingStatus ?? "direct-wcag-verified" },
    status: overrides.status ?? "suspected-false-positive",
    reviewStatus: overrides.reviewStatus ?? "not-independently-reviewed",
    reviewedConclusion: overrides.reviewedConclusion ?? null,
    ...(overrides.comparison ?? {})
  };
}

test("no previous comparison is a baseline, not evidence of improvement", () => {
  const history = compareControlEvidence({ previous: null, current: { comparisons: [comparison()] } });
  assert.equal(history.baseline, true);
  assert.equal(history.changes.length, 0);
  assert.equal(history.counts.resolvedFalsePositives, 0);
  assert.match(history.caveat, /baseline is not evidence of improvement/);
});

test("an unchanged control comparison is not called resolved", () => {
  const previous = { comparisons: [comparison()] };
  const current = { comparisons: [comparison()] };
  const history = compareControlEvidence({ previous, current });
  assert.equal(history.changes[0].status, "unchanged");
  assert.equal(history.changes[0].resolution, "not-established");
  assert.equal(history.counts.resolvedFalsePositives, 0);
});

test("an engine version change is reported as a confounder, not a fix", () => {
  const previous = { comparisons: [comparison()] };
  const current = {
    comparisons: [comparison({ observation: { engine: { name: "axe", label: "axe", version: "4.15.0", ruleId: "image-alt" } } })]
  };
  const history = compareControlEvidence({ previous, current });
  assert.equal(history.changes[0].status, "unchanged");
  assert.equal(history.changes[0].resolution, "engine-changed");
  assert.equal(history.changes[0].confounders.some((entry) => entry.kind === "engine-version-changed"), true);
});

test("a changed reference revision prevents a resolution claim", () => {
  const previous = { comparisons: [comparison()] };
  const current = {
    comparisons: [comparison({
      referenceDigest: "b".repeat(64),
      status: "consistent-non-reporting",
      reviewStatus: "reviewed",
      reviewedConclusion: "confirmed-false-positive"
    })]
  };
  const history = compareControlEvidence({ previous, current });
  assert.equal(history.changes[0].resolution, "reference-changed");
  assert.equal(history.counts.resolvedFalsePositives, 0);
});

test("a confirmed false positive is resolved only with comparable evidence and a review", () => {
  const previous = { comparisons: [comparison()] };
  const current = {
    comparisons: [comparison({
      status: "consistent-non-reporting",
      reviewStatus: "reviewed",
      reviewedConclusion: "confirmed-false-positive"
    })]
  };
  const history = compareControlEvidence({ previous, current });
  assert.equal(history.changes[0].status, "status-changed");
  assert.equal(history.changes[0].resolution, "resolved-false-positive");
  assert.equal(history.counts.resolvedFalsePositives, 1);

  const noReview = compareControlEvidence({
    previous,
    current: { comparisons: [comparison({ status: "consistent-non-reporting" })] }
  });
  assert.notEqual(noReview.changes[0].resolution, "resolved-false-positive");
});

test("a control missing from the current artifact is not a fix", () => {
  const previous = { comparisons: [comparison()] };
  const history = compareControlEvidence({ previous, current: { comparisons: [] } });
  assert.equal(history.changes[0].status, "not-observed-in-current");
  assert.equal(history.changes[0].resolution, "review-required");
  assert.match(history.changes[0].note, /not a fix/);
  assert.equal(history.counts.resolvedFalsePositives, 0);
});

test("history renders an accessible table and keeps the caveat", () => {
  const history = compareControlEvidence({
    previous: { comparisons: [comparison()] },
    current: { comparisons: [comparison({ status: "consistent-non-reporting" })] }
  });
  const html = renderControlHistoryHtml(history);
  assert.match(html, /<table>/);
  assert.match(html, /<caption>/);
  assert.match(html, /scope="col"/);
  assert.match(html, /Control evidence over time/);
  const markdown = renderControlHistoryMarkdown(history);
  assert.match(markdown, /## Control evidence over time/);
  assert.match(markdown, /not a fix|not establish resolution/);
});
