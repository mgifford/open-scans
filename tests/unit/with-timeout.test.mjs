import test from "node:test";
import assert from "node:assert/strict";

import { withTimeout } from "../../scanner/with-timeout.mjs";

test("withTimeout returns the value when the promise settles first", async () => {
  const result = await withTimeout(Promise.resolve("done"), 1000);
  assert.deepEqual(result, { timedOut: false, value: "done" });
});

test("withTimeout reports a timeout without cancelling the original promise", async () => {
  let settled = false;
  const pending = new Promise((resolve) => {
    setTimeout(() => {
      settled = true;
      resolve("late");
    }, 50);
  });

  const result = await withTimeout(pending, 5);
  assert.deepEqual(result, { timedOut: true, value: undefined });
  assert.equal(settled, false);

  // Let the late promise settle so the test does not leave a timer behind.
  await pending;
  assert.equal(settled, true);
});

test("withTimeout propagates a rejection", async () => {
  await assert.rejects(withTimeout(Promise.reject(new Error("boom")), 1000), /boom/);
});

test("withTimeout rejects an invalid timeout", () => {
  assert.throws(() => withTimeout(Promise.resolve(), -1), /non-negative number/);
  assert.throws(() => withTimeout(Promise.resolve(), Number.NaN), /non-negative number/);
});
