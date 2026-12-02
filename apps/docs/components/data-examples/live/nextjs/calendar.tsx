"use client";

import {
  Calendar,
  CalendarStatusKind,
  getVisibleRange,
  type CalendarEventChange,
  type CalendarEventData,
  type CalendarEventDelete,
  type NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import { startTransition, useOptimistic, useState } from "react";
import useSWR from "swr";

import {
  eventsKeyOf,
  fetchEvents,
  fieldsOf,
  noEvents,
  type EventsKey,
  type RangeQuery,
} from "../events-client";
import { DataVariant, failureOfVariant } from "../example-variants";
import {
  createEventAction,
  deleteEventAction,
  updateEventAction,
} from "./actions";
import { nextjsCalendarSettings } from "./settings";

type NextjsCalendarExampleProps = {
  variant?: DataVariant;
};

function fetchRange([, startStr, endStr]: EventsKey) {
  return fetchEvents({ startStr, endStr });
}

function withoutEvent(
  events: CalendarEventData[],
  id: string,
): CalendarEventData[] {
  return events.filter((event) => event.id !== id);
}

function NextjsCalendarExample({
  variant = DataVariant.Works,
}: NextjsCalendarExampleProps) {
  const failure = failureOfVariant[variant];
  const [range, setRange] = useState<RangeQuery>(() =>
    getVisibleRange(nextjsCalendarSettings),
  );
  const {
    data = noEvents,
    error,
    isLoading,
    mutate,
  } = useSWR(eventsKeyOf(range), fetchRange, { keepPreviousData: true });
  const [events, removeOptimistic] = useOptimistic(data, withoutEvent);

  const saveChange = async ({ event }: CalendarEventChange) => {
    await updateEventAction(event.id, fieldsOf(event), failure);
    await mutate();
  };

  const addEvent = async (event: NewCalendarEvent) => {
    await createEventAction(fieldsOf(event), failure);
    await mutate();
  };

  const deleteEvent = ({ event }: CalendarEventDelete) => {
    startTransition(async () => {
      removeOptimistic(event.id);
      await deleteEventAction(event.id, failure).then(
        () => mutate(),
        () => undefined,
      );
    });
  };

  return (
    <Calendar
      defaultView={nextjsCalendarSettings.view}
      events={events}
      loading={isLoading}
      locale={nextjsCalendarSettings.locale}
      status={
        error === undefined
          ? undefined
          : { kind: CalendarStatusKind.Failed, onRetry: () => mutate() }
      }
      timeZone={nextjsCalendarSettings.timeZone}
      weekStartsOn={nextjsCalendarSettings.weekStartsOn}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={deleteEvent}
      onRangeChange={setRange}
    />
  );
}

export { NextjsCalendarExample };
