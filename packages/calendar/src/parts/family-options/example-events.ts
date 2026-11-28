import type { CalendarEventInput, CalendarInput } from "../../calendar/props";
import type { Calendar, CalendarEvent } from "../../types";
import { monthEvents } from "../month-grid/example-data";
import { exampleCalendars } from "../time-grid/example-data";

function eventInputOf(event: CalendarEvent): CalendarEventInput {
  const { id, title, start, end, allDay, calendarId, location, notes, recurrence, attendees, status } = event;
  return { id, title, start, end, allDay, calendarId, location, description: notes, rrule: recurrence, attendees, status };
}

function calendarInputOf(calendar: Calendar): CalendarInput {
  const { id, name, tone, readOnly, visible } = calendar;
  return { id, name, color: tone, readOnly, visible };
}

export const familyExampleEvents: CalendarEventInput[] = monthEvents.map(eventInputOf);

export const familyExampleCalendars: CalendarInput[] = exampleCalendars.map(calendarInputOf);
