import { dateOf, parseDateTime } from "../../time";
import type { Instant, IsoDateTime, PlainDate } from "../../types";

export function pinnedInstant(now: IsoDateTime | undefined, timeZone: string): Instant | undefined {
  return now === undefined ? undefined : parseDateTime(now, timeZone);
}

export function todayOf(now: Instant | null | undefined, timeZone: string): PlainDate {
  return dateOf(now ?? Date.now(), timeZone);
}

export function pinnedToday(now: IsoDateTime | undefined, timeZone: string): PlainDate {
  return todayOf(pinnedInstant(now, timeZone), timeZone);
}
