"use client";

import {
  Calendar,
  ViewKind,
  getVisibleRange,
  type CalendarEventChange,
  type CalendarEventDelete,
  type NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";

import { fieldsOf, noEvents, type RangeQuery } from "../../live/events-client";
import { api } from "./generated-api";

export function ConvexCalendar() {
  const [range, setRange] = useState<RangeQuery>(() => getVisibleRange());
  const args = { start: range.startStr, end: range.endStr };
  const events = useQuery(api.events.list, args);
  const updateEvent = useMutation(api.events.update);
  const createEvent = useMutation(api.events.create);
  const removeEvent = useMutation(api.events.remove).withOptimisticUpdate(
    (localStore, { id }) => {
      const current = localStore.getQuery(api.events.list, args);
      if (current !== undefined) {
        localStore.setQuery(
          api.events.list,
          args,
          current.filter((event) => event.id !== id),
        );
      }
    },
  );

  return (
    <Calendar
      defaultView={ViewKind.Week}
      events={events ?? noEvents}
      loading={events === undefined}
      onEventChange={({ event }: CalendarEventChange) =>
        updateEvent({ id: event.id, ...fieldsOf(event) })
      }
      onEventCreate={(event: NewCalendarEvent) => createEvent(fieldsOf(event))}
      onEventDelete={({ event }: CalendarEventDelete) =>
        removeEvent({ id: event.id })
      }
      onRangeChange={setRange}
    />
  );
}
