import { exampleEvents } from "../../parts/time-grid/example-data";
import { makeEvent } from "../../testing";
import { Attendance, type Attendee, type CalendarEvent } from "../../types";

function person(id: string, name: string, attendance: Attendance = Attendance.Accepted): Attendee {
  return { id, name, attendance };
}

function onDay(id: string, title: string, start: string, end: string, overrides: Partial<CalendarEvent> = {}) {
  return makeEvent({ id, title, start: `2026-11-18T${start}:00-08:00`, end: `2026-11-18T${end}:00-08:00`, ...overrides });
}

const team = [person("me", "Me"), person("sam", "Sam Lee"), person("priya", "Priya Natarajan"), person("ari", "Ari Cohen")];

const focusDay = [
  onDay("standup", "Standup", "09:30", "09:45", {
    calendarId: "team",
    location: "https://meet.google.com/abc-defg-hij",
    attendees: team,
  }),
  onDay("focus", "Focus: day view polish", "10:00", "11:45", { calendarId: "personal" }),
  onDay("review", "Design review", "13:30", "15:00", {
    location: "https://acme.zoom.us/j/8812345",
    notes: "Walk through the new day view and the side panel.",
    attendees: [...team, person("noor", "Noor Haddad", Attendance.Tentative), person("lea", "Lea Martin", Attendance.Pending)],
  }),
  onDay("interview", "Candidate interview", "14:00", "15:00", {
    calendarId: "team",
    location: "Atlas room",
    attendees: [person("me", "Me"), person("kai", "Kai Brooks")],
  }),
  onDay("coffee", "Coffee with Priya", "15:30", "16:00", { calendarId: "personal", location: "Cafe Rosa" }),
];

export const dayExampleEvents: CalendarEvent[] = [...exampleEvents, ...focusDay];
