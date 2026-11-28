import { describe, expect, it } from "vitest";

import { occurrenceOf } from "../event";
import { daysRange } from "../range";
import { makeSettings } from "../testing";
import type { OccurrenceExpander } from "../types";
import { eventsInRange, viewCalendarDataOf } from "./view-events";

const range = daysRange("2026-11-16", 7, makeSettings({ timeZone: "UTC" }));

describe("eventsInRange", () => {
  it("keeps timed and all-day events that overlap the range", () => {
    const events = eventsInRange(
      [
        { id: "in", title: "In", start: "2026-11-18T09:00", end: "2026-11-18T10:00" },
        { id: "out", title: "Out", start: "2026-11-24T09:00", end: "2026-11-24T10:00" },
        { id: "day", title: "Day", start: "2026-11-22", end: "2026-11-23", allDay: true },
        { id: "before", title: "Before", start: "2026-11-15", end: "2026-11-16", allDay: true },
      ],
      range,
    );
    expect(events.map((event) => event.id)).toEqual(["in", "day"]);
  });

  it("expands repeating events and keeps the source id", () => {
    const repeatDaily: OccurrenceExpander = (events) =>
      events.flatMap((event) =>
        ["2026-11-10", "2026-11-17", "2026-11-19"].map((date) =>
          occurrenceOf({ ...event, id: `${event.id}@${date}`, seriesId: event.id, start: `${date}T09:00`, end: `${date}T10:00` }),
        ),
      );
    const events = eventsInRange(
      [{ id: "standup", title: "Standup", start: "2026-11-10T09:00", end: "2026-11-10T10:00" }],
      range,
      repeatDaily,
    );
    expect(events.map((event) => [event.id, event.start])).toEqual([
      ["standup", "2026-11-17T09:00:00Z"],
      ["standup", "2026-11-19T09:00:00Z"],
    ]);
  });
});

describe("viewCalendarDataOf", () => {
  const expand: OccurrenceExpander = (events) => events.map((event) => occurrenceOf(event));

  it("normalizes events and calendars and passes the expander through", () => {
    const data = viewCalendarDataOf(
      {
        events: [
          { id: "plain", title: "Plain", start: "2026-11-18T09:00", end: "2026-11-18T10:00" },
          { id: "team", title: "Team", start: "2026-11-18T11:00", end: "2026-11-18T12:00", calendarId: "team" },
        ],
        calendars: [{ id: "work", name: "Work" }, { id: "team", name: "Team" }],
      },
      "UTC",
      expand,
    );
    expect(data.events.map((event) => [event.id, event.calendarId])).toEqual([
      ["plain", "work"],
      ["team", "team"],
    ]);
    expect(data.calendars.map((calendar) => calendar.id)).toEqual(["work", "team"]);
    expect(data.expand).toBe(expand);
  });

  it("falls back to the default calendar", () => {
    const data = viewCalendarDataOf({ events: [] }, "UTC");
    expect(data.calendars).toHaveLength(1);
    expect(data.expand).toBeUndefined();
  });
});
