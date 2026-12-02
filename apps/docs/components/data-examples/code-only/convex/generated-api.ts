import type { CalendarEventData } from "@cutecode/calendar/calendar";
import { makeFunctionReference } from "convex/server";

type EventFields = Pick<
  CalendarEventData,
  "title" | "start" | "end" | "allDay"
>;

export const api = {
  events: {
    list: makeFunctionReference<
      "query",
      { start: string; end: string },
      CalendarEventData[]
    >("events:list"),
    create: makeFunctionReference<"mutation", EventFields, string>(
      "events:create",
    ),
    update: makeFunctionReference<
      "mutation",
      EventFields & { id: string },
      null
    >("events:update"),
    remove: makeFunctionReference<"mutation", { id: string }, null>(
      "events:remove",
    ),
  },
};
