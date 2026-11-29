import type { NewEventSlot } from "../parts/quick-event/target";
import { changedTimesOf } from "../event";
import { dateOf, formatDateTime } from "../time";
import type { CalendarEvent, EventChange, EventOccurrence } from "../types";
import {
  calendarIdsOf,
  eventDefaults,
  fallbackEventData,
  occurrenceTimesOf,
  sourceIdOf,
  toEventData,
  type CalendarIds,
} from "./normalize-event";
import type {
  CalendarEventChange,
  CalendarEventData,
  CalendarEventInput,
  CalendarEventOccurrence,
  CalendarInput,
  CalendarSlot,
} from "./props";

export type EventLookup = {
  dataById: ReadonlyMap<string, CalendarEventData>;
  calendarIds: CalendarIds;
  timeZone: string;
};

const builtInCalendarIds: CalendarIds = { baseOf: new Map(), hasCalendars: false };

export function createLookup(inputs: CalendarEventInput[], timeZone: string, calendars?: CalendarInput[]): EventLookup {
  const dataById = new Map(inputs.map((input) => [input.id, toEventData(input, timeZone)]));
  return { dataById, calendarIds: calendarIdsOf(inputs, calendars), timeZone };
}

export function dataOfEvent(event: CalendarEvent, lookup: EventLookup): CalendarEventData {
  return lookup.dataById.get(sourceIdOf(event)) ?? fallbackEventData(event);
}

export function baseCalendarIdOf(calendarIds: CalendarIds, calendarId: string): string {
  return calendarIds.baseOf.get(calendarId) ?? calendarId;
}

export function publicCalendarIdOf(calendarIds: CalendarIds, calendarId: string | undefined): string | undefined {
  if (calendarId === undefined) {
    return undefined;
  }
  const baseId = baseCalendarIdOf(calendarIds, calendarId);
  const isBuiltIn = !calendarIds.hasCalendars && baseId === eventDefaults.calendar.id;
  return isBuiltIn ? undefined : baseId;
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

export function slotOutput(slot: NewEventSlot, timeZone: string, calendarIds = builtInCalendarIds): CalendarSlot {
  return {
    ...slotTimesOf(slot, timeZone),
    allDay: slot.allDay,
    calendarId: publicCalendarIdOf(calendarIds, slot.calendarId),
    resourceId: slot.resourceId,
  };
}

export function changeOutput(change: EventChange, previous: CalendarEventData, events: CalendarEvent[]): CalendarEventChange {
  const resourceId = change.resourceId ?? previous.resourceId;
  const event = { ...previous, ...changedTimesOf(events, change), resourceId };
  return { event, previous, originalStart: change.originalStart, scope: change.scope, source: change.source };
}
