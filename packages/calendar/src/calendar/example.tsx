"use client";

import { useState } from "react";

import {
  Calendar,
  CalendarTone,
  EventFieldKind,
  ViewKind,
  type CalendarEventChange,
  type CalendarEventDelete,
  type CalendarEventInput,
  type CalendarInput,
  type DateInput,
  type EventField,
  type NewCalendarEvent,
  type VisibleRange,
} from "./index";
import { calendarExampleStyles } from "./style";

const exampleFields: EventField[] = [
  {
    name: "room",
    label: "Room",
    kind: EventFieldKind.Text,
    placeholder: "Add room",
  },
];

const styles = calendarExampleStyles();

function at(dayOffset: number, hour: number, minute = 0): Date {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);
  return date;
}

function createEvents(): CalendarEventInput[] {
  return [
    { id: "standup", title: "Standup", start: at(0, 9), end: at(0, 9, 15) },
    {
      id: "review",
      title: "Design review",
      start: at(1, 11),
      end: at(1, 12),
      location: "Atlas",
    },
    {
      id: "lunch",
      title: "Team lunch",
      start: at(2, 12, 30),
      end: at(2, 13, 30),
      meta: { room: "Cafe" },
    },
    {
      id: "focus",
      title: "Focus block",
      start: at(-1, 14),
      end: at(-1, 16),
      editable: false,
    },
  ];
}

const sidebarCalendars: CalendarInput[] = [
  { id: "work", name: "Work", color: CalendarTone.Accent },
  { id: "personal", name: "Personal", color: CalendarTone.Ink },
  {
    id: "holidays",
    name: "Holidays",
    color: CalendarTone.Grey,
    readOnly: true,
  },
];

function createSidebarEvents(): CalendarEventInput[] {
  return [
    ...createEvents().map((event) => ({ ...event, calendarId: "work" })),
    {
      id: "run",
      title: "Morning run",
      start: at(1, 7),
      end: at(1, 8),
      calendarId: "personal",
    },
    {
      id: "dinner",
      title: "Dinner with Sam",
      start: at(3, 19),
      end: at(3, 21),
      calendarId: "personal",
      location: "Lumen",
    },
    {
      id: "holiday",
      title: "Founders Day",
      start: at(4, 0),
      end: at(5, 0),
      allDay: true,
      calendarId: "holidays",
    },
  ];
}

const events = createEvents();

function useExampleEvents(create = createEvents) {
  const [items, setItems] = useState(create);
  const saveChange = ({ event }: CalendarEventChange) =>
    setItems((current) =>
      current.map((item) => (item.id === event.id ? event : item)),
    );
  const addEvent = (event: NewCalendarEvent) =>
    setItems((current) => [...current, { ...event, id: crypto.randomUUID() }]);
  const removeEvent = ({ event }: CalendarEventDelete) =>
    setItems((current) => current.filter((item) => item.id !== event.id));
  return { items, saveChange, addEvent, removeEvent };
}

function CalendarExample() {
  return <Calendar events={events} />;
}

function CalendarViewsExample() {
  const { items, saveChange, addEvent } = useExampleEvents();
  return (
    <Calendar
      defaultView={ViewKind.Week}
      events={items}
      onEventChange={saveChange}
      onEventCreate={addEvent}
    />
  );
}

function CalendarSidebarExample() {
  const { items, saveChange, addEvent } = useExampleEvents(createSidebarEvents);
  return (
    <Calendar
      calendars={sidebarCalendars}
      events={items}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      sidebar
    />
  );
}

function CalendarEditorExample() {
  const { items, saveChange, addEvent, removeEvent } = useExampleEvents();
  return (
    <Calendar
      eventFields={exampleFields}
      events={items}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={removeEvent}
    />
  );
}

const rangeFormatOptions = {
  day: "numeric",
  month: "long",
  year: "numeric",
} satisfies Intl.DateTimeFormatOptions;

function rangeLabelOf(range: VisibleRange | null) {
  const isEmpty = range === null;
  if (isEmpty) {
    return "";
  }
  const lastVisibleMoment = new Date(range.end.getTime() - 1);
  const format = new Intl.DateTimeFormat("en-GB", {
    ...rangeFormatOptions,
    timeZone: range.timeZone,
  });
  return `Showing ${format.formatRange(range.start, lastVisibleMoment)}`;
}

function CalendarControlledExample() {
  const { items, saveChange, addEvent, removeEvent } = useExampleEvents();
  const [date, setDate] = useState<DateInput>(() => new Date());
  const [view, setView] = useState(ViewKind.Week);
  const [range, setRange] = useState<VisibleRange | null>(null);

  return (
    <div className={styles.root()}>
      <p className={styles.range()}>{rangeLabelOf(range)}</p>
      <Calendar
        date={date}
        eventFields={exampleFields}
        events={items}
        onDateChange={setDate}
        onEventChange={saveChange}
        onEventCreate={addEvent}
        onEventDelete={removeEvent}
        onRangeChange={setRange}
        onViewChange={setView}
        view={view}
      />
    </div>
  );
}

export {
  CalendarControlledExample,
  CalendarEditorExample,
  CalendarExample,
  CalendarSidebarExample,
  CalendarViewsExample,
};
