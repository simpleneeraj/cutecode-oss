"use client";

import { useState } from "react";

import { HourZoom, type CalendarViewProps } from "../../parts/time-grid/props";
import { useIsPhoneLandscape } from "../../parts/viewport/use-is-phone";
import { ViewKind } from "../../types";
import { PhoneLandscape } from "./landscape";
import { phoneTabOf } from "./layout";
import { PhoneOverview } from "./overview";
import { PhonePortrait } from "./portrait";
import type { PhoneShellProps } from "./props";

type PhoneViewProps = {
  calendar: CalendarViewProps;
};

function PhoneScreen(shell: PhoneShellProps) {
  const isLandscape = useIsPhoneLandscape();
  const showsTimeline = phoneTabOf(shell.phone.navigation.view) === ViewKind.Day;
  if (!showsTimeline) {
    return <PhoneOverview {...shell} />;
  }
  return isLandscape ? <PhoneLandscape {...shell} /> : <PhonePortrait {...shell} />;
}

function PhoneView({ calendar }: PhoneViewProps) {
  const [hourZoom, setHourZoom] = useState(calendar.options.hourZoom ?? HourZoom.Regular);
  const phone = { ...calendar, options: { ...calendar.options, hourZoom } };

  return <PhoneScreen phone={phone} zoom={{ value: hourZoom, onChange: setHourZoom }} />;
}

export { PhoneView };
