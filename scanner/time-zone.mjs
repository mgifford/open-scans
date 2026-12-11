/**
 * Time-zone arithmetic for the scheduler.
 *
 * Occurrences are local midnights ("Sunday" means Sunday in the maintainer's
 * zone), while deadlines and leases remain absolute instants. GitHub cron is
 * UTC, but that only decides when the dispatcher wakes up; it must not decide
 * what "Sunday" means.
 *
 * @module time-zone
 */

export const DEFAULT_TIME_ZONE = "America/Toronto";

export function isValidTimeZone(timeZone) {
  try {
    new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date());
    return true;
  } catch {
    return false;
  }
}

const PARTS_FORMATTERS = new Map();

function partsFormatter(timeZone) {
  let formatter = PARTS_FORMATTERS.get(timeZone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    });
    PARTS_FORMATTERS.set(timeZone, formatter);
  }
  return formatter;
}

/**
 * Calendar parts of an instant in a zone.
 * @param {Date|string} value
 * @param {string} timeZone
 */
export function zonedParts(value, timeZone = DEFAULT_TIME_ZONE) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) throw new TypeError(`Invalid date: ${value}`);
  const parts = {};
  for (const part of partsFormatter(timeZone).formatToParts(date)) {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
  }
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    second: parts.second
  };
}

/** `YYYY-MM-DD` in the zone. */
export function zonedDateKey(value, timeZone = DEFAULT_TIME_ZONE) {
  const p = zonedParts(value, timeZone);
  return `${String(p.year).padStart(4, "0")}-${String(p.month).padStart(2, "0")}-${String(p.day).padStart(2, "0")}`;
}

/** Local calendar date object, independent of instants. */
export function localDate(value, timeZone = DEFAULT_TIME_ZONE) {
  const p = zonedParts(value, timeZone);
  return { year: p.year, month: p.month, day: p.day };
}

/** Add days to a local calendar date (DST does not affect date labels). */
export function addLocalDays({ year, month, day }, days) {
  const date = new Date(Date.UTC(year, month - 1, day) + Number(days) * 86_400_000);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate()
  };
}

/** Weekday (0=Sunday) for a local calendar date. */
export function localWeekday({ year, month, day }) {
  return new Date(Date.UTC(year, month - 1, day)).getUTCDay();
}

export function compareLocalDates(a, b) {
  const left = Date.UTC(a.year, a.month - 1, a.day);
  const right = Date.UTC(b.year, b.month - 1, b.day);
  return left === right ? 0 : left < right ? -1 : 1;
}

/**
 * Convert a local wall-clock midnight to a UTC instant, adjusting for the
 * zone's offset on that date. Toronto DST changes at 02:00, so midnight always
 * exists there; the iteration also handles zones whose offset changes near
 * midnight by selecting the instant Intl resolves to.
 *
 * @param {{year: number, month: number, day: number, hour?: number, minute?: number}} local
 * @param {string} timeZone
 * @returns {Date}
 */
export function localToInstant(local, timeZone = DEFAULT_TIME_ZONE) {
  const target = {
    year: local.year,
    month: local.month,
    day: local.day,
    hour: local.hour ?? 0,
    minute: local.minute ?? 0
  };
  const targetUtc = Date.UTC(target.year, target.month - 1, target.day, target.hour, target.minute);

  function offsetAt(instant) {
    const p = zonedParts(instant, timeZone);
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - instant.getTime();
  }
  function matches(candidate) {
    const p = zonedParts(candidate, timeZone);
    return p.year === target.year &&
      p.month === target.month &&
      p.day === target.day &&
      p.hour === target.hour &&
      p.minute === target.minute;
  }

  // Offset changes at DST boundaries can make a naive subtraction oscillate.
  // Try the offsets in force before, at and after the target and pick the
  // candidate that actually formats to the requested wall time.
  const offsets = new Set([
    offsetAt(new Date(targetUtc - 86_400_000)),
    offsetAt(new Date(targetUtc)),
    offsetAt(new Date(targetUtc + 86_400_000))
  ]);
  for (const offset of offsets) {
    const candidate = new Date(targetUtc - offset);
    if (matches(candidate)) return candidate;
  }
  // A nonexistent local time (DST spring-forward gap) resolves to the first
  // instant after the gap.
  const fallbackOffset = offsetAt(new Date(targetUtc));
  return new Date(targetUtc - fallbackOffset);
}

/** Human-readable local timestamp, e.g. "Dec 13, 2026, 12:00 a.m. EST". */
export function formatLocalTimestamp(value, timeZone = DEFAULT_TIME_ZONE) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "unknown";
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short"
    }).format(date);
  } catch {
    return date.toISOString();
  }
}
