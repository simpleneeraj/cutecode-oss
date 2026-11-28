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
import type { OccurrenceExpander, ViewRange } from "../types";

export type ViewCalendarInput = {
  events: CalendarEventInput[];
  calendars?: CalendarInput[];
};

export function eventsInRange(inputs: CalendarEventInput[], range: ViewRange, expand?: OccurrenceExpander): CalendarEventData[] {
  const { timeZone } = range;
  const lookup = createLookup(inputs, timeZone);
  const primaryCalendarId = primaryCalendarIdOf(undefined);
  const events = inputs.map((input) => normalizeEvent(input, timeZone, primaryCalendarId));
  const context = { range: range.instants, dates: range.dates, timeZone };
  return occurrencesInRange(events, context, expand).map((occurrence) => ({
    ...dataOfEvent(occurrence.event, lookup),
    ...occurrenceTimesOf(occurrence, timeZone),
  }));
}

export function viewCalendarDataOf(input: ViewCalendarInput, timeZone: string, expand?: OccurrenceExpander): CalendarData {
  const primaryCalendarId = primaryCalendarIdOf(input.calendars);
  return {
    events: input.events.map((event) => normalizeEvent(event, timeZone, primaryCalendarId)),
    calendars: normalizeCalendars(baseCalendarsOf(input.calendars), input.events),
    expand,
  };
}
