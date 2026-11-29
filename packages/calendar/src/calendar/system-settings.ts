import { dateOf } from "../time";
import { Weekday, type PlainDate } from "../types";

export type SystemSettings = {
  locale: string;
  timeZone: string;
};

const weekdaysFromSunday: readonly Weekday[] = [
  Weekday.Sunday,
  Weekday.Monday,
  Weekday.Tuesday,
  Weekday.Wednesday,
  Weekday.Thursday,
  Weekday.Friday,
  Weekday.Saturday,
];

export const serverSettings: SystemSettings = { locale: "en-US", timeZone: "UTC" };

let systemCache: SystemSettings | null = null;

export function systemSettings(): SystemSettings {
  const { locale, timeZone } = Intl.DateTimeFormat().resolvedOptions();
  return { locale, timeZone };
}

export function cachedSystemSettings(): SystemSettings {
  systemCache ??= systemSettings();
  return systemCache;
}

export function weekdayOfIndex(index: number | undefined): Weekday | undefined {
  if (index === undefined) {
    return undefined;
  }
  return weekdaysFromSunday[index];
}

export function todayIn(timeZone: string): PlainDate {
  return dateOf(Date.now(), timeZone);
}
