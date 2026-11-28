import type { VisibleRange } from "@cutecode/calendar/calendar";
import { resolveSettings } from "@cutecode/calendar/locale";
import { viewRange } from "@cutecode/calendar/range";
import { dateOf, formatDateTime } from "@cutecode/calendar/time";
import { Weekday } from "@cutecode/calendar/types";

import { nextjsCalendarSettings } from "./settings";

const weekdaysFromSunday = [
  Weekday.Sunday,
  Weekday.Monday,
  Weekday.Tuesday,
  Weekday.Wednesday,
  Weekday.Thursday,
  Weekday.Friday,
  Weekday.Saturday,
];

export function serverVisibleRange(): VisibleRange {
  const { view, timeZone, locale, weekStartsOn } = nextjsCalendarSettings;
  const settings = resolveSettings({ locale, timeZone, weekStartsOn: weekdaysFromSunday[weekStartsOn] });
  const { instants } = viewRange(view, dateOf(Date.now(), timeZone), settings);
  return {
    start: new Date(instants.start),
    end: new Date(instants.end),
    startStr: formatDateTime(instants.start, timeZone),
    endStr: formatDateTime(instants.end, timeZone),
    view,
    timeZone,
  };
}
