import type { CalendarEventInput } from "@cutecode/calendar/calendar";

export const pluginExampleDate = "2026-11-25";

export const pluginExampleEvents: CalendarEventInput[] = [
  {
    id: "run",
    title: "Team run by the river",
    start: "2026-11-23T07:30",
    end: "2026-11-23T08:30",
    meta: { outdoor: "true" },
  },
  {
    id: "review",
    title: "Design review",
    start: "2026-11-24T11:00",
    end: "2026-11-24T12:00",
    location: "Atlas",
  },
  {
    id: "picnic",
    title: "Lunch picnic",
    start: "2026-11-25T12:30",
    end: "2026-11-25T13:30",
    meta: { outdoor: "true" },
  },
  {
    id: "planning",
    title: "Quarter planning",
    start: "2026-11-27T14:00",
    end: "2026-11-27T15:30",
  },
  {
    id: "hike",
    title: "Weekend hike",
    start: "2026-11-28T09:00",
    end: "2026-11-28T12:00",
    meta: { outdoor: "true" },
  },
];
