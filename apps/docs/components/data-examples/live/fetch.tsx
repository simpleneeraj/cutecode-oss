"use client";

import {
  Calendar,
  CalendarStatusKind,
  ViewKind,
  type CalendarEventChange,
  type CalendarStatus,
  type CalendarEventData,
  type CalendarEventDelete,
  type NewCalendarEvent,
  type VisibleRange,
} from "@cutecode/calendar/calendar";
import { useRef, useState } from "react";

import {
  fetchEvents,
  noEvents,
  patchEvent,
  postEvent,
  removeEvent,
} from "./events-client";
import { DataVariant, failureOfVariant } from "./example-variants";

type FetchCalendarExampleProps = {
  variant?: DataVariant;
};

enum LoadKind {
  Loading = "loading",
  Ready = "ready",
  Failed = "failed",
}

type Load = {
  kind: LoadKind;
  events: CalendarEventData[];
};

function useRangeEvents() {
  const [load, setLoad] = useState<Load>({
    kind: LoadKind.Loading,
    events: noEvents,
  });
  const rangeRef = useRef<VisibleRange | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const latestRequestRef = useRef<Promise<void>>(Promise.resolve());

  const loadRange = async (
    range: VisibleRange,
    signal: AbortSignal,
  ): Promise<void> => {
    try {
      setLoad({
        kind: LoadKind.Ready,
        events: await fetchEvents(range, signal),
      });
    } catch {
      const isSuperseded = signal.aborted;
      if (isSuperseded) {
        return latestRequestRef.current;
      }
      setLoad((current) => ({ ...current, kind: LoadKind.Failed }));
    }
  };

  const fetchRange = (range: VisibleRange) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const request = loadRange(range, controller.signal);
    latestRequestRef.current = request;
    return request;
  };

  const changeRange = (range: VisibleRange) => {
    rangeRef.current = range;
    setLoad((current) => ({ ...current, kind: LoadKind.Loading }));
    fetchRange(range);
  };

  const refetch = async () => {
    const range = rangeRef.current;
    if (range !== null) {
      await fetchRange(range);
    }
  };

  return { load, changeRange, refetch };
}

function FetchCalendarExample({
  variant = DataVariant.Works,
}: FetchCalendarExampleProps) {
  const failure = failureOfVariant[variant];
  const { load, changeRange, refetch } = useRangeEvents();

  const saveChange = async (change: CalendarEventChange) => {
    await patchEvent(change, failure);
    await refetch();
  };

  const addEvent = async (event: NewCalendarEvent) => {
    await postEvent(event, failure);
    await refetch();
  };

  const deleteEvent = (deletion: CalendarEventDelete) => {
    removeEvent(deletion, failure).then(refetch, () => undefined);
  };

  const retry: CalendarStatus = {
    kind: CalendarStatusKind.Failed,
    onRetry: refetch,
  };

  return (
    <Calendar
      defaultView={ViewKind.Week}
      events={load.events}
      loading={load.kind === LoadKind.Loading}
      status={load.kind === LoadKind.Failed ? retry : undefined}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={deleteEvent}
      onRangeChange={changeRange}
    />
  );
}

export { FetchCalendarExample };
