"use client";

import { Calendar, ViewKind } from "@cutecode/calendar/calendar";
import { HolidayRegion, holidays } from "@cutecode/calendar/plugins/holidays";

import { pluginExampleDate, pluginExampleEvents } from "./example-events";
import { useExampleEvents } from "./use-example-events";
import { weather } from "./weather";

const plugins = [holidays({ region: HolidayRegion.UnitedStates }), weather()];

function PluginsOverviewExample() {
  const handlers = useExampleEvents(pluginExampleEvents);

  return (
    <Calendar
      {...handlers}
      defaultDate={pluginExampleDate}
      defaultView={ViewKind.Week}
      plugins={plugins}
      startTime="07:00"
    />
  );
}

export { PluginsOverviewExample };
