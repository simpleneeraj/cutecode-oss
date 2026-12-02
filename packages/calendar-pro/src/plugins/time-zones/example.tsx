"use client";

import {
  Calendar,
  ViewKind,
  type CalendarEventInput,
} from "@cutecode/calendar/calendar";
import { useState } from "react";

import { TimeZonesExampleState } from "./example-variants";
import { timeZones } from "./index";

type TimeZonesExampleProps = {
  variant?: TimeZonesExampleState;
};

const exampleZones = {
  calendar: "Pacific/Auckland",
  secondary: "America/Los_Angeles",
  clockChange: "Europe/London",
};

const exampleDates = {
  plain: "2026-11-18",
  londonFallBack: "2026-10-25",
};

const events: CalendarEventInput[] = [
  {
    id: "sync",
    title: "Sync with LA",
    start: "2026-11-18T08:00",
    end: "2026-11-18T09:00",
  },
  {
    id: "review",
    title: "Design review",
    start: "2026-11-19T13:00",
    end: "2026-11-19T14:00",
  },
];

function TimeZonesExample({
  variant = TimeZonesExampleState.Banner,
}: TimeZonesExampleProps) {
  const isClockChange = variant === TimeZonesExampleState.ClockChange;
  const [timeZone, setTimeZone] = useState(exampleZones.calendar);
  const [plugins] = useState(() => [
    timeZones({
      secondaryTimeZone: isClockChange
        ? exampleZones.clockChange
        : exampleZones.secondary,
      showBanner: variant === TimeZonesExampleState.Banner,
      onTimeZoneChange: setTimeZone,
    }),
  ]);

  return (
    <Calendar
      defaultDate={
        isClockChange ? exampleDates.londonFallBack : exampleDates.plain
      }
      defaultView={ViewKind.Week}
      events={events}
      plugins={plugins}
      startTime="06:00"
      timeZone={timeZone}
    />
  );
}

export { TimeZonesExample };
