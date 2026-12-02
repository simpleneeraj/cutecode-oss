import { getVisibleRange } from "@cutecode/calendar/calendar/visible-range";
import { SWRConfig, unstable_serialize } from "swr";

import { readVisitorId } from "@/lib/demo-visitor";
import { listEvents } from "@/lib/mock-calendar-api";

import { eventsKeyOf } from "../events-client";
import { NextjsCalendarExample } from "./calendar";
import { nextjsCalendarSettings } from "./settings";

export async function NextjsPageExample() {
  const range = getVisibleRange(nextjsCalendarSettings);
  const events = listEvents(await readVisitorId(), range);

  return (
    <SWRConfig
      value={{ fallback: { [unstable_serialize(eventsKeyOf(range))]: events } }}
    >
      <NextjsCalendarExample />
    </SWRConfig>
  );
}
