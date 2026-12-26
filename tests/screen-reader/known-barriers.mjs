/**
 * Barriers these tests found that are not fixed yet.
 *
 * A listed barrier is reported on every run but does not fail it, so the pilot
 * can block new regressions without hiding old problems. When a barrier stops
 * reproducing, the test fails until its entry and wrapper are removed.
 *
 * `wcag` is a candidate mapping for a person to confirm, not a verdict.
 */
export const KNOWN_BARRIERS = {
  "submit-url-check-silent": {
    summary: "After URLs are entered, the accepted and rejected count appears on screen but is not announced. If every URL is rejected, the submit button is also disabled without explanation.",
    wcag: "4.1.3 Status Messages (AA)"
  },
  "submit-error-silent": {
    summary: "When submission fails, the error message appears on screen but is not announced, and focus does not move to it.",
    wcag: "4.1.3 Status Messages (AA)"
  },
  "submit-success-silent": {
    summary: "When submission succeeds, the message that GitHub is about to open is not announced.",
    wcag: "4.1.3 Status Messages (AA)"
  }
};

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
