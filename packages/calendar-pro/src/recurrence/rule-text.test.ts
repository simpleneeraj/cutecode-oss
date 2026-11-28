import { Frequency, Weekday } from "@cutecode/calendar/types";
import { describe, expect, it } from "vitest";

import { recurrenceOfText, textOfRecurrence } from "./rule-text";

describe("rule text", () => {
  it("reads frequency, weekdays and count", () => {
    expect(recurrenceOfText("FREQ=WEEKLY;BYDAY=MO,WE;COUNT=5")).toMatchObject({
      frequency: Frequency.Weekly,
      interval: 1,
      byWeekday: [Weekday.Monday, Weekday.Wednesday],
      count: 5,
    });
  });

  it("reads an RRULE: prefix and skips DTSTART and EXDATE lines", () => {
    const text = "DTSTART:20261101T090000Z\nRRULE:FREQ=MONTHLY;INTERVAL=2;BYMONTHDAY=15\nEXDATE:20261215T090000Z";
    expect(recurrenceOfText(text)).toMatchObject({ frequency: Frequency.Monthly, interval: 2, byMonthDay: [15] });
  });

  it("reads UNTIL as a plain date at the end of the day", () => {
    expect(recurrenceOfText("FREQ=DAILY;UNTIL=20261231T235959Z")?.until).toBe("2026-12-31");
  });

  it("refuses rules it cannot show", () => {
    expect(recurrenceOfText("FREQ=DAILY;BYHOUR=9")).toBeUndefined();
    expect(recurrenceOfText("FREQ=HOURLY")).toBeUndefined();
    expect(recurrenceOfText("FREQ=MONTHLY;BYDAY=-1FR")).toBeUndefined();
    expect(recurrenceOfText("not a rule")).toBeUndefined();
  });

  it("round trips through text", () => {
    const recurrence = {
      frequency: Frequency.Weekly,
      interval: 2,
      byWeekday: [Weekday.Tuesday, Weekday.Thursday],
      until: "2027-03-01",
      weekStartsOn: Weekday.Monday,
    };
    const text = textOfRecurrence(recurrence);
    expect(text.startsWith("RRULE:FREQ=WEEKLY")).toBe(true);
    expect(recurrenceOfText(text)).toMatchObject(recurrence);
  });
});
