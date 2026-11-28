"use client";

import { useMemo } from "react";

import {
  baseCalendarsOf,
  normalizeCalendars,
  normalizeEvent,
  primaryCalendarIdOf,
  type NormalizeContext,
} from "../../calendar/normalize-event";
import type { FlatEventsProps } from "./props";

export function useFlatEvents(
  { events: inputs, calendars: calendarInputs }: FlatEventsProps,
  timeZone: string,
  parseRule?: NormalizeContext["parseRule"],
) {
  const baseCalendars = useMemo(() => baseCalendarsOf(calendarInputs), [calendarInputs]);
  const calendars = useMemo(() => normalizeCalendars(baseCalendars, inputs), [baseCalendars, inputs]);
  const events = useMemo(() => {
    const context = { timeZone, primaryCalendarId: primaryCalendarIdOf(calendarInputs), parseRule };
    return inputs.map((input) => normalizeEvent(input, context));
  }, [inputs, calendarInputs, timeZone, parseRule]);
  return { events, calendars, baseCalendars };
}
