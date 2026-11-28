import { dataOfEvent, createLookup } from "../calendar/lookup";
import { normalizeEvent, occurrenceTimesOf, primaryCalendarIdOf } from "../calendar/normalize-event";
import type { CalendarEventData, CalendarEventInput } from "../calendar/props";
import { occurrencesInRange } from "../event";
import type { OccurrenceExpander, ViewRange } from "../types";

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
