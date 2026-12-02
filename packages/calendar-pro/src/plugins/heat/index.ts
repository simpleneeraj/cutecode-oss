import {
  PluginCapability,
  RangeRuleKind,
  definePlugin,
  pluginApiVersion,
} from "@cutecode/calendar/plugins";
import { ViewKind } from "@cutecode/calendar/types";
import { object, oneOf, type InferOutput } from "@cutecode/calendar/validate";
import { CalendarMarkIcon } from "@solar-icons/react/linear/calendar-mark";
import { FireIcon } from "@solar-icons/react/linear/fire";

import { HeatLook } from "./month/model";

export type HeatOptions = {
  look?: HeatLook;
};

export const heatSettingsSchema = object({
  look: oneOf(HeatLook),
});

export type HeatSettings = InferOutput<typeof heatSettingsSchema>;

export const heatPluginId = "cutecode.heat";

export const heatViewIds = {
  month: "heat-month",
  year: "year",
};

export const heat = definePlugin((options: HeatOptions = {}) => ({
  manifest: {
    id: heatPluginId,
    name: "Heat",
    version: "1.0.0",
    apiVersion: pluginApiVersion,
    requires: { calendar: ">=1.3 <2" },
    capabilities: [PluginCapability.UiView, PluginCapability.EventsRead],
  },
  settings: {
    schema: heatSettingsSchema,
    defaults: { look: options.look ?? HeatLook.Count },
  },
  contributes: {
    views: [
      {
        id: heatViewIds.month,
        label: "Heat",
        icon: FireIcon,
        range: { kind: RangeRuleKind.View, view: ViewKind.Month },
        load: () => import("./month-view"),
      },
      {
        id: heatViewIds.year,
        label: "Year",
        icon: CalendarMarkIcon,
        range: { kind: RangeRuleKind.View, view: ViewKind.Year },
        load: () => import("./year-view"),
      },
    ],
  },
}));

export { HeatLook } from "./month/model";
