"use client";

import {
  Calendar,
  ViewKind,
  type CalendarEventChange,
  type CalendarEventDelete,
  type CalendarEventInput,
  type NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import { useState } from "react";

import { repeatRules } from "../repeat-rules";
import { quickAdd } from "./index";

const plugins = [quickAdd(), repeatRules()];

const initialEvents: CalendarEventInput[] = [
  {
    id: "standup",
    title: "Standup",
    start: "2026-11-18T09:30",
    end: "2026-11-18T09:45",
  },
  {
    id: "crit",
    title: "Design crit",
    start: "2026-11-19T13:00",
    end: "2026-11-19T14:00",
    location: "Atlas",
  },
];

function QuickAddExample() {
  const [events, setEvents] = useState(initialEvents);
  const saveChange = ({ event }: CalendarEventChange) =>
    setEvents((current) =>
      current.map((item) => (item.id === event.id ? event : item)),
    );
  const addEvent = (event: NewCalendarEvent) =>
    setEvents((current) => [...current, { ...event, id: crypto.randomUUID() }]);
  const removeEvent = ({ event }: CalendarEventDelete) =>
    setEvents((current) => current.filter((item) => item.id !== event.id));

  return (
    <Calendar
      defaultDate="2026-11-18"
      defaultView={ViewKind.Week}
      events={events}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={removeEvent}
      plugins={plugins}
      startTime="08:00"
    />
  );
}

export { QuickAddExample };
