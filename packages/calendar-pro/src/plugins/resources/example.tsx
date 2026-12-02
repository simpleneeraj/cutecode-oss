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
import { makeResource } from "@cutecode/calendar/testing";
import {
  CalendarTone,
  ResourceKind,
  type Resource,
} from "@cutecode/calendar/types";
import { useState } from "react";

import { resources } from "./index";

const exampleDate = "2026-11-18";

const exampleTimeZone = "America/Los_Angeles";

const bookableHours = { start: "07:00", end: "19:00" };

const exampleResources: Resource[] = [
  makeResource({ id: "atlas", name: "Atlas", capacity: 8, bookableHours }),
  makeResource({
    id: "borealis",
    name: "Borealis",
    capacity: 4,
    bookableHours,
  }),
  makeResource({
    id: "cove",
    name: "Cove",
    capacity: 12,
    bookableHours: { start: "09:00", end: "17:00" },
  }),
  makeResource({
    id: "projector",
    name: "Projector",
    kind: ResourceKind.Equipment,
    detail: "Shared, floor 2",
  }),
  makeResource({
    id: "sam",
    name: "Sam Rivera",
    kind: ResourceKind.Person,
    detail: "Design lead",
  }),
];

const exampleCalendars: CalendarInput[] = [
  { id: "work", name: "Work" },
  { id: "team", name: "Team", color: CalendarTone.Ink },
  {
    id: "facilities",
    name: "Facilities",
    color: CalendarTone.Grey,
    readOnly: true,
  },
];

type Booking = Pick<
  CalendarEventInput,
  "id" | "title" | "resourceId" | "calendarId"
>;

function booking(
  { id, title, resourceId, calendarId }: Booking,
  start: string,
  end: string,
): CalendarEventInput {
  return {
    id,
    title,
    resourceId,
    calendarId,
    start: `${exampleDate}T${start}`,
    end: `${exampleDate}T${end}`,
  };
}

const exampleEvents: CalendarEventInput[] = [
  booking(
    {
      id: "standup",
      title: "Standup",
      resourceId: "atlas",
      calendarId: "team",
    },
    "09:00",
    "09:30",
  ),
  booking(
    { id: "crit", title: "Design crit", resourceId: "sam" },
    "10:00",
    "11:00",
  ),
  booking(
    {
      id: "hiring",
      title: "Hiring sync",
      resourceId: "atlas",
      calendarId: "team",
    },
    "10:00",
    "11:30",
  ),
  booking(
    { id: "vendor", title: "Vendor call", resourceId: "atlas" },
    "10:15",
    "11:00",
  ),
  booking(
    {
      id: "review",
      title: "Brand review",
      resourceId: "atlas",
      calendarId: "team",
    },
    "10:30",
    "11:30",
  ),
  booking(
    { id: "intro", title: "Intro call", resourceId: "atlas" },
    "10:30",
    "11:00",
  ),
  booking(
    {
      id: "workshop",
      title: "Research workshop with the product, design and research leads",
      resourceId: "cove",
    },
    "13:00",
    "15:30",
  ),
  booking(
    { id: "demo", title: "Customer demo", resourceId: "borealis" },
    "14:00",
    "15:00",
  ),
  booking(
    {
      id: "service",
      title: "Projector service",
      resourceId: "projector",
      calendarId: "facilities",
    },
    "08:00",
    "09:00",
  ),
  booking(
    { id: "focus", title: "Focus time", resourceId: "sam", calendarId: "team" },
    "15:30",
    "17:00",
  ),
];

const plugins = [resources()];

const exampleViews = [ViewKind.Day, ViewKind.Week];

function ResourcesExample() {
  const [events, setEvents] = useState(exampleEvents);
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
      calendars={exampleCalendars}
      defaultDate={exampleDate}
      defaultView={ViewKind.Day}
      endTime="20:00"
      events={events}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={removeEvent}
      plugins={plugins}
      resources={exampleResources}
      startTime="07:00"
      timeZone={exampleTimeZone}
      views={exampleViews}
    />
  );
}

export { ResourcesExample };
