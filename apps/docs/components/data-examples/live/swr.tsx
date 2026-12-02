"use client";

import {
  Calendar,
  CalendarStatusKind,
  ViewKind,
  type CalendarEventChange,
  type CalendarEventDelete,
  type NewCalendarEvent,
  type VisibleRange,
} from "@cutecode/calendar/calendar";
import { useState } from "react";
import useSWR from "swr";

import {
  eventsKeyOf,
  fetchEvents,
  noEvents,
  patchEvent,
  postEvent,
  removeEvent,
  type EventsKey,
} from "./events-client";
import { DataVariant, failureOfVariant } from "./example-variants";

type SwrCalendarExampleProps = {
  variant?: DataVariant;
};

function fetchRange([, startStr, endStr]: EventsKey) {
  return fetchEvents({ startStr, endStr });
}

function SwrCalendarExample({
  variant = DataVariant.Works,
}: SwrCalendarExampleProps) {
  const failure = failureOfVariant[variant];
  const [range, setRange] = useState<VisibleRange | null>(null);
  const key = range === null ? null : eventsKeyOf(range);
  const {
    data = noEvents,
    error,
    isLoading,
    mutate,
  } = useSWR(key, fetchRange, { keepPreviousData: true });
  const isFailed = error !== undefined;

  const saveChange = async (change: CalendarEventChange) => {
    await patchEvent(change, failure);
    await mutate();
  };

  const addEvent = async (event: NewCalendarEvent) => {
    await postEvent(event, failure);
    await mutate();
  };

  const deleteEvent = (deletion: CalendarEventDelete) => {
    mutate(() => removeEvent(deletion, failure).then(() => undefined), {
      optimisticData: (current = []) =>
        current.filter((event) => event.id !== deletion.event.id),
      rollbackOnError: true,
      populateCache: false,
      revalidate: true,
      throwOnError: false,
    });
  };

  return (
    <Calendar
      defaultView={ViewKind.Week}
      events={data}
      loading={isLoading}
      status={
        isFailed
          ? { kind: CalendarStatusKind.Failed, onRetry: () => mutate() }
          : undefined
      }
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={deleteEvent}
      onRangeChange={setRange}
    />
  );
}

export { SwrCalendarExample };
