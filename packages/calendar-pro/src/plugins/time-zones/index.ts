import {
  PluginCapability,
  ToolbarPlacement,
  pluginApiVersion,
} from "@cutecode/calendar/plugins";
import { defineFirstPartyPlugin } from "@cutecode/calendar/plugins/first-party";
import {
  boolean,
  guard,
  object,
  optional,
  text,
  validateCopy,
  type InferOutput,
} from "@cutecode/calendar/validate";

import { zoneColumnOf } from "./column";

export type TimeZoneChange = (timeZone: string) => void;

export type TimeZonesOptions = {
  secondaryTimeZone?: string;
  showBanner?: boolean;
  onTimeZoneChange?: TimeZoneChange;
};

const isTimeZoneChange = (value: unknown): value is TimeZoneChange =>
  typeof value === "function";

export const timeZonesSettingsSchema = object({
  secondaryTimeZone: optional(text()),
  showBanner: boolean(),
  onTimeZoneChange: optional(guard(isTimeZoneChange, validateCopy.invalid)),
});

export type TimeZonesSettings = InferOutput<typeof timeZonesSettingsSchema>;

export const timeZonesDefaults: TimeZonesSettings = { showBanner: true };

export const timeZonesPluginId = "cutecode.time-zones";

export const timeZones = defineFirstPartyPlugin(
  (options: TimeZonesOptions = {}) => ({
    manifest: {
      id: timeZonesPluginId,
      name: "Time zones",
      version: "1.0.0",
      apiVersion: pluginApiVersion,
      requires: { calendar: ">=1.0 <2" },
      capabilities: [PluginCapability.UiToolbar, PluginCapability.Engine],
    },
    settings: { schema: timeZonesSettingsSchema, defaults: timeZonesDefaults },
    contributes: {
      engine: {
        secondaryZone:
          options.secondaryTimeZone === undefined
            ? undefined
            : zoneColumnOf(options.secondaryTimeZone),
        secondaryZoneOf: zoneColumnOf,
      },
      toolbar:
        options.showBanner === false
          ? undefined
          : [
              {
                id: "zone-banner",
                placement: ToolbarPlacement.Below,
                load: () => import("./banner"),
              },
            ],
    },
  }),
);
