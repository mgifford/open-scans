import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  checkActRules,
  diffActRules,
  diffAxeMappings,
  extractActRules
} from "../../scanner/check-act-rules.mjs";
import { SUPPORTING_PACKAGES, getDeclaredRange } from "../../scanner/check-engine-versions.mjs";
import { renderVersionCheck } from "../../scanner/version-check-report.mjs";

const engines = (overrides = {}) => ({
  checkedAt: "2026-12-25T00:00:00.000Z", outdated: [], upToDate: [], errors: [], ...overrides
});
const act = (overrides = {}) => ({
  baselineRecordedAt: "2026-12-01", changed: false,
  rules: { total: 1, added: [], removed: [], renamed: [] }, mappings: {}, errors: [], ...overrides
});

test("extractActRules de-duplicates test cases and rejects an unknown format", () => {
  const entry = (ruleId, ruleName) => ({ ruleId, ruleName });
  assert.deepEqual(
    extractActRules({ testcases: [entry("b", "B"), entry("a", "A"), entry("b", "B")] }),
    { a: "A", b: "B" }
  );
  assert.throws(() => extractActRules({ cases: [] }), /format may have changed/);
});

test("diffActRules separates added, removed and renamed rules", () => {
  assert.deepEqual(diffActRules({ a: "A", b: "B" }, { b: "B2", c: "C" }), {
    added: [{ ruleId: "c", name: "C" }],
    removed: [{ ruleId: "a", name: "A" }],
    renamed: [{ ruleId: "b", from: "B", to: "B2" }]
  });
});

test("diffAxeMappings compares published procedures with the stored mapping", () => {
  const mapping = { byActRuleId: { r1: { axe: ["same", "gone"] }, r2: { alfa: ["ignored"] } } };
  const report = { actRuleMapping: [{ ruleId: "r1", procedureNames: ["same", "new"] }, { ruleId: "r3" }] };
  assert.deepEqual(diffAxeMappings(report, mapping), {
    added: ["r1|new"], removed: ["r1|gone"], unchanged: 1
  });
  assert.throws(() => diffAxeMappings({}, mapping), /format may have changed/);
});

test("a source that cannot be fetched stays unknown and does not hide the others", async () => {
  const fetchImpl = async (url) => {
    if (url.endsWith("testcases.json")) {
      return { ok: true, text: async () => JSON.stringify({ testcases: [{ ruleId: "new111", ruleName: "New" }] }) };
    }
    return { ok: false, status: 503 };
  };
  const result = await checkActRules({
    baseline: { recordedAt: "2026-12-01", rules: {} },
    mapping: { byActRuleId: {}, sourceUrls: { axe: "https://example.org/axe.json" } },
    overlays: { verifiedMappings: {} },
    fetchImpl
  });
  assert.equal(result.changed, true);
  assert.equal(result.rules.added[0].ruleId, "new111");
  assert.deepEqual(result.mappings, {});
  assert.equal(result.errors.length, 2);
});

test("the committed baseline is a usable rule list", () => {
  const baseline = JSON.parse(
    readFileSync(new URL("../../scanner/data/act-rules-baseline.json", import.meta.url), "utf8")
  );
  assert.equal(baseline.schemaVersion, "act-rules-baseline/1");
  assert.match(baseline.recordedAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Object.keys(baseline.rules).length > 0);
});

test("supporting packages are declared dependencies", () => {
  for (const name of SUPPORTING_PACKAGES) assert.ok(getDeclaredRange(name), name);
});

test("no issue is needed when nothing changed, but errors are still surfaced", () => {
  assert.equal(renderVersionCheck(engines(), act()).needsIssue, false);
  const failed = renderVersionCheck(engines(), act({ errors: [{ source: "axe ACT report", error: "HTTP 503" }] }));
  assert.equal(failed.needsIssue, false);
  assert.equal(failed.hasErrors, true);
  assert.match(failed.body, /status unknown[\s\S]*HTTP 503/);
});

test("the issue separates engines from supporting packages and lists ACT changes", () => {
  const { needsIssue, body } = renderVersionCheck(
    engines({ outdated: [
      { name: "sa11y", kind: "engine", installed: "1.0.0", latest: "1.1.0" },
      { name: "lighthouse", kind: "supporting", installed: "2.0.0", latest: "2.1.0" }
    ] }),
    act({
      changed: true,
      rules: { total: 2, added: [{ ruleId: "abc123", name: "Ping @someone about <b>#1</b>" }], removed: [], renamed: [] },
      mappings: { axe: { added: ["abc123|new-rule"], removed: [], unchanged: 0 } }
    })
  );
  assert.equal(needsIssue, true);
  assert.match(body, /engines behind npm[\s\S]*sa11y[\s\S]*Supporting packages[\s\S]*lighthouse/);
  assert.match(body, /axe: mappings added upstream[\s\S]*`new-rule`/);
  assert.doesNotMatch(body, /@someone|(?<!\\)<b>|#1/);
});
