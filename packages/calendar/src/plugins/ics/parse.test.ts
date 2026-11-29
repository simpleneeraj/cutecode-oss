import { describe, expect, it } from "vitest";

import type { VisibleRange } from "../../calendar/props";
import { ViewKind } from "../../types";
import { emptyFeed, sampleFeed } from "./fixtures";
import { parseIcs } from "./parse";

function weekOf(start: string, end: string, timeZone = "UTC"): VisibleRange {
  return { start: new Date(start), end: new Date(end), startStr: start, endStr: end, view: ViewKind.Week, timeZone };
}

function feedOf(...events: string[][]): string {
  const rows = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//cutecode//test//EN"];
  for (const event of events) {
    rows.push("BEGIN:VEVENT", ...event, "END:VEVENT");
  }
  return `${[...rows, "END:VCALENDAR"].join("\r\n")}\r\n`;
}

const novemberWeek = weekOf("2026-11-09T00:00:00Z", "2026-11-16T00:00:00Z");

const offsiteWeek = weekOf("2026-11-30T00:00:00Z", "2026-12-07T00:00:00Z");

describe("parseIcs", () => {
  it("expands weekly rules inside the range only", () => {
    const syncs = parseIcs(sampleFeed, offsiteWeek).filter((event) => event.title === "Team sync");
    expect(syncs).toHaveLength(2);
    expect(syncs.map((event) => event.id)).toEqual(["team-sync@2026-11-30T10:00:00", "team-sync@2026-12-02T10:00:00"]);
  });

  it("reads TZID times as instants", () => {
    const first = parseIcs(sampleFeed, offsiteWeek).find((event) => event.title === "Team sync");
    expect(first?.start).toEqual(new Date("2026-11-30T15:00:00Z"));
    expect(first?.location).toBe("Studio");
  });

  it("keeps all-day events as plain dates", () => {
    const offsite = parseIcs(sampleFeed, offsiteWeek).find((event) => event.id === "offsite");
    expect(offsite).toMatchObject({ start: "2026-12-03", end: "2026-12-05", allDay: true });
  });

  it("returns nothing for an empty feed or a quiet range", () => {
    expect(parseIcs(emptyFeed, offsiteWeek)).toEqual([]);
    expect(parseIcs(sampleFeed, weekOf("2025-01-01T00:00:00Z", "2025-01-08T00:00:00Z"))).toEqual([]);
  });

  it("keeps an exception moved into the range from a slot outside it", () => {
    const master = ["UID:weekly", "SUMMARY:Weekly", "DTSTART:20261102T090000Z", "DTEND:20261102T100000Z", "RRULE:FREQ=WEEKLY"];
    const moved = ["UID:weekly", "SUMMARY:Moved earlier", "RECURRENCE-ID:20261116T090000Z", "DTSTART:20261112T090000Z", "DTEND:20261112T100000Z"];
    const events = parseIcs(feedOf(master, moved), novemberWeek);
    expect(events.map((event) => event.title)).toEqual(["Weekly", "Moved earlier"]);
    expect(events[1]).toMatchObject({ id: "weekly@2026-11-16T09:00:00Z", start: new Date("2026-11-12T09:00:00Z") });
  });

  it("does not repeat an exception the series already placed", () => {
    const master = ["UID:weekly", "SUMMARY:Weekly", "DTSTART:20261102T090000Z", "DTEND:20261102T100000Z", "RRULE:FREQ=WEEKLY"];
    const moved = ["UID:weekly", "SUMMARY:Moved later", "RECURRENCE-ID:20261109T090000Z", "DTSTART:20261110T090000Z", "DTEND:20261110T100000Z"];
    expect(parseIcs(feedOf(master, moved), novemberWeek).map((event) => event.title)).toEqual(["Moved later"]);
  });

  it("reads a TZID without a VTIMEZONE block in that zone", () => {
    const berlin = ["UID:berlin", "SUMMARY:Berlin", "DTSTART;TZID=Europe/Berlin:20261110T090000", "DTEND;TZID=Europe/Berlin:20261110T100000"];
    const [event] = parseIcs(feedOf(berlin), novemberWeek);
    expect(event).toMatchObject({ start: new Date("2026-11-10T08:00:00Z"), end: new Date("2026-11-10T09:00:00Z") });
  });

  it("reads floating times in the range zone", () => {
    const floating = ["UID:floating", "SUMMARY:Floating", "DTSTART:20261110T090000", "DTEND:20261110T100000"];
    const [event] = parseIcs(feedOf(floating), weekOf("2026-11-09T00:00:00Z", "2026-11-16T00:00:00Z", "Asia/Kolkata"));
    expect(event?.start).toEqual(new Date("2026-11-10T03:30:00Z"));
  });
});
