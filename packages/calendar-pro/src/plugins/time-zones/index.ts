import { PluginCapability, ToolbarPlacement, definePlugin, pluginApiVersion } from "@cutecode/calendar/plugins";
import * as z from "zod/mini";

import { zoneColumnOf } from "../../parts/zone-column";

export type TimeZoneChange = (timeZone: string) => void;

export type TimeZonesOptions = {
  secondaryTimeZone?: string;
  showBanner?: boolean;
  onTimeZoneChange?: TimeZoneChange;
};

const isTimeZoneChange = (value: unknown): value is TimeZoneChange => typeof value === "function";

export const timeZonesSettingsSchema = z.object({
  secondaryTimeZone: z.optional(z.string()),
  showBanner: z.boolean(),
  onTimeZoneChange: z.optional(z.custom<TimeZoneChange>(isTimeZoneChange)),
});

export type TimeZonesSettings = z.infer<typeof timeZonesSettingsSchema>;

export const timeZonesDefaults: TimeZonesSettings = { showBanner: true };

export const timeZonesPluginId = "cutecode.time-zones";

export const timeZones = definePlugin((options: TimeZonesOptions = {}) => ({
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
    engine: options.secondaryTimeZone === undefined ? undefined : { secondaryZone: zoneColumnOf(options.secondaryTimeZone) },
    toolbar:
      options.showBanner === false
        ? undefined
        : [{ id: "zone-banner", placement: ToolbarPlacement.Below, load: () => import("./banner") }],
  },
}));
