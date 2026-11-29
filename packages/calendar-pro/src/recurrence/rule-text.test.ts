import { makeEvent } from "@cutecode/calendar/testing";
import { dateOf, parseDateTime, startOfDay } from "@cutecode/calendar/time";
import { Frequency, OccurrenceKind, Weekday, type PlainDate } from "@cutecode/calendar/types";
import { describe, expect, it } from "vitest";

import { expandRecurrences } from "./expand";
import { recurrenceOfText, textOfRecurrence } from "./rule-text";

const kolkata = "Asia/Kolkata";

function kolkataDays(rule: string): PlainDate[] {
  const recurrence = recurrenceOfText(rule);
  const start = "2026-12-01T10:00:00+05:30";
  const event = makeEvent({ id: "daily", start, end: "2026-12-01T10:30:00+05:30", timeZone: kolkata, recurrence });
  const dates = { start: "2026-11-30", end: "2026-12-10" };
  const range = { start: startOfDay(dates.start, kolkata), end: startOfDay(dates.end, kolkata) };
  return expandRecurrences([event], { range, dates, timeZone: kolkata }).flatMap((occurrence) =>
    occurrence.kind === OccurrenceKind.Timed ? [dateOf(occurrence.start, kolkata)] : [],
  );
}

function roundTrip(text: string): string {
  const recurrence = recurrenceOfText(text);
  return recurrence === undefined ? "" : textOfRecurrence(recurrence);
}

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

  it("keeps EXDATE lines and UNTIL through a save", () => {
    const text = "RRULE:FREQ=DAILY;UNTIL=20261205T000000Z\nEXDATE:20261203T090000Z";
    expect(recurrenceOfText(text)).toMatchObject({ until: "2026-12-05T00:00:00Z", exceptionDates: ["2026-12-03T09:00:00Z"] });
    expect(roundTrip(text)).toBe("RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20261205T000000Z\nEXDATE:20261203T090000Z");
  });

  it("reads every EXDATE form", () => {
    const text = "FREQ=DAILY\nEXDATE;VALUE=DATE:20261203,20261204\nEXDATE;TZID=Europe/Berlin:20261205T090000\nexdate:20261206T090000";
    expect(recurrenceOfText(text)?.exceptionDates).toEqual(["2026-12-03", "2026-12-04", "2026-12-05T08:00:00Z", "2026-12-06T09:00:00"]);
    expect(roundTrip(text).split("\n").slice(1)).toEqual([
      "EXDATE;VALUE=DATE:20261203",
      "EXDATE;VALUE=DATE:20261204",
      "EXDATE:20261205T080000Z",
      "EXDATE:20261206T090000",
    ]);
  });

  it("reads a UTC UNTIL as an instant, not as wall clock time in the event zone", () => {
    expect(recurrenceOfText("FREQ=DAILY;UNTIL=20261204T075959Z")?.until).toBe("2026-12-04T07:59:59Z");
    expect(kolkataDays("FREQ=DAILY;UNTIL=20261204T075959Z")).toEqual(["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"]);
    expect(kolkataDays("FREQ=DAILY;UNTIL=20261205T000000Z")).toEqual(["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"]);
  });

  it("keeps date only and floating UNTIL values", () => {
    expect(recurrenceOfText("FREQ=DAILY;UNTIL=20261205")?.until).toBe("2026-12-05");
    expect(roundTrip("FREQ=DAILY;UNTIL=20261205")).toBe("RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20261205T235959Z");
    expect(roundTrip("FREQ=DAILY;UNTIL=20261205T100000")).toBe("RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20261205T100000");
  });

  it("keeps the instant of an UNTIL with an offset", () => {
    const until = "2026-12-04T13:29:59+05:30";
    const saved = recurrenceOfText(textOfRecurrence({ frequency: Frequency.Daily, interval: 1, until }))?.until ?? "";
    expect(parseDateTime(saved, "UTC")).toBe(parseDateTime(until, "UTC"));
  });
});
