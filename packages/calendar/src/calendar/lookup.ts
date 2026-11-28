import type { NewEventSlot } from "../parts/quick-event/target";
import { dateOf, formatDateTime } from "../time";
import type { CalendarEvent, EventChange, EventOccurrence } from "../types";
import { eventDefaults, fallbackEventData, occurrenceTimesOf, sourceIdOf, toEventData } from "./normalize-event";
import type {
  CalendarEventChange,
  CalendarEventData,
  CalendarEventInput,
  CalendarEventOccurrence,
  CalendarSlot,
} from "./props";

export type EventLookup = {
  dataById: ReadonlyMap<string, CalendarEventData>;
  timeZone: string;
};

export function createLookup(inputs: CalendarEventInput[], timeZone: string): EventLookup {
  return { dataById: new Map(inputs.map((input) => [input.id, toEventData(input, timeZone)])), timeZone };
}

export function dataOfEvent(event: CalendarEvent, lookup: EventLookup): CalendarEventData {
  return lookup.dataById.get(sourceIdOf(event)) ?? fallbackEventData(event);
}

export function baseCalendarIdOf(calendarId: string): string {
  return calendarId.split(eventDefaults.colorSeparator)[0] ?? calendarId;
}

export function publicCalendarIdOf(calendarId: string | undefined): string | undefined {
  const isDefault = calendarId === undefined || baseCalendarIdOf(calendarId) === eventDefaults.calendar.id;
  return isDefault ? undefined : baseCalendarIdOf(calendarId);
}

export function occurrenceOutput(occurrence: EventOccurrence, lookup: EventLookup): CalendarEventOccurrence {
  return { event: dataOfEvent(occurrence.event, lookup), ...occurrenceTimesOf(occurrence, lookup.timeZone) };
}

function slotTimesOf(slot: NewEventSlot, timeZone: string): Pick<CalendarSlot, "start" | "end"> {
  if (slot.allDay) {
    return { start: dateOf(slot.start, timeZone), end: dateOf(slot.end, timeZone) };
  }
  return { start: formatDateTime(slot.start, timeZone), end: formatDateTime(slot.end, timeZone) };
}

export function slotOutput(slot: NewEventSlot, timeZone: string): CalendarSlot {
  return {
    ...slotTimesOf(slot, timeZone),
    allDay: slot.allDay,
    calendarId: publicCalendarIdOf(slot.calendarId),
    resourceId: slot.resourceId,
  };
}

export function changeOutput(change: EventChange, previous: CalendarEventData): CalendarEventChange {
  const resourceId = change.resourceId ?? previous.resourceId;
  const event = { ...previous, start: change.start, end: change.end, allDay: change.allDay, resourceId };
  return { event, previous, originalStart: change.originalStart, scope: change.scope, source: change.source };
}
