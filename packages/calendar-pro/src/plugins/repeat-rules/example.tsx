"use client";

import {
  Calendar,
  ViewKind,
  type CalendarEventChange,
  type CalendarEventDelete,
  type CalendarEventInput,
  type CalendarInput,
  type NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import { CalendarTone, Frequency, Weekday } from "@cutecode/calendar/types";
import { useState } from "react";

import { repeatRules } from "./index";

const plugins = [repeatRules()];

const workWeek = [Weekday.Monday, Weekday.Tuesday, Weekday.Wednesday, Weekday.Thursday, Weekday.Friday];

const calendars: CalendarInput[] = [
  { id: "work", name: "Work" },
  { id: "team", name: "Team", color: CalendarTone.Ink },
  { id: "personal", name: "Personal", color: CalendarTone.Grey },
];

const initialEvents: CalendarEventInput[] = [
  {
    id: "standup",
    title: "Standup",
    calendarId: "team",
    start: "2026-11-16T09:30",
    end: "2026-11-16T09:45",
    rrule: { frequency: Frequency.Weekly, interval: 1, byWeekday: workWeek },
  },
  {
    id: "one-on-one",
    title: "One on one",
    start: "2026-11-17T15:00",
    end: "2026-11-17T15:30",
    rrule: { frequency: Frequency.Weekly, interval: 2, byWeekday: [Weekday.Tuesday] },
  },
  {
    id: "gym",
    title: "Gym",
    calendarId: "personal",
    start: "2026-11-16T18:00",
    end: "2026-11-16T19:00",
    rrule: { frequency: Frequency.Weekly, interval: 1, byWeekday: [Weekday.Monday, Weekday.Wednesday], count: 12 },
  },
  {
    id: "payroll",
    title: "Payroll",
    calendarId: "personal",
    start: "2026-11-20",
    end: "2026-11-21",
    allDay: true,
    rrule: { frequency: Frequency.Weekly, interval: 2, byWeekday: [Weekday.Friday] },
  },
  { id: "launch", title: "Launch review", start: "2026-11-19T11:00", end: "2026-11-19T12:00" },
];

function RepeatRulesExample() {
  const [events, setEvents] = useState(initialEvents);
  const saveChange = ({ event }: CalendarEventChange) =>
    setEvents((current) => current.map((item) => (item.id === event.id ? event : item)));
  const addEvent = (event: NewCalendarEvent) => setEvents((current) => [...current, { ...event, id: crypto.randomUUID() }]);
  const removeEvent = ({ event }: CalendarEventDelete) => setEvents((current) => current.filter((item) => item.id !== event.id));

  return (
    <Calendar
      calendars={calendars}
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

export { RepeatRulesExample };
