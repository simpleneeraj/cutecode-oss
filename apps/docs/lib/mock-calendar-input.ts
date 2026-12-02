import type { CalendarEventData } from "@cutecode/calendar/calendar";

export enum MockFailure {
  None = "none",
  Always = "always",
}

export enum InputCheck {
  Valid = "valid",
  Invalid = "invalid",
}

export type EventFields = Pick<CalendarEventData, "title" | "start" | "end" | "allDay">;

export type ParsedInput =
  { check: InputCheck.Valid; fields: EventFields } | { check: InputCheck.Invalid; problem: string };

export const inputLimits = {
  titleLength: 200,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isDateText(value: unknown): value is string {
  return typeof value === "string" && !Number.isNaN(Date.parse(value));
}

function invalid(problem: string): ParsedInput {
  return { check: InputCheck.Invalid, problem };
}

export function parseEventInput(value: unknown): ParsedInput {
  if (!isRecord(value)) {
    return invalid("Send a JSON object.");
  }
  const { title, start, end, allDay = false } = value;
  const hasTitle = typeof title === "string" && title.trim().length > 0 && title.length <= inputLimits.titleLength;
  if (!hasTitle) {
    return invalid(`Title must be 1 to ${inputLimits.titleLength} characters.`);
  }
  const hasTimes = isDateText(start) && isDateText(end) && Date.parse(end) > Date.parse(start);
  if (!hasTimes) {
    return invalid("Start and end must be dates, and end must come after start.");
  }
  if (typeof allDay !== "boolean") {
    return invalid("allDay must be true or false.");
  }
  return { check: InputCheck.Valid, fields: { title: title.trim(), start, end, allDay } };
}

function idOf(value: unknown): string | undefined {
  const id = isRecord(value) ? value.id : undefined;
  return typeof id === "string" ? id : undefined;
}

function parseStoredEvent(value: unknown): CalendarEventData | undefined {
  const parsed = parseEventInput(value);
  const id = idOf(value);
  if (parsed.check === InputCheck.Invalid || id === undefined) {
    return undefined;
  }
  return { id, ...parsed.fields };
}

export function parseEventList(value: unknown): CalendarEventData[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.flatMap((item: unknown) => {
    const event = parseStoredEvent(item);
    return event === undefined ? [] : [event];
  });
}

export function parseEvent(value: unknown): CalendarEventData {
  const event = parseStoredEvent(value);
  if (event === undefined) {
    throw new Error("The demo server sent an event the client could not read.");
  }
  return event;
}
