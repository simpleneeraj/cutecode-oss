import { dateOf, formatDateTime, isPlainDate, parseDateTime } from "../time";
import {
  CalendarTone,
  DragKind,
  EventStatus,
  OccurrenceKind,
  RefusalReason,
  VerdictKind,
  type Calendar,
  type CalendarEvent,
  type DropConstraint,
  type EventOccurrence,
  type IsoDateTime,
  type PlainDate,
  type Recurrence,
} from "../types";
import type { RuleText } from "../plugins/types";
import type { CalendarEventData, CalendarEventInput, CalendarEventOccurrence, CalendarInput, DateInput } from "./props";

type EventTimes = Pick<CalendarEvent, "start" | "end" | "allDay">;

export type NormalizeContext = {
  timeZone: string;
  primaryCalendarId: string;
  parseRule?: RuleText["parse"];
};

const zoneAnnotationPattern = /\[[^\]]*\]$/;

export const eventDefaults = {
  calendar: { id: "default", name: "Calendar" },
  version: 1,
  updatedAt: "1970-01-01T00:00:00.000Z",
  colorSeparator: "~",
};

export function toIsoString(value: DateInput): string {
  if (value instanceof Date) {
    return value.toISOString();
  }
  return value.toString().replace(zoneAnnotationPattern, "");
}

export function pinnedNowOf(now: DateInput | undefined): IsoDateTime | undefined {
  return now === undefined ? undefined : toIsoString(now);
}

export function toPlainDate(value: DateInput, timeZone: string): PlainDate {
  const text = toIsoString(value);
  if (isPlainDate(text)) {
    return text;
  }
  return dateOf(parseDateTime(text, timeZone), timeZone);
}

export function plainDateOrUndefined(value: DateInput | undefined, timeZone: string): PlainDate | undefined {
  return value === undefined ? undefined : toPlainDate(value, timeZone);
}

export function toDateTime(text: string): string {
  if (isPlainDate(text)) {
    return `${text}T00:00`;
  }
  return text;
}

export function eventTimesOf(input: CalendarEventInput, timeZone: string): EventTimes {
  const start = toIsoString(input.start);
  const end = toIsoString(input.end);
  const allDay = input.allDay ?? isPlainDate(start);
  if (allDay) {
    return { start: toPlainDate(start, timeZone), end: toPlainDate(end, timeZone), allDay };
  }
  return { start: toDateTime(start), end: toDateTime(end), allDay };
}

export function primaryCalendarIdOf(calendars: CalendarInput[] | undefined): string {
  return calendars?.[0]?.id ?? eventDefaults.calendar.id;
}

function calendarKeyOf(calendarId: string, color: CalendarTone | undefined): string {
  if (color === undefined) {
    return calendarId;
  }
  return `${calendarId}${eventDefaults.colorSeparator}${color}`;
}

export type CalendarIds = {
  baseOf: ReadonlyMap<string, string>;
  hasCalendars: boolean;
};

export function calendarIdsOf(events: CalendarEventInput[], calendars: CalendarInput[] | undefined): CalendarIds {
  const primaryId = primaryCalendarIdOf(calendars);
  const baseOf = new Map<string, string>();
  for (const event of events) {
    const calendarId = event.calendarId ?? primaryId;
    baseOf.set(calendarKeyOf(calendarId, event.color), calendarId);
  }
  return { baseOf, hasCalendars: calendars !== undefined && calendars.length > 0 };
}

export function recurrenceOf(rule: CalendarEventInput["rrule"], parseRule: NormalizeContext["parseRule"]): Recurrence | undefined {
  if (typeof rule !== "string") {
    return rule;
  }
  return parseRule?.(rule);
}

export function normalizeEvent(input: CalendarEventInput, context: NormalizeContext): CalendarEvent {
  const { timeZone } = context;
  return {
    id: input.id,
    calendarId: calendarKeyOf(input.calendarId ?? context.primaryCalendarId, input.color),
    title: input.title,
    ...eventTimesOf(input, timeZone),
    timeZone,
    location: input.location,
    notes: input.description,
    resourceIds: input.resourceId === undefined ? undefined : [input.resourceId],
    attendees: input.attendees,
    recurrence: recurrenceOf(input.rrule, context.parseRule),
    status: input.status ?? EventStatus.Confirmed,
    version: eventDefaults.version,
    updatedAt: eventDefaults.updatedAt,
  };
}

function toCalendar(input: CalendarInput): Calendar {
  return {
    id: input.id,
    name: input.name,
    tone: input.color ?? CalendarTone.Accent,
    readOnly: input.readOnly ?? false,
    visible: input.visible ?? true,
  };
}

function colorCalendarsOf(events: CalendarEventInput[], calendars: Calendar[]): Calendar[] {
  const primary = calendars[0] ?? toCalendar(eventDefaults.calendar);
  const colored = new Map<string, Calendar>();
  for (const event of events) {
    const calendarId = event.calendarId ?? primary.id;
    const key = calendarKeyOf(calendarId, event.color);
    const base = calendars.find((calendar) => calendar.id === calendarId) ?? primary;
    const isDerived = event.color !== undefined && !colored.has(key);
    if (isDerived) {
      colored.set(key, { ...base, id: key, tone: event.color ?? base.tone });
    }
  }
  return [...colored.values()];
}

export function baseCalendarsOf(inputs: CalendarInput[] | undefined): Calendar[] {
  const hasCalendars = inputs !== undefined && inputs.length > 0;
  return hasCalendars ? inputs.map(toCalendar) : [toCalendar(eventDefaults.calendar)];
}

export function normalizeCalendars(calendars: Calendar[], events: CalendarEventInput[]): Calendar[] {
  return [...calendars, ...colorCalendarsOf(events, calendars)];
}

export function toEventData(input: CalendarEventInput, timeZone: string): CalendarEventData {
  return { ...input, ...eventTimesOf(input, timeZone) };
}

export function fallbackEventData(event: CalendarEvent): CalendarEventData {
  const { id, title, start, end, allDay, location, notes } = event;
  return { id, title, start, end, allDay, location, description: notes };
}

export function sourceIdOf(event: CalendarEvent): string {
  return event.seriesId ?? event.id;
}

export function occurrenceTimesOf(occurrence: EventOccurrence, timeZone: string): Omit<CalendarEventOccurrence, "event"> {
  if (occurrence.kind === OccurrenceKind.AllDay) {
    return { start: occurrence.startDate, end: occurrence.endDate };
  }
  return { start: formatDateTime(occurrence.start, timeZone), end: formatDateTime(occurrence.end, timeZone) };
}

export function lockedEventConstraint(events: CalendarEventInput[]): DropConstraint {
  const lockedIds = new Set(events.filter((event) => event.editable === false).map((event) => event.id));
  return (proposal) => {
    const { intent } = proposal;
    const isLocked = intent.kind !== DragKind.Create && lockedIds.has(sourceIdOf(intent.occurrence.event));
    if (isLocked) {
      return { kind: VerdictKind.Refused, reason: RefusalReason.ReadOnly, calendarName: intent.occurrence.event.title };
    }
    return { kind: VerdictKind.Accepted };
  };
}
