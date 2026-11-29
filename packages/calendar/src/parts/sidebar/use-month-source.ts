"use client";

import { useState } from "react";

import { visibleOccurrences } from "../../layout/visible";
import { dateOf, startOfDay } from "../../time";
import type { DateRange, Instant, PlainDate, ViewSettings } from "../../types";
import { countByDate } from "../month-grid/model";
import type { CalendarData } from "../time-grid/props";
import { createExpandRange } from "../time-grid/use-time-grid-model";

export type ShownEvents = {
  data: CalendarData;
  hiddenCalendarIds: string[];
  settings: ViewSettings;
  isLoading: boolean;
};

export function useMonthSource(shown: ShownEvents, now: Instant | null) {
  const [expandMonth] = useState(createExpandRange);
  const { data, hiddenCalendarIds, settings } = shown;
  const { timeZone } = settings;

  const countsIn = (dates: DateRange): Map<PlainDate, number> => {
    const range = { start: startOfDay(dates.start, timeZone), end: startOfDay(dates.end, timeZone) };
    const key = { ...range, firstDate: dates.start, endDate: dates.end, timeZone };
    const occurrences = visibleOccurrences(expandMonth(data.events, data.expand, key), hiddenCalendarIds);
    return countByDate(occurrences, dates, timeZone);
  };

  return {
    countsIn,
    busyIn: (dates: DateRange) => new Set(countsIn(dates).keys()),
    today: now === null ? null : dateOf(now, timeZone),
    isLoading: shown.isLoading,
  };
}
