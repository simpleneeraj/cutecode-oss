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
import { createClient } from "@supabase/supabase-js";
import { useState } from "react";
import useSWR from "swr";
import useSWRSubscription from "swr/subscription";

import {
  eventsKeyOf,
  noEvents,
  type EventsKey,
  type RangeQuery,
} from "../live/events-client";

type EventRow = {
  id: string;
  title: string;
  starts_at: string;
  ends_at: string;
  all_day: boolean;
};

type EventRowFields = Omit<EventRow, "id">;

type Database = {
  public: {
    Tables: {
      events: {
        Row: EventRow;
        Insert: EventRowFields;
        Update: Partial<EventRowFields>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
  };
};

const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
);

const changesChannel = "calendar-events";

function eventOf(row: EventRow): CalendarEventData {
  return {
    id: row.id,
    title: row.title,
    start: row.starts_at,
    end: row.ends_at,
    allDay: row.all_day,
  };
}

function rowOf({
  title,
  start,
  end,
  allDay,
}: NewCalendarEvent): EventRowFields {
  return { title, starts_at: start, ends_at: end, all_day: allDay };
}

async function fetchRange([, start, end]: EventsKey): Promise<
  CalendarEventData[]
> {
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .lt("starts_at", end)
    .gt("ends_at", start);
  if (error !== null) {
    throw error;
  }
  return data.map(eventOf);
}

async function updateRow({ event }: CalendarEventChange) {
  const { error } = await supabase
    .from("events")
    .update(rowOf(event))
    .eq("id", event.id);
  if (error !== null) {
    throw error;
  }
}

async function insertRow(event: NewCalendarEvent) {
  const { error } = await supabase.from("events").insert(rowOf(event));
  if (error !== null) {
    throw error;
  }
}

async function deleteRow({ event }: CalendarEventDelete) {
  const { error } = await supabase.from("events").delete().eq("id", event.id);
  if (error !== null) {
    throw error;
  }
}

export function SupabaseCalendar() {
  const [range, setRange] = useState<RangeQuery>(() => getVisibleRange());
  const {
    data = noEvents,
    isLoading,
    mutate,
  } = useSWR(eventsKeyOf(range), fetchRange, { keepPreviousData: true });

  useSWRSubscription(changesChannel, (name: string) => {
    const channel = supabase
      .channel(name)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "events" },
        () => mutate(),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  });

  const saveChange = async (change: CalendarEventChange) => {
    await updateRow(change);
    await mutate();
  };

  const addEvent = async (event: NewCalendarEvent) => {
    await insertRow(event);
    await mutate();
  };

  const deleteEvent = (deletion: CalendarEventDelete) => {
    deleteRow(deletion).then(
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
