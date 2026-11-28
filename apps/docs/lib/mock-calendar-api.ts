import type { CalendarEventData } from "@cutecode/calendar/calendar";

import { MockFailure, type EventFields } from "./mock-calendar-input";

export type EventRange = {
  start: Date;
  end: Date;
};

export const mockLimits = {
  visitors: 200,
  eventsPerVisitor: 100,
  latencyMs: 400,
};

declare global {
  var calendarDemoVisitors: Map<string, CalendarEventData[]> | undefined;
}

const visitors = globalThis.calendarDemoVisitors ?? new Map<string, CalendarEventData[]>();
globalThis.calendarDemoVisitors = visitors;

const hourMs = 60 * 60 * 1000;

const seedPlan = [
  { title: "Standup", dayOffset: 0, hour: 9, hours: 0.25 },
  { title: "Design review", dayOffset: 1, hour: 11, hours: 1 },
  { title: "Team lunch", dayOffset: 2, hour: 12.5, hours: 1 },
  { title: "Focus block", dayOffset: -1, hour: 14, hours: 2 },
  { title: "Planning", dayOffset: 7, hour: 10, hours: 1 },
  { title: "Retro", dayOffset: -7, hour: 16, hours: 1 },
];

function atHour(now: Date, dayOffset: number, hour: number): Date {
  const date = new Date(now);
  date.setUTCDate(date.getUTCDate() + dayOffset);
  date.setUTCHours(0, 0, 0, 0);
  return new Date(date.getTime() + hour * hourMs);
}

export function seedEvents(now: Date): CalendarEventData[] {
  return seedPlan.map(({ title, dayOffset, hour, hours }, index) => {
    const start = atHour(now, dayOffset, hour);
    const end = new Date(start.getTime() + hours * hourMs);
    return { id: `seed-${index + 1}`, title, start: start.toISOString(), end: end.toISOString(), allDay: false };
  });
}

function eventsOf(visitorId: string): CalendarEventData[] {
  const existing = visitors.get(visitorId);
  if (existing !== undefined) {
    visitors.delete(visitorId);
    visitors.set(visitorId, existing);
    return existing;
  }
  const seeded = seedEvents(new Date());
  visitors.set(visitorId, seeded);
  const oldest = visitors.keys().next().value;
  const isOverCap = visitors.size > mockLimits.visitors && oldest !== undefined;
  if (isOverCap) {
    visitors.delete(oldest);
  }
  return seeded;
}

function overlaps(event: CalendarEventData, range: EventRange): boolean {
  return Date.parse(event.start) < range.end.getTime() && Date.parse(event.end) > range.start.getTime();
}

export function listEvents(visitorId: string | undefined, range: EventRange): CalendarEventData[] {
  const events = visitorId === undefined ? seedEvents(new Date()) : eventsOf(visitorId);
  return events.filter((event) => overlaps(event, range));
}

export function createEvent(visitorId: string, fields: EventFields): CalendarEventData | undefined {
  const events = eventsOf(visitorId);
  const isFull = events.length >= mockLimits.eventsPerVisitor;
  if (isFull) {
    return undefined;
  }
  const created = { id: crypto.randomUUID(), ...fields };
  visitors.set(visitorId, [...events, created]);
  return created;
}

export function updateEvent(visitorId: string, id: string, fields: EventFields): CalendarEventData | undefined {
  const events = eventsOf(visitorId);
  const existing = events.find((event) => event.id === id);
  if (existing === undefined) {
    return undefined;
  }
  const updated = { ...existing, ...fields };
  visitors.set(
    visitorId,
    events.map((event) => (event.id === id ? updated : event)),
  );
  return updated;
}

export function deleteEvent(visitorId: string, id: string): boolean {
  const events = eventsOf(visitorId);
  const remaining = events.filter((event) => event.id !== id);
  visitors.set(visitorId, remaining);
  return remaining.length < events.length;
}

export function failureOf(value: unknown): MockFailure {
  return Object.values(MockFailure).find((failure) => failure === value) ?? MockFailure.None;
}

export function waitForLatency(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, mockLimits.latencyMs));
}
