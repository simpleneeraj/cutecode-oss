import type { CalendarEventData } from "@cutecode/calendar/calendar";
import { initTRPC } from "@trpc/server";

import {
  InputCheck,
  parseEventInput,
  type EventFields,
} from "@/lib/mock-calendar-input";

export type EventStore = {
  list: (range: RangeInput) => Promise<CalendarEventData[]>;
  create: (fields: EventFields) => Promise<CalendarEventData>;
  update: (id: string, fields: EventFields) => Promise<CalendarEventData>;
  remove: (id: string) => Promise<void>;
};

type RangeInput = {
  start: string;
  end: string;
};

type UpdateInput = {
  id: string;
  fields: EventFields;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseText(value: unknown, problem: string): string {
  if (typeof value !== "string") {
    throw new Error(problem);
  }
  return value;
}

function parseRange(value: unknown): RangeInput {
  if (!isRecord(value)) {
    throw new Error("Send start and end.");
  }
  return {
    start: parseText(value.start, "Send start as text."),
    end: parseText(value.end, "Send end as text."),
  };
}

function parseFields(value: unknown): EventFields {
  const parsed = parseEventInput(value);
  if (parsed.check === InputCheck.Invalid) {
    throw new Error(parsed.problem);
  }
  return parsed.fields;
}

function parseId(value: unknown): string {
  return parseText(value, "Send the event id as text.");
}

function parseUpdate(value: unknown): UpdateInput {
  if (!isRecord(value)) {
    throw new Error("Send an id and the event fields.");
  }
  return { id: parseId(value.id), fields: parseFields(value.fields) };
}

const t = initTRPC.context<{ store: EventStore }>().create();

export const appRouter = t.router({
  events: t.router({
    list: t.procedure
      .input(parseRange)
      .query(({ input, ctx }) => ctx.store.list(input)),
    create: t.procedure
      .input(parseFields)
      .mutation(({ input, ctx }) => ctx.store.create(input)),
    update: t.procedure
      .input(parseUpdate)
      .mutation(({ input, ctx }) => ctx.store.update(input.id, input.fields)),
    remove: t.procedure
      .input(parseId)
      .mutation(({ input, ctx }) => ctx.store.remove(input)),
  }),
});

export type AppRouter = typeof appRouter;
