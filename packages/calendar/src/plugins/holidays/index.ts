import type { CalendarEventInput, VisibleRange } from "../../calendar/props";
import { addDays, dateOf } from "../../time";
import { CalendarTone } from "../../types";
import {
  object,
  oneOf,
  optional,
  text,
  type InferOutput,
} from "../../validate";
import { PluginCapability } from "../capabilities";
import { definePlugin } from "../define-plugin";
import { calendarVersion, pluginApiVersion } from "../version";
import { HolidayRegion, holidaysIn } from "./data";

export type HolidaysOptions = {
  region?: HolidayRegion;
  calendar?: string;
};

export const holidaysSettingsSchema = object({
  region: oneOf(HolidayRegion),
  calendar: optional(text()),
});

export type HolidaysSettings = InferOutput<typeof holidaysSettingsSchema>;

export const holidaysDefaults: HolidaysSettings = {
  region: HolidayRegion.UnitedStates,
};

export function holidayEvents(
  settings: HolidaysSettings,
  range: VisibleRange,
): CalendarEventInput[] {
  const dates = {
    start: dateOf(range.start.getTime(), range.timeZone),
    end: dateOf(range.end.getTime(), range.timeZone),
  };
  return holidaysIn(settings.region, dates).map((holiday) => ({
    id: `${settings.region}-${holiday.date}`,
    title: holiday.name,
    start: holiday.date,
    end: addDays(holiday.date, 1),
    allDay: true,
    color: CalendarTone.Grey,
  }));
}

export const holidays = definePlugin((options: HolidaysOptions = {}) => ({
  manifest: {
    id: "cutecode.holidays",
    name: "Holidays",
    version: "1.0.0",
    apiVersion: pluginApiVersion,
    requires: { calendar: `^${calendarVersion}` },
    capabilities: [PluginCapability.Sources],
  },
  settings: { schema: holidaysSettingsSchema, defaults: holidaysDefaults },
  contributes: {
    sources: [
      {
        id: "holidays",
        readOnly: true,
        calendar: options.calendar,
        fetch: (range, _request, context) =>
          holidayEvents(context.settings, range),
      },
    ],
  },
}));

export { HolidayRegion, holidaysIn } from "./data";
