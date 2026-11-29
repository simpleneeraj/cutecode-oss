import { describe, expect, it } from "vitest";

import { testZones } from "../testing";
import { Attendance, CalendarTone, EventStatus, Frequency } from "../types";
import {
  baseCalendarsOf,
  eventDefaults,
  normalizeCalendars,
  normalizeEvent,
  pinnedNowOf,
  plainDateOrUndefined,
  primaryCalendarIdOf,
  recurrenceOf,
  toIsoString,
  toPlainDate,
} from "./normalize-event";

const zone = testZones.losAngeles;

describe("toIsoString", () => {
  it("reads Date, ISO strings and Temporal-like values", () => {
    expect(toIsoString(new Date(Date.UTC(2026, 10, 23, 17)))).toBe("2026-11-23T17:00:00.000Z");
    expect(toIsoString("2026-11-23T09:00")).toBe("2026-11-23T09:00");
    const zoned = { toString: () => "2026-11-23T09:00:00-08:00[America/Los_Angeles]" };
    expect(toIsoString(zoned)).toBe("2026-11-23T09:00:00-08:00");
  });

  it("turns an instant into the plain date of the zone", () => {
    expect(toPlainDate(new Date(Date.UTC(2026, 10, 23, 5)), zone)).toBe("2026-11-22");
    expect(toPlainDate("2026-11-23", zone)).toBe("2026-11-23");
  });

  it("keeps a missing date missing", () => {
    expect(plainDateOrUndefined(undefined, zone)).toBeUndefined();
    expect(plainDateOrUndefined("2026-11-23T09:00", zone)).toBe("2026-11-23");
  });

  it("passes a pinned now on as an ISO string and keeps no pin missing", () => {
    expect(pinnedNowOf(new Date(Date.UTC(2026, 10, 23, 17)))).toBe("2026-11-23T17:00:00.000Z");
    expect(pinnedNowOf(undefined)).toBeUndefined();
  });
});

describe("normalizeEvent", () => {
  it("fills the internal fields from the short input", () => {
    const event = normalizeEvent(
      { id: "1", title: "Standup", start: "2026-11-23T09:00", end: "2026-11-23T09:15" },
      { timeZone: zone, primaryCalendarId: "default" },
    );
    expect(event).toEqual({
      id: "1",
      calendarId: "default",
      title: "Standup",
      start: "2026-11-23T09:00",
      end: "2026-11-23T09:15",
      allDay: false,
      timeZone: zone,
      location: undefined,
      notes: undefined,
      resourceIds: undefined,
      attendees: undefined,
      recurrence: undefined,
      status: EventStatus.Confirmed,
      version: eventDefaults.version,
      updatedAt: eventDefaults.updatedAt,
    });
  });

  it("infers all day from plain dates and maps the optional fields", () => {
    const input = { id: "2", title: "Trip", start: "2026-11-20", end: "2026-11-23", description: "Pack", resourceId: "room" };
    expect(normalizeEvent(input, { timeZone: zone, primaryCalendarId: "work" })).toMatchObject({ allDay: true, notes: "Pack", resourceIds: ["room"] });
  });

  it("keys a colored event to a derived calendar", () => {
    const input = { id: "3", title: "Gym", start: "2026-11-23T07:00", end: "2026-11-23T08:00", color: CalendarTone.Ink };
    const event = normalizeEvent(input, { timeZone: zone, primaryCalendarId: "default" });
    const calendars = normalizeCalendars(baseCalendarsOf(undefined), [input]);
    expect(calendars.find((calendar) => calendar.id === event.calendarId)).toMatchObject({ tone: CalendarTone.Ink, readOnly: false });
  });

  it("files events without a calendar under the first calendar, or the default one", () => {
    const input = { id: "4", title: "Plan", start: "2026-11-23T09:00", end: "2026-11-23T10:00" };
    const listed = [{ id: "home", name: "Home" }];
    expect(normalizeEvent(input, { timeZone: zone, primaryCalendarId: primaryCalendarIdOf(listed) }).calendarId).toBe("home");
    expect(normalizeEvent(input, { timeZone: zone, primaryCalendarId: primaryCalendarIdOf(undefined) }).calendarId).toBe(eventDefaults.calendar.id);
    expect(baseCalendarsOf([])).toMatchObject([{ id: eventDefaults.calendar.id, tone: CalendarTone.Accent, visible: true }]);
  });

  it("maps attendees and status, and keeps confirmed as the default", () => {
    const attendees = [{ id: "ana", name: "Ana", attendance: Attendance.Accepted }];
    const input = { id: "5", title: "Crit", start: "2026-11-23T09:00", end: "2026-11-23T10:00", attendees, status: EventStatus.Cancelled };
    expect(normalizeEvent(input, { timeZone: zone, primaryCalendarId: "default" })).toMatchObject({ attendees, status: EventStatus.Cancelled });
  });

  it("parses a text rule only with a parser", () => {
    const input = { id: "6", title: "Gym", start: "2026-11-23T07:00", end: "2026-11-23T08:00", rrule: "FREQ=DAILY" };
    const daily = { frequency: Frequency.Daily, interval: 1 };
    expect(normalizeEvent(input, { timeZone: zone, primaryCalendarId: "default" }).recurrence).toBeUndefined();
    expect(normalizeEvent(input, { timeZone: zone, primaryCalendarId: "default", parseRule: () => daily }).recurrence).toEqual(daily);
    expect(recurrenceOf(daily, undefined)).toBe(daily);
  });
});
