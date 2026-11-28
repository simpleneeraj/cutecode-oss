import { formatDateRange } from "../../../locale";
import type { CalendarData } from "../../../parts/time-grid/props";
import { addDays } from "../../../time";
import type { PlainDate, ViewSettings } from "../../../types";
import { busyDayLines, weekStrip, type WeekStripDay } from "../../../widgets";
import { isPlanned, shownOccurrences } from "../shared/model";

export enum DensityLevel {
  None = "none",
  Low = "low",
  Medium = "medium",
  High = "high",
}

export type WeekGlanceDay = WeekStripDay & {
  count: number;
  level: DensityLevel;
};

export type WeekGlance = {
  days: WeekGlanceDay[];
  total: number;
  range: string;
};

export const densityFrom = {
  medium: 3,
  high: 5,
};

export const densityDots: Record<DensityLevel, number> = {
  [DensityLevel.None]: 0,
  [DensityLevel.Low]: 1,
  [DensityLevel.Medium]: 2,
  [DensityLevel.High]: 3,
};

export function densityOf(count: number): DensityLevel {
  if (count >= densityFrom.high) {
    return DensityLevel.High;
  }
  if (count >= densityFrom.medium) {
    return DensityLevel.Medium;
  }
  return count > 0 ? DensityLevel.Low : DensityLevel.None;
}

export function weekGlance(data: CalendarData, today: PlainDate, settings: ViewSettings): WeekGlance {
  const strip = weekStrip(today, settings, today);
  const first = strip[0]?.date ?? today;
  const last = strip.at(-1)?.date ?? today;
  const occurrences = shownOccurrences(data, { start: first, end: addDays(last, 1) }, settings.timeZone).filter(
    isPlanned,
  );
  const busy = busyDayLines(occurrences, [strip.map((day) => day.date)], settings.timeZone, 0);
  const days = strip.map((day) => {
    const count = busy.get(day.date)?.hiddenCount ?? 0;
    return { ...day, count, level: densityOf(count) };
  });
  return {
    days,
    total: occurrences.length,
    range: formatDateRange(first, last, settings, { month: "short", day: "numeric" }),
  };
}
