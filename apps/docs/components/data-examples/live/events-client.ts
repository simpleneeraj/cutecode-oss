import type {
  CalendarEventChange,
  CalendarEventData,
  CalendarEventDelete,
  NewCalendarEvent,
  VisibleRange,
} from "@cutecode/calendar/calendar";

import {
  MockFailure,
  parseEvent,
  parseEventList,
  type EventFields,
} from "@/lib/mock-calendar-input";

export enum CacheKey {
  Events = "events",
}

export type EventsKey = [CacheKey.Events, string, string];

export type RangeQuery = Pick<VisibleRange, "startStr" | "endStr">;

export const noEvents: CalendarEventData[] = [];

const eventsUrl = "/api/data-demo/events";

function urlOf(params: Record<string, string>, failure: MockFailure): string {
  const isFailing = failure === MockFailure.Always;
  const query = new URLSearchParams(
    isFailing ? { ...params, fail: failure } : params,
  );
  return `${eventsUrl}?${query}`;
}

export function fieldsOf({
  title,
  start,
  end,
  allDay,
}: EventFields): EventFields {
  return { title, start, end, allDay };
}

async function send(url: string, init: RequestInit): Promise<unknown> {
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new Error(`The server answered ${response.status}.`);
  }
  const isEmpty = response.status === 204;
  return isEmpty ? undefined : response.json();
}

function sendJson(
  url: string,
  method: string,
  fields: EventFields,
): Promise<unknown> {
  return send(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fieldsOf(fields)),
  });
}

export function eventsKeyOf(range: RangeQuery): EventsKey {
  return [CacheKey.Events, range.startStr, range.endStr];
}

export async function fetchEvents(
  range: RangeQuery,
  signal?: AbortSignal,
): Promise<CalendarEventData[]> {
  const url = urlOf(
    { start: range.startStr, end: range.endStr },
    MockFailure.None,
  );
  return parseEventList(await send(url, { signal }));
}

export async function patchEvent(
  { event }: CalendarEventChange,
  failure = MockFailure.None,
): Promise<CalendarEventData> {
  return parseEvent(
    await sendJson(urlOf({ id: event.id }, failure), "PATCH", event),
  );
}

export async function postEvent(
  event: NewCalendarEvent,
  failure = MockFailure.None,
): Promise<CalendarEventData> {
  return parseEvent(await sendJson(urlOf({}, failure), "POST", event));
}

export async function removeEvent(
  { event }: CalendarEventDelete,
  failure = MockFailure.None,
): Promise<void> {
  await send(urlOf({ id: event.id }, failure), { method: "DELETE" });
}
