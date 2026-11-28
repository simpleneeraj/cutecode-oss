import { useState } from "react";

import type { FlatSettingsProps } from "../family/flat/props";
import type { FamilyOptions } from "../parts/family-options/use-family-settings";
import { toDateTime, toIsoString } from "./normalize-event";
import { systemSettings, weekdayOfIndex, type SystemSettings } from "./system-settings";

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
