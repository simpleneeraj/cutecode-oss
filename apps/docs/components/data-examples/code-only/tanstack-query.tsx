"use client";

import {
  Calendar,
  ViewKind,
  getVisibleRange,
  type CalendarEventChange,
  type CalendarEventData,
  type CalendarEventDelete,
  type NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState } from "react";

import {
  CacheKey,
  eventsKeyOf,
  fetchEvents,
  noEvents,
  patchEvent,
  postEvent,
  removeEvent,
  type RangeQuery,
} from "../live/events-client";

function withoutEvent(
  events: CalendarEventData[] | undefined,
  id: string,
): CalendarEventData[] {
  return (events ?? noEvents).filter((event) => event.id !== id);
}

export function TanstackQueryCalendar() {
  const queryClient = useQueryClient();
  const [range, setRange] = useState<RangeQuery>(() => getVisibleRange());
  const queryKey = eventsKeyOf(range);
  const {
    data = noEvents,
    isPending,
    isPlaceholderData,
  } = useQuery({
    queryKey,
    queryFn: ({ signal }) => fetchEvents(range, signal),
    placeholderData: keepPreviousData,
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: [CacheKey.Events] });

  const change = useMutation({
    mutationFn: (update: CalendarEventChange) => patchEvent(update),
    onSettled: invalidate,
  });
  const create = useMutation({
    mutationFn: (event: NewCalendarEvent) => postEvent(event),
    onSettled: invalidate,
  });
  const remove = useMutation({
    mutationFn: (deletion: CalendarEventDelete) => removeEvent(deletion),
    onMutate: async (deletion) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<CalendarEventData[]>(queryKey);
      queryClient.setQueryData<CalendarEventData[]>(queryKey, (current) =>
        withoutEvent(current, deletion.event.id),
      );
      return { previous, queryKey };
    },
    onError: (_error, _deletion, snapshot) => {
      if (snapshot === undefined) {
        return;
      }
      queryClient.setQueryData(snapshot.queryKey, snapshot.previous);
    },
    onSettled: invalidate,
  });

  return (
    <Calendar
      defaultView={ViewKind.Week}
      events={data}
      loading={isPending || isPlaceholderData}
      onEventChange={change.mutateAsync}
      onEventCreate={create.mutateAsync}
      onEventDelete={remove.mutate}
      onRangeChange={setRange}
    />
  );
}
