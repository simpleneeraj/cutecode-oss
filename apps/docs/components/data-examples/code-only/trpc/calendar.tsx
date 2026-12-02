"use client";

import {
  Calendar,
  ViewKind,
  getVisibleRange,
  type CalendarEventChange,
  type CalendarEventDelete,
  type NewCalendarEvent,
} from "@cutecode/calendar/calendar";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createTRPCContext } from "@trpc/tanstack-react-query";
import { useState } from "react";

import { fieldsOf, noEvents, type RangeQuery } from "../../live/events-client";
import type { AppRouter } from "./router";

export const { TRPCProvider, useTRPC } = createTRPCContext<AppRouter>();

export function TrpcCalendar() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [range, setRange] = useState<RangeQuery>(() => getVisibleRange());
  const {
    data = noEvents,
    isPending,
    isPlaceholderData,
  } = useQuery(
    trpc.events.list.queryOptions(
      { start: range.startStr, end: range.endStr },
      { placeholderData: keepPreviousData },
    ),
  );

  const invalidate = () =>
    queryClient.invalidateQueries(trpc.events.list.queryFilter());
  const update = useMutation(
    trpc.events.update.mutationOptions({ onSettled: invalidate }),
  );
  const create = useMutation(
    trpc.events.create.mutationOptions({ onSettled: invalidate }),
  );
  const remove = useMutation(
    trpc.events.remove.mutationOptions({ onSettled: invalidate }),
  );

  return (
    <Calendar
      defaultView={ViewKind.Week}
      events={data}
      loading={isPending || isPlaceholderData}
      onEventChange={({ event }: CalendarEventChange) =>
        update.mutateAsync({ id: event.id, fields: fieldsOf(event) })
      }
      onEventCreate={(event: NewCalendarEvent) =>
        create.mutateAsync(fieldsOf(event))
      }
      onEventDelete={({ event }: CalendarEventDelete) =>
        remove.mutate(event.id)
      }
      onRangeChange={setRange}
    />
  );
}
