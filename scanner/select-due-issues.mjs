/**
 * Select timed scan issues that are due on a given UTC day.
 *
 * The scheduler historically kept this logic inline in the workflow, so it was
 * not testable and a mistake in the day matching silently skipped scans. Keep
 * it in one module and pass `now` in tests.
 *
 * Supported prefixes:
 *   WEEKLY:    same UTC weekday as the issue's creation day
 *   MONTHLY:   first day of the month
 *   QUARTERLY: first day of January, April, July or October
 *   MONDAY: … SUNDAY: (singular or plural)
 */

const TIMED_PREFIX_RE = /^\s*#?\s*(WEEKLY|MONTHLY|QUARTERLY|MONDAYS?|TUESDAYS?|WEDNESDAYS?|THURSDAYS?|FRIDAYS?|SATURDAYS?|SUNDAYS?):/i;

export const WEEKDAY_BY_PREFIX = Object.freeze({
  MONDAY: 1,
  MONDAYS: 1,
  TUESDAY: 2,
  TUESDAYS: 2,
  WEDNESDAY: 3,
  WEDNESDAYS: 3,
  THURSDAY: 4,
  THURSDAYS: 4,
  FRIDAY: 5,
  FRIDAYS: 5,
  SATURDAY: 6,
  SATURDAYS: 6,
  SUNDAY: 0,
  SUNDAYS: 0
});

const QUARTER_START_MONTHS = new Set([0, 3, 6, 9]);

/**
 * @param {string} title
 * @returns {string|null} Upper-case prefix, or null when the title is not timed
 */
export function parseTimedPrefix(title) {
  const match = String(title ?? "").match(TIMED_PREFIX_RE);
  return match ? match[1].toUpperCase() : null;
}

/**
 * @param {string} prefix - Timed prefix such as SUNDAY or MONTHLY
 * @param {{createdAt?: string}} issue
 * @param {Date} [now]
 * @returns {boolean}
 */
export function isDueToday(prefix, issue, now = new Date()) {
  const day = now.getUTCDay();
  const date = now.getUTCDate();
  const month = now.getUTCMonth();

  if (prefix === "WEEKLY") {
    const created = new Date(issue?.createdAt ?? "");
    if (Number.isNaN(created.getTime())) return false;
    return day === created.getUTCDay();
  }
  if (prefix === "MONTHLY") {
    return date === 1;
  }
  if (prefix === "QUARTERLY") {
    return date === 1 && QUARTER_START_MONTHS.has(month);
  }
  const expected = WEEKDAY_BY_PREFIX[prefix];
  return expected !== undefined && day === expected;
}

function toDueIssue(issue, prefix) {
  return {
    number: issue.number,
    title: issue.title,
    body: issue.body ?? "",
    url: issue.url ?? issue.html_url ?? "",
    createdAt: issue.createdAt ?? issue.created_at ?? "",
    author: issue.author ?? { login: issue.user?.login ?? "unknown" },
    triggerType: prefix
  };
}

/**
 * Return the timed issues that are due today, or one manually requested issue.
 *
 * A manual issue number is an explicit override: it runs even when the issue's
 * weekday/date is not due. It must still be an open issue with a timed prefix,
 * otherwise the caller is told why nothing can run.
 *
 * @param {{issues?: object[], now?: Date, manualIssueNumber?: number|string|null}} options
 * @returns {object[]}
 */
export function selectDueIssues({ issues = [], now = new Date(), manualIssueNumber = null } = {}) {
  const timed = issues
    .filter((issue) => issue && !issue.pull_request)
    .map((issue) => ({ issue, prefix: parseTimedPrefix(issue.title) }))
    .filter(({ prefix }) => prefix);

  if (manualIssueNumber !== null && manualIssueNumber !== undefined && manualIssueNumber !== "") {
    const number = Number(manualIssueNumber);
    if (!Number.isInteger(number) || number <= 0) {
      throw new Error(`Invalid issue number: ${manualIssueNumber}`);
    }
    const found = timed.find(({ issue }) => Number(issue.number) === number);
    if (!found) {
      throw new Error(
        `Issue #${number} is not open or does not have a timed prefix (WEEKLY, MONTHLY, QUARTERLY, or a weekday).`
      );
    }
    return [toDueIssue(found.issue, found.prefix)];
  }

  return timed
    .filter(({ issue, prefix }) => isDueToday(prefix, issue, now))
    .map(({ issue, prefix }) => toDueIssue(issue, prefix));
}
