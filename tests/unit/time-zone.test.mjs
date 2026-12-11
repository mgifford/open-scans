import test from "node:test";
import assert from "node:assert/strict";

import {
  addLocalDays,
  formatLocalTimestamp,
  isValidTimeZone,
  localDate,
  localToInstant,
  localWeekday,
  zonedDateKey,
  zonedParts
} from "../../scanner/time-zone.mjs";

test("local midnights convert to the correct Toronto instant across DST", () => {
  assert.equal(localToInstant({ year: 2026, month: 12, day: 13 }).toISOString(), "2026-12-13T05:00:00.000Z");
  assert.equal(localToInstant({ year: 2026, month: 3, day: 8 }).toISOString(), "2026-03-08T05:00:00.000Z");
  assert.equal(localToInstant({ year: 2026, month: 11, day: 1 }).toISOString(), "2026-11-01T04:00:00.000Z");
});

test("zoned parts and local dates do not drift across an instant", () => {
  const instant = new Date("2026-12-13T05:00:00Z");
  assert.deepEqual(localDate(instant), { year: 2026, month: 12, day: 13 });
  assert.deepEqual(zonedParts(instant), {
    year: 2026, month: 12, day: 13, hour: 0, minute: 0, second: 0
  });
  assert.equal(zonedDateKey(instant), "2026-12-13");
  assert.equal(localWeekday({ year: 2026, month: 12, day: 13 }), 0);
  assert.deepEqual(addLocalDays({ year: 2026, month: 12, day: 31 }, 1), { year: 2027, month: 1, day: 1 });
});

test("timestamps are labelled in the requested zone", () => {
  assert.match(formatLocalTimestamp("2026-12-13T05:00:00Z"), /Dec 13, 2026.*12:00 a\.m\..*EST/);
  assert.match(formatLocalTimestamp("2026-11-01T04:00:00Z"), /Nov 1, 2026.*12:00 a\.m\..*EDT/);
  assert.equal(formatLocalTimestamp("not a date"), "unknown");
});

test("invalid IANA zones are rejected before scheduling", () => {
  assert.equal(isValidTimeZone("America/Toronto"), true);
  assert.equal(isValidTimeZone("Eastern Standard Time"), false);
  assert.throws(() => zonedParts(new Date(), "Not/AZone"), /Invalid time zone|timeZone/i);
});
