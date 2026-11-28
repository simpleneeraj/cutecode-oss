import type { CalendarEventInput, CalendarInput } from "../../../calendar/props";
import { testZones } from "../../../testing";
import { Attendance, CalendarTone } from "../../../types";
import { TaskGlyph, TaskPeriod, TaskStatus, type Task } from "../../task-agenda/task";
import { WidgetExampleState } from "./example-variants";
import type { WidgetProps } from "./props";

const calendars: CalendarInput[] = [
  { id: "work", name: "Work", color: CalendarTone.Accent },
  { id: "team", name: "Team", color: CalendarTone.Ink },
  { id: "personal", name: "Personal", color: CalendarTone.Grey },
];

function timed(
  id: string,
  title: string,
  start: string,
  end: string,
  overrides: Partial<CalendarEventInput> = {},
): CalendarEventInput {
  return { id, title, start: `${start}-08:00`, end: `${end}-08:00`, ...overrides };
}

const people = [
  { id: "ana", name: "Ana Novak", attendance: Attendance.Accepted, organizer: true },
  { id: "sam", name: "Sam Lee", attendance: Attendance.Accepted },
  { id: "mia", name: "Mia Rose", attendance: Attendance.Tentative },
];

const day = [
  timed("crit", "Design crit", "2026-11-18T10:00:00", "2026-11-18T11:00:00", {
    location: "Atlas",
    description: "Join at https://meet.google.com/abc-defg-hij",
    attendees: people,
  }),
  timed("sam", "1:1 with Sam", "2026-11-18T10:30:00", "2026-11-18T11:30:00", {
    calendarId: "team",
    location: "Borealis",
  }),
  timed("ship", "Ship review", "2026-11-18T15:00:00", "2026-11-18T16:00:00", {
    location: "Atlas",
    calendarId: "personal",
  }),
  timed("standup", "Standup", "2026-11-19T09:00:00", "2026-11-19T09:15:00", { calendarId: "team" }),
  timed("sync", "Design sync with the brand and product teams", "2026-11-19T11:00:00", "2026-11-19T11:45:00", {
    location: "https://us02web.zoom.us/j/8812345678",
  }),
  timed("planning", "Sprint planning", "2026-11-10T09:00:00", "2026-11-10T10:00:00"),
  timed("review", "Roadmap review", "2026-11-10T13:00:00", "2026-11-10T14:00:00", { calendarId: "team" }),
  timed("dinner", "Team dinner", "2026-11-10T19:00:00", "2026-11-10T21:00:00", { calendarId: "personal" }),
];

const rush = [
  timed("vendor", "Vendor call", "2026-11-18T12:00:00", "2026-11-18T12:30:00", {
    location: "https://teams.microsoft.com/l/meetup-join/vendor",
  }),
  timed("interview", "Interview", "2026-11-18T13:00:00", "2026-11-18T14:00:00", { calendarId: "team" }),
  timed("gym", "Gym", "2026-11-18T17:30:00", "2026-11-18T18:30:00", { calendarId: "personal" }),
  timed("retro", "Quarterly retro with the extended leadership group", "2026-11-19T14:00:00", "2026-11-19T15:00:00", {
    calendarId: "team",
  }),
];

function task(id: string, title: string, date: string, status: TaskStatus = TaskStatus.Todo): Task {
  return { id, title, date, status, time: "09:00", period: TaskPeriod.Workload, glyph: TaskGlyph.Notes };
}

const tasks = [
  task("reply", "Reply to Mia about the launch copy", "2026-11-18"),
  task("flights", "Book flights for the offsite in Lisbon next month", "2026-11-18"),
  task("coffee", "Make coffee and plan", "2026-11-18", TaskStatus.Done),
  task("demo", "Prepare the sprint demo", "2026-11-19"),
];

const rushTasks = [
  task("invoice", "Send the November invoice", "2026-11-18"),
  task("review-pr", "Review the calendar pull request", "2026-11-18"),
  task("notes", "Share notes from the vendor call", "2026-11-19"),
];

const options = {
  locale: "en-US",
  timeZone: testZones.losAngeles,
};

const nowFor: Record<WidgetExampleState, string> = {
  [WidgetExampleState.Ready]: "2026-11-18T09:40",
  [WidgetExampleState.DayDone]: "2026-11-18T19:00",
  [WidgetExampleState.Placeholder]: "2026-11-18T09:40",
  [WidgetExampleState.Busy]: "2026-11-18T09:40",
  [WidgetExampleState.Free]: "2026-11-18T09:40",
};

function eventsFor(state: WidgetExampleState): CalendarEventInput[] {
  if (state === WidgetExampleState.Free) {
    return [];
  }
  return state === WidgetExampleState.Busy ? [...day, ...rush] : day;
}

export function widgetExampleTasks(state: WidgetExampleState): Task[] {
  if (state === WidgetExampleState.Free) {
    return [];
  }
  if (state === WidgetExampleState.DayDone) {
    return tasks.map((item) => ({ ...item, status: TaskStatus.Done }));
  }
  return state === WidgetExampleState.Busy ? [...tasks, ...rushTasks] : tasks;
}

export function widgetExampleProps(state: WidgetExampleState): WidgetProps {
  return {
    ...options,
    events: eventsFor(state),
    calendars,
    now: nowFor[state],
    placeholder: state === WidgetExampleState.Placeholder,
  };
}
