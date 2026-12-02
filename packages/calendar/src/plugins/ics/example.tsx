"use client";

import { ToastProvider } from "@cutecode/ui/components/toast";

import { Calendar, ViewKind, type CalendarEventInput } from "../../calendar";
import { IcsExampleState } from "./example-variants";
import { emptyFeed, sampleFeed } from "./fixtures";
import { ics } from "./index";

type IcsExampleProps = {
  variant?: IcsExampleState;
};

const feedUrlOf = (text: string) =>
  `data:text/calendar;charset=utf-8,${encodeURIComponent(text)}`;

const feedPlugins = {
  [IcsExampleState.Sample]: [
    ics({ id: "team", url: feedUrlOf(sampleFeed), calendar: "team" }),
  ],
  [IcsExampleState.Empty]: [
    ics({ id: "team", url: feedUrlOf(emptyFeed), calendar: "team" }),
  ],
  [IcsExampleState.Failed]: [
    ics({ id: "team", url: "/plugin-demo/missing-feed.ics", calendar: "team" }),
  ],
};

const calendars = [
  { id: "mine", name: "My calendar" },
  { id: "team", name: "Team feed", readOnly: true },
];

const events: CalendarEventInput[] = [
  {
    id: "focus",
    title: "Focus block",
    start: "2026-12-02T13:00",
    end: "2026-12-02T15:00",
    calendarId: "mine",
  },
  {
    id: "lunch",
    title: "Lunch with Ana",
    start: "2026-12-03T12:30",
    end: "2026-12-03T13:30",
    calendarId: "mine",
  },
];

function IcsExample({ variant = IcsExampleState.Sample }: IcsExampleProps) {
  return (
    <ToastProvider>
      <Calendar
        key={variant}
        calendars={calendars}
        defaultDate="2026-12-02"
        defaultView={ViewKind.Week}
        events={events}
        plugins={feedPlugins[variant]}
      />
    </ToastProvider>
  );
}

export { IcsExample };
