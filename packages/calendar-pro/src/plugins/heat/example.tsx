"use client";

import {
  Calendar,
  CalendarStatusKind,
  type CalendarEventInput,
  type CalendarInput,
  type CalendarStatus,
} from "@cutecode/calendar/calendar";
import { pluginViewKeyOf } from "@cutecode/calendar/plugins";
import { eachDate, weekdayOf } from "@cutecode/calendar/time";
import {
  CalendarTone,
  Weekday,
  type PlainDate,
} from "@cutecode/calendar/types";
import { useState } from "react";

import { HeatExampleState } from "./example-variants";
import { HeatLook, heat, heatPluginId, heatViewIds } from "./index";

type HeatExampleProps = {
  variant?: HeatExampleState;
};

const exampleDate = "2026-11-18";

const exampleTimeZone = "America/Los_Angeles";

const exampleCalendars: CalendarInput[] = [
  { id: "work", name: "Work" },
  { id: "team", name: "Team", color: CalendarTone.Ink },
  { id: "personal", name: "Personal", color: CalendarTone.Grey },
];

const busyMonths = new Set([2, 9]);

const hours = ["09:00", "10:30", "13:00", "15:00", "16:30"];

function busyCount(date: PlainDate, index: number): number {
  const month = Number(date.slice(5, 7)) - 1;
  const weekday = weekdayOf(date);
  const isWeekend = weekday === Weekday.Saturday || weekday === Weekday.Sunday;
  const seed = (index * 31 + month * 17) % 11;
  const boost = busyMonths.has(month) ? 2 : 0;
  return Math.max(
    0,
    Math.min(hours.length, Math.round(seed / 3) + boost - (isWeekend ? 3 : 0)),
  );
}

function eventsOn(date: PlainDate, index: number): CalendarEventInput[] {
  return hours.slice(0, busyCount(date, index)).map((hour, slot) => ({
    id: `${date}-${slot}`,
    title: `Meeting ${slot + 1}`,
    calendarId: slot % 2 === 0 ? "work" : "team",
    start: `${date}T${hour}`,
    end: `${date}T${hour.slice(0, 2)}:45`,
  }));
}

const exampleEvents: CalendarEventInput[] = [
  ...eachDate({ start: "2026-01-01", end: "2027-01-01" }).flatMap(eventsOn),
  {
    id: "summer",
    title: "Summer trip",
    calendarId: "personal",
    start: "2026-07-06",
    end: "2026-07-11",
    allDay: true,
  },
];

const noEvents: CalendarEventInput[] = [];

const loadingStatus: CalendarStatus = { kind: CalendarStatusKind.Loading };

const exampleViews = {
  month: pluginViewKeyOf(heatPluginId, heatViewIds.month),
  year: pluginViewKeyOf(heatPluginId, heatViewIds.year),
};

function HeatExample({ variant = HeatExampleState.Count }: HeatExampleProps) {
  const look =
    variant === HeatExampleState.Heat ? HeatLook.Heat : HeatLook.Count;
  const [plugins] = useState(() => [heat({ look })]);
  const events = variant === HeatExampleState.Quiet ? noEvents : exampleEvents;

  return (
    <Calendar
      calendars={exampleCalendars}
      defaultDate={exampleDate}
      defaultView={
        variant === HeatExampleState.Year
          ? exampleViews.year
          : exampleViews.month
      }
      events={events}
      plugins={plugins}
      status={variant === HeatExampleState.Loading ? loadingStatus : undefined}
      timeZone={exampleTimeZone}
    />
  );
}

export { HeatExample };
