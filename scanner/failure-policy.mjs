/**
 * Which native Equal Access rows Open Scans counts as failures.
 *
 * Until this policy was recorded, potential violations and manual checks were
 * counted as failures. They are now review items. The policy is stored on every
 * Equal Access result so a change in counting is never read as a change in the
 * page: comparisons leave Equal Access out when the two sides used different
 * policies.
 *
 * @module failure-policy
 */
export const EQUAL_ACCESS_FAILURE_POLICY = "review-items-separate/1";
const UNRECORDED_POLICY = "unrecorded";

export const COUNTING_CHANGE_NOTE =
  "Equal Access was left out of this comparison: potential violations and manual checks were counted as failures in one scan and as review items in the other";

function policyOf(equalAccess) {
  if (!equalAccess || equalAccess.executed !== true || equalAccess.error) return null;
  return equalAccess.failurePolicy ?? UNRECORDED_POLICY;
}

/** One policy for the whole report, "mixed" when a resumed scan combined two,
 * or null when no page has an Equal Access result. */
export function equalAccessPolicy(report) {
  const policies = new Set((report?.results ?? []).map((result) => policyOf(result?.equalAccess)).filter(Boolean));
  if (policies.size === 0) return null;
  return policies.size === 1 ? [...policies][0] : "mixed";
}

function differs(left, right) {
  if (!left || !right) return false;
  return left !== right || left === "mixed";
}

/** Whether two reports counted Equal Access failures differently. */
export function equalAccessCountingChanged(previous, current) {
  return differs(equalAccessPolicy(previous), equalAccessPolicy(current));
}

/** Same question when only the recorded policies are at hand. */
export function failurePolicyDiffers(previousPolicy, currentPolicy) {
  return differs(previousPolicy, currentPolicy);
}

/** Review items across a report, grouped by rule, most frequent first. */
export function groupReviewItems(results = []) {
  const groups = new Map();
  for (const result of results ?? []) {
    const url = result?.finalUrl ?? result?.submittedUrl ?? null;
    for (const item of result?.equalAccess?.reviewItems ?? []) {
      const group = groups.get(item.rule) ?? { rule: item.rule, message: item.message ?? null, count: 0, pages: new Set() };
      group.count += 1;
      // Keep the wording only while it describes every item in the group.
      if (group.message !== (item.message ?? null)) group.message = null;
      if (url) group.pages.add(url);
      groups.set(item.rule, group);
    }
  }
  return [...groups.values()]
    .map((group) => ({ ...group, pages: [...group.pages] }))
    .sort((a, b) => b.count - a.count || a.rule.localeCompare(b.rule));
}
