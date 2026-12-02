"use client";

import {
  Calendar,
  ViewKind,
  getVisibleRange,
  type CalendarEventChange,
  type CalendarEventData,
  type CalendarEventDelete,
  type NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import { useState } from "react";
import useSWR from "swr";

import { noEvents, type RangeQuery } from "../live/events-client";

type GoogleCalendarProps = {
  accessToken: string;
  calendarId?: string;
};

type GoogleTime = { date: string } | { dateTime: string };

type GoogleEventsKey = [string, string, string];

const googleCalendarApi = "https://www.googleapis.com/calendar/v3/calendars";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function timeOf(value: unknown): { text: string; allDay: boolean } | undefined {
  if (!isRecord(value)) {
    return undefined;
  }
  if (typeof value.dateTime === "string") {
    return { text: value.dateTime, allDay: false };
  }
  if (typeof value.date === "string") {
    return { text: value.date, allDay: true };
  }
  return undefined;
}

function eventOf(item: unknown): CalendarEventData[] {
  if (!isRecord(item) || typeof item.id !== "string") {
    return [];
  }
  const start = timeOf(item.start);
  const end = timeOf(item.end);
  if (start === undefined || end === undefined) {
    return [];
  }
  const title = typeof item.summary === "string" ? item.summary : "(No title)";
  return [
    {
      id: item.id,
      title,
      start: start.text,
      end: end.text,
      allDay: start.allDay,
    },
  ];
}

function googleTimeOf(text: string, allDay: boolean): GoogleTime {
  return allDay ? { date: text } : { dateTime: text };
}

function bodyOf({ title, start, end, allDay }: NewCalendarEvent): string {
  return JSON.stringify({
    summary: title,
    start: googleTimeOf(start, allDay),
    end: googleTimeOf(end, allDay),
  });
}

async function requestGoogle(
  accessToken: string,
  url: string,
  init: RequestInit = {},
): Promise<unknown> {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  };
  const response = await fetch(url, { ...init, headers });
  if (!response.ok) {
    throw new Error(`Google Calendar answered ${response.status}.`);
  }
  const isEmpty = response.status === 204;
  return isEmpty ? undefined : response.json();
}

async function fetchGoogleEvents(
  accessToken: string,
  [url, timeMin, timeMax]: GoogleEventsKey,
) {
  const query = new URLSearchParams({
    timeMin,
    timeMax,
    singleEvents: "true",
    orderBy: "startTime",
    maxResults: "2500",
  });
  const page = await requestGoogle(accessToken, `${url}?${query}`);
  const items: unknown[] =
    isRecord(page) && Array.isArray(page.items) ? page.items : [];
  return items.flatMap(eventOf);
}

export function GoogleCalendar({
  accessToken,
  calendarId = "primary",
}: GoogleCalendarProps) {
  const [range, setRange] = useState<RangeQuery>(() => getVisibleRange());
  const eventsUrl = `${googleCalendarApi}/${encodeURIComponent(calendarId)}/events`;
  const request = (url: string, init?: RequestInit) =>
    requestGoogle(accessToken, url, init);
  const key: GoogleEventsKey = [eventsUrl, range.startStr, range.endStr];
  const {
    data = noEvents,
    isLoading,
    mutate,
  } = useSWR(key, (eventsKey) => fetchGoogleEvents(accessToken, eventsKey), {
    keepPreviousData: true,
  });

  const saveChange = async ({ event }: CalendarEventChange) => {
    await request(`${eventsUrl}/${encodeURIComponent(event.id)}`, {
      method: "PATCH",
      body: bodyOf(event),
    });
    await mutate();
  };

  const addEvent = async (event: NewCalendarEvent) => {
    await request(eventsUrl, { method: "POST", body: bodyOf(event) });
    await mutate();
  };

  const deleteEvent = ({ event }: CalendarEventDelete) => {
    request(`${eventsUrl}/${encodeURIComponent(event.id)}`, {
      method: "DELETE",
    }).then(
      () => mutate(),
      () => undefined,
    );
  };

  return (
    <Calendar
      defaultView={ViewKind.Week}
      events={data}
      loading={isLoading}
      onEventChange={saveChange}
      onEventCreate={addEvent}
      onEventDelete={deleteEvent}
      onRangeChange={setRange}
    />
  );
}
