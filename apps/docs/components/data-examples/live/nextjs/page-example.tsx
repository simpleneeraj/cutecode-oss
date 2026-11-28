import { SWRConfig, unstable_serialize } from "swr";

import { readVisitorId } from "@/lib/demo-visitor";
import { listEvents } from "@/lib/mock-calendar-api";

import { eventsKeyOf } from "../events-client";
import { NextjsCalendarExample } from "./calendar";
import { serverVisibleRange } from "./visible-range";

export async function NextjsPageExample() {
  const range = serverVisibleRange();
  const events = listEvents(await readVisitorId(), range);

  return (
    <SWRConfig value={{ fallback: { [unstable_serialize(eventsKeyOf(range))]: events } }}>
      <NextjsCalendarExample />
    </SWRConfig>
  );
}
