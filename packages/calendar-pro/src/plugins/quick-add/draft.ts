import type { NewCalendarEvent } from "@cutecode/calendar/calendar";
import type { EventDraft } from "@cutecode/calendar/types";

export function eventOfDraft(draft: EventDraft, calendarId: string | undefined): NewCalendarEvent {
  return {
    title: draft.title,
    start: draft.start,
    end: draft.end,
    allDay: draft.allDay,
    calendarId,
    location: draft.location,
    description: draft.notes,
    rrule: draft.recurrence,
    resourceId: draft.resourceIds?.[0],
  };
}
