"use client";

import { useMemo } from "react";

import { baseCalendarsOf, normalizeCalendars, normalizeEvent, primaryCalendarIdOf } from "../../calendar/normalize-event";
import type { FlatEventsProps } from "./props";

export function useFlatEvents({ events: inputs, calendars: calendarInputs }: FlatEventsProps, timeZone: string) {
  const baseCalendars = useMemo(() => baseCalendarsOf(calendarInputs), [calendarInputs]);
  const calendars = useMemo(() => normalizeCalendars(baseCalendars, inputs), [baseCalendars, inputs]);
  const events = useMemo(() => {
    const primaryCalendarId = primaryCalendarIdOf(calendarInputs);
    return inputs.map((input) => normalizeEvent(input, timeZone, primaryCalendarId));
  }, [inputs, calendarInputs, timeZone]);
  return { events, calendars, baseCalendars };
}
