import { dataOfEvent, createLookup } from "../calendar/lookup";
import {
  baseCalendarsOf,
  normalizeCalendars,
  normalizeEvent,
  occurrenceTimesOf,
  primaryCalendarIdOf,
} from "../calendar/normalize-event";
import type { CalendarEventData, CalendarEventInput, CalendarInput } from "../calendar/props";
import { occurrencesInRange } from "../event";
import type { CalendarData } from "../parts/time-grid/props";
import type { ViewRange } from "../types";
import type { RuntimeEngine } from "./runtime-context";

export type ViewCalendarInput = {
  events: CalendarEventInput[];
  calendars?: CalendarInput[];
};

export type ViewEngine = Pick<RuntimeEngine, "expand" | "rule">;

export function eventsInRange(inputs: CalendarEventInput[], range: ViewRange, engine: ViewEngine = {}): CalendarEventData[] {
  const { timeZone } = range;
  const lookup = createLookup(inputs, timeZone);
  const normalize = { timeZone, primaryCalendarId: primaryCalendarIdOf(undefined), parseRule: engine.rule?.parse };
  const events = inputs.map((input) => normalizeEvent(input, normalize));
  const context = { range: range.instants, dates: range.dates, timeZone };
  return occurrencesInRange(events, context, engine.expand).map((occurrence) => ({
    ...dataOfEvent(occurrence.event, lookup),
    ...occurrenceTimesOf(occurrence, timeZone),
  }));
}

export function viewCalendarDataOf(input: ViewCalendarInput, timeZone: string, engine: ViewEngine = {}): CalendarData {
  const normalize = { timeZone, primaryCalendarId: primaryCalendarIdOf(input.calendars), parseRule: engine.rule?.parse };
  return {
    events: input.events.map((event) => normalizeEvent(event, normalize)),
    calendars: normalizeCalendars(baseCalendarsOf(input.calendars), input.events),
    expand: engine.expand,
  };
}
