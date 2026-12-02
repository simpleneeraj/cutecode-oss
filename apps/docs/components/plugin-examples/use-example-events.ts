import type {
  CalendarEventChange,
  CalendarEventDelete,
  CalendarEventInput,
  NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import { useState } from "react";

export function useExampleEvents(initial: CalendarEventInput[]) {
  const [events, setEvents] = useState(initial);
  const onEventChange = ({ event }: CalendarEventChange) =>
    setEvents((current) =>
      current.map((item) => (item.id === event.id ? event : item)),
    );
  const onEventCreate = (event: NewCalendarEvent) =>
    setEvents((current) => [...current, { ...event, id: crypto.randomUUID() }]);
  const onEventDelete = ({ event }: CalendarEventDelete) =>
    setEvents((current) => current.filter((item) => item.id !== event.id));
  return { events, onEventChange, onEventCreate, onEventDelete };
}
