import { useSyncExternalStore } from "react";

import type { FlatSettingsProps } from "../family/flat/props";
import type { FamilyOptions } from "../parts/family-options/use-family-settings";
import { toDateTime, toIsoString } from "./normalize-event";
import { cachedSystemSettings, serverSettings, weekdayOfIndex, type SystemSettings } from "./system-settings";

function subscribeNever() {
  return () => undefined;
}

function serverSnapshot() {
  return serverSettings;
}

export function useZoneSettings(input: Pick<FlatSettingsProps, "locale" | "timeZone">): SystemSettings {
  const system = useSyncExternalStore(subscribeNever, cachedSystemSettings, serverSnapshot);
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
