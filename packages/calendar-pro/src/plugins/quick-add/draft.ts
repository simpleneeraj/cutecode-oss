import type { NewCalendarEvent } from "@cutecode/calendar/calendar";
import type { EventDraft } from "@cutecode/calendar/types";

export function eventOfDraft(draft: EventDraft): NewCalendarEvent {
  return {
    title: draft.title,
    start: draft.start,
    end: draft.end,
    allDay: draft.allDay,
    calendarId: draft.calendarId,
    location: draft.location,
    description: draft.notes,
    rrule: draft.recurrence,
    resourceId: draft.resourceIds?.[0],
    attendees: draft.attendees,
  };
}
