"use client";

import { resolveSettings, textDirectionOf, type SettingsInput } from "../../locale";
import { dateOf } from "../../time";
import type { IsoDateTime } from "../../types";
import { useMinuteClock } from "../now-line/clock";
import { pinnedInstant } from "../now-line/today";

export type FamilyOptions = SettingsInput & {
  now?: IsoDateTime;
};

export function useFamilySettings(options: FamilyOptions) {
  const settings = resolveSettings(options);
  const now = useMinuteClock(pinnedInstant(options.now, settings.timeZone));
  const today = now === null ? null : dateOf(now, settings.timeZone);
  return { settings, now, today, direction: textDirectionOf(settings.locale) };
}

export type FamilySettings = ReturnType<typeof useFamilySettings>;
