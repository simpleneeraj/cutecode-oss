"use client";

import type { PluginSlotProps } from "@cutecode/calendar/plugins";
import { useState } from "react";

import { ZoneBanner } from "../../parts/zone-banner";
import type { TimeZonesSettings } from "./index";

function TimeZoneBanner({ context }: PluginSlotProps<TimeZonesSettings>) {
  const [now] = useState(Date.now);
  const timeZone = context.range?.timeZone;
  if (timeZone === undefined) {
    return null;
  }
  const changeZone = (next: string) => context.settings.onTimeZoneChange?.(next);

  return <ZoneBanner now={now} onTimeZoneChange={changeZone} timeZone={timeZone} />;
}

export default TimeZoneBanner;
