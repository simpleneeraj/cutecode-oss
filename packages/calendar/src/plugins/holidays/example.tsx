"use client";

import { Calendar, ViewKind, type CalendarEventInput } from "../../calendar";
import { HolidayRegion } from "./data";
import { holidays } from "./index";

type HolidaysExampleProps = {
  variant?: HolidayRegion;
};

const regionMonths: Record<HolidayRegion, string> = {
  [HolidayRegion.UnitedStates]: "2026-11-02",
  [HolidayRegion.UnitedKingdom]: "2026-12-01",
  [HolidayRegion.Germany]: "2026-10-01",
};

const regionPlugins = {
  [HolidayRegion.UnitedStates]: [
    holidays({ region: HolidayRegion.UnitedStates }),
  ],
  [HolidayRegion.UnitedKingdom]: [
    holidays({ region: HolidayRegion.UnitedKingdom }),
  ],
  [HolidayRegion.Germany]: [holidays({ region: HolidayRegion.Germany })],
};

const events: CalendarEventInput[] = [
  {
    id: "planning",
    title: "Quarter planning",
    start: "2026-10-14T10:00",
    end: "2026-10-14T11:30",
  },
  {
    id: "review",
    title: "Design review",
    start: "2026-11-18T14:00",
    end: "2026-11-18T15:00",
  },
  {
    id: "party",
    title: "Year end party",
    start: "2026-12-18T18:00",
    end: "2026-12-18T21:00",
  },
];

function HolidaysExample({
  variant = HolidayRegion.UnitedStates,
}: HolidaysExampleProps) {
  return (
    <Calendar
      key={variant}
      defaultDate={regionMonths[variant]}
      defaultView={ViewKind.Month}
      events={events}
      plugins={regionPlugins[variant]}
    />
  );
}

export { HolidaysExample };
