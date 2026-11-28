import { useState } from "react";

import type { FlatSettingsProps } from "../family/flat/props";
import type { FamilyOptions } from "../parts/family-options/use-family-settings";
import { dateOf } from "../time";
import { Weekday, type PlainDate } from "../types";
import { toDateTime, toIsoString } from "./normalize-event";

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

export function systemSettings(): SystemSettings {
  const { locale, timeZone } = Intl.DateTimeFormat().resolvedOptions();
  return { locale, timeZone };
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

export function useZoneSettings(input: Pick<FlatSettingsProps, "locale" | "timeZone">): SystemSettings {
  const [system] = useState(systemSettings);
  return { locale: input.locale ?? system.locale, timeZone: input.timeZone ?? system.timeZone };
}

export function familyOptionsOf(input: FlatSettingsProps, zone: SystemSettings): FamilyOptions {
  return {
    locale: zone.locale,
    timeZone: zone.timeZone,
    weekStartsOn: weekdayOfIndex(input.weekStartsOn),
    now: input.now === undefined ? undefined : toDateTime(toIsoString(input.now)),
  };
}
