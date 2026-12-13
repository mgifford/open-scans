import test from "node:test";
import assert from "node:assert/strict";

import {
  collectFingerprintsFromResults,
  computeChangeTracking,
  seedFingerprintStoreFromReport
} from "../../scanner/run-scan.mjs";

function result(fingerprints, url = "https://example.com/") {
  return {
    finalUrl: url,
    axe: { failures: fingerprints.map((fingerprint) => ({ fingerprint, ruleId: "rule" })) }
  };
}

test("a previous report seeds the baseline instead of calling every finding new", () => {
  const previous = {
    scannedAt: "2026-12-06T00:00:00.000Z",
    results: [result(["a", "b"])]
  };
  const store = seedFingerprintStoreFromReport({}, previous);
  assert.deepEqual(Object.keys(store).sort(), ["a", "b"]);

  const current = [result(["a", "c"])];
  const change = computeChangeTracking(new Set(Object.keys(store)), collectFingerprintsFromResults(current), store);
  assert.equal(change.newCount, 1);
  assert.equal(change.notObservedCount, 1);
  assert.equal(change.newIssues[0].fingerprint, "c");
  assert.equal(change.notObservedIssues[0].fingerprint, "b");
});

test("a first scan has no previous baseline and is treated as new", () => {
  const store = {};
  const current = [result(["a"])];
  const change = computeChangeTracking(new Set(), collectFingerprintsFromResults(current), store);
  assert.equal(change.newCount, 1);
  assert.equal(change.notObservedCount, 0);
});
