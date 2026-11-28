import { PluginCapability, definePlugin, pluginApiVersion } from "@cutecode/calendar/plugins";

import { applyRecurringChange, expandRecurrences } from "../../recurrence";

export const repeatRules = definePlugin(() => ({
  manifest: {
    id: "cutecode.repeat-rules",
    name: "Repeat rules",
    version: "1.0.0",
    apiVersion: pluginApiVersion,
    requires: { calendar: ">=1.0 <2" },
    capabilities: [PluginCapability.Engine, PluginCapability.UiEditor, PluginCapability.EventsWrite],
  },
  contributes: {
    engine: {
      expand: expandRecurrences,
      applyChange: applyRecurringChange,
      repeatField: () => import("./field").then((module) => ({ default: module.RepeatField })),
    },
  },
}));

export { expandRecurrences } from "../../recurrence";
