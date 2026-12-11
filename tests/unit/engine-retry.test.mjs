import test from "node:test";
import assert from "node:assert/strict";

import {
  buildEngineCoverage,
  buildEvaluationEnvelopes,
  classifyEngineOutcome,
  configurationHashFor,
  createEvaluationId,
  mergeEngineResults,
  planEngineRetry,
  requestedEngineKeys
} from "../../scanner/engine-retry.mjs";

const complete = { executed: true, error: null, counts: { failed: 1 } };
const failed = { executed: false, error: "ALFA audit timed out" };
const skipped = { executed: false, error: "Skipped (not requested)" };
const unsupported = { executed: false, error: "Skipped (non-HTML content type: application/pdf)" };

function result(overrides = {}) {
  return {
    submittedUrl: "https://example.com/",
    finalUrl: "https://example.com/",
    error: null,
    axe: complete,
    alfa: complete,
    equalAccess: complete,
    accesslint: complete,
    sa11y: complete,
    reflowRisk: { executed: true, error: null, result: "passed" },
    semantica11y: { executed: true, error: null },
    ...overrides
  };
}

test("engine outcomes distinguish success, retry, unsupported and not-requested", () => {
  assert.equal(classifyEngineOutcome(complete), "completed");
  assert.equal(classifyEngineOutcome(failed), "retry-pending");
  assert.equal(classifyEngineOutcome(skipped), "not-requested");
  assert.equal(classifyEngineOutcome(unsupported), "unsupported");
  assert.equal(classifyEngineOutcome({ excluded: true }), "excluded");
  assert.equal(classifyEngineOutcome(null), "missing");
});

test("requested engine keys follow the existing all/default semantics", () => {
  assert.deepEqual(requestedEngineKeys([]), ["axe", "alfa", "equalAccess", "accesslint"]);
  assert.deepEqual(requestedEngineKeys(["all"]), ["axe", "alfa", "equalAccess", "accesslint", "sa11y"]);
  assert.deepEqual(requestedEngineKeys(["alfa", "accesslint"]), ["axe", "alfa", "accesslint"]);
});

test("only the failed engine is selected for retry", () => {
  const plan = planEngineRetry({
    result: result({ equalAccess: failed }),
    engines: ["all"]
  });
  assert.deepEqual(plan.retry, ["equalAccess"]);
  assert.equal(plan.needsRetry, true);
  assert.equal(plan.outcomes.axe, "completed");
  assert.equal(plan.outcomes.equalAccess, "retry-pending");
});

test("a fully completed URL needs no retry; an out-of-scope URL is terminal", () => {
  assert.equal(planEngineRetry({ result: result(), engines: ["all"] }).needsRetry, false);
  assert.deepEqual(
    planEngineRetry({ result: result({ outOfScope: true, axe: failed }), engines: ["all"] }),
    { keys: requestedEngineKeys(["all"]), outcomes: { axe: "excluded", alfa: "excluded", equalAccess: "excluded", accesslint: "excluded", sa11y: "excluded", reflowRisk: "excluded", semantica11y: "excluded" }, retry: [], needsRetry: false, excluded: true }
  );
});

test("legacy results without an engine field are retried, not assumed successful", () => {
  const legacy = result();
  delete legacy.sa11y;
  assert.deepEqual(
    planEngineRetry({ result: legacy, engines: ["all"] }).retry,
    ["sa11y"]
  );
});

test("merging preserves successful engines and replaces retried ones", () => {
  const preserved = result({ alfa: failed });
  const fresh = result({ alfa: complete, equalAccess: failed });
  const merged = mergeEngineResults(fresh, preserved, ["alfa"], requestedEngineKeys(["all"]));
  assert.equal(merged.alfa, fresh.alfa);
  assert.equal(merged.axe, preserved.axe);
  assert.equal(merged.reflowRisk, preserved.reflowRisk);
});

test("evaluation ids are stable and reject incomplete identity", () => {
  const base = {
    auditId: "audit-1",
    urlId: "https://example.com/",
    engineId: "axe",
    browserProfileId: "chromium",
    configurationHash: "abc"
  };
  assert.equal(createEvaluationId(base), createEvaluationId({ ...base }));
  assert.notEqual(createEvaluationId(base), createEvaluationId({ ...base, engineId: "alfa" }));
  assert.throws(() => createEvaluationId({ ...base, engineId: "" }), /non-empty strings/);
  assert.match(configurationHashFor({ engines: ["all"] }), /^[0-9a-f]{16}$/);
});

test("engine coverage counts completed, retrying and unsupported evaluations", () => {
  const coverage = buildEngineCoverage(
    [
      result({ equalAccess: failed }),
      result({ equalAccess: failed }),
      result({ sa11y: unsupported })
    ],
    ["all"]
  );
  assert.equal(coverage.axe.planned, 3);
  assert.equal(coverage.axe.completed, 3);
  assert.equal(coverage.equalAccess.retryPending, 2);
  assert.equal(coverage.sa11y.unsupported, 1);
});

test("checkpoint envelopes carry stable evaluation identity and status", () => {
  const envelopes = buildEvaluationEnvelopes({
    result: result({ alfa: failed }),
    engines: ["all"],
    auditId: "audit-1",
    urlId: "https://example.com/",
    browserProfileId: "webkit",
    configurationHash: "cfg",
    attemptId: "attempt-2"
  });
  assert.equal(envelopes.axe.status, "completed");
  assert.equal(envelopes.alfa.status, "retry-pending");
  assert.equal(envelopes.alfa.attemptId, "attempt-2");
  assert.match(envelopes.alfa.evaluationId, /^[0-9a-f]{64}$/);
});
