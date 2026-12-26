/**
 * Barriers these tests found that are not fixed yet.
 *
 * A listed barrier is reported on every run but does not fail it, so the pilot
 * can block new regressions without hiding old problems. When a barrier stops
 * reproducing, the test fails until its entry and wrapper are removed.
 *
 * Entry: `"barrier-id": { summary: "What is not announced", wcag: "4.1.3 Status Messages (AA)" }`.
 * `wcag` is a candidate mapping for a person to confirm, not a verdict.
 */
export const KNOWN_BARRIERS = {};

/**
 * Run an expectation that is known to fail.
 *
 * @param {string} id - Key in KNOWN_BARRIERS.
 * @param {(message: string) => void} report - Writes to the test output.
 * @param {() => unknown} expectation - Throws an assertion error while the barrier exists.
 */
export async function knownBarrier(id, report, expectation) {
  const barrier = KNOWN_BARRIERS[id];
  if (!barrier) throw new Error(`Unknown barrier: ${id}`);
  try {
    await expectation();
  } catch (error) {
    // Only a failed assertion is the barrier; a crash is a broken test.
    if (error?.code !== "ERR_ASSERTION") throw error;
    report(`KNOWN BARRIER ${id}: ${barrier.summary} Candidate: WCAG ${barrier.wcag}.`);
    return;
  }
  throw new Error(`${id} no longer reproduces. Remove it from known-barriers.mjs and assert it directly.`);
}
