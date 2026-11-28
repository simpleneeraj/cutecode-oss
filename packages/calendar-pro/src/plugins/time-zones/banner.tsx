"use client";

import type { PluginSlotProps } from "@cutecode/calendar/plugins";
import { useState, useSyncExternalStore } from "react";

import { ZoneBanner } from "./zone-banner";
import type { TimeZonesSettings } from "./index";

function TimeZoneBanner({ context }: PluginSlotProps<TimeZonesSettings>) {
  const [now] = useState(Date.now);
  const range = useSyncExternalStore(
    (listener) => context.on("rangeChange", listener),
    () => context.range,
    () => context.range,
  );
  const timeZone = range?.timeZone;
  if (timeZone === undefined) {
    return null;
  }
  const changeZone = (next: string) => context.settings.onTimeZoneChange?.(next);

  return <ZoneBanner now={now} onTimeZoneChange={changeZone} timeZone={timeZone} />;
}

export default TimeZoneBanner;
