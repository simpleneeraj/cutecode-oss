import type { VisibleRange } from "@cutecode/calendar/plugins";

export type ForecastDay = {
  key: string;
  label: string;
};

const dayMilliseconds = 24 * 60 * 60 * 1000;

const weekLength = 7;

export function forecastDaysOf(
  range: VisibleRange | null,
  locale: string,
): ForecastDay[] {
  if (range === null) {
    return [];
  }
  const keyFormat = new Intl.DateTimeFormat("en-CA", {
    timeZone: range.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const labelFormat = new Intl.DateTimeFormat(locale, {
    timeZone: range.timeZone,
    weekday: "short",
    day: "numeric",
  });
  const start = range.start.getTime();
  const count = Math.min(
    weekLength,
    Math.round((range.end.getTime() - start) / dayMilliseconds),
  );
  return Array.from({ length: count }, (_, index) => {
    const day = new Date(start + index * dayMilliseconds + dayMilliseconds / 2);
    return { key: keyFormat.format(day), label: labelFormat.format(day) };
  });
}
