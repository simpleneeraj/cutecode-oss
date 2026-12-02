import { PluginCapability, pluginApiVersion } from "@cutecode/calendar/plugins";
import { defineFirstPartyPlugin } from "@cutecode/calendar/plugins/first-party";

import { applyRecurringChange, expandRecurrences } from "../../recurrence";
import { recurrenceOfText, textOfRecurrence } from "../../recurrence/rule-text";

export const repeatRules = defineFirstPartyPlugin(() => ({
  manifest: {
    id: "cutecode.repeat-rules",
    name: "Repeat rules",
    version: "1.0.0",
    apiVersion: pluginApiVersion,
    requires: { calendar: ">=1.0 <2" },
    capabilities: [
      PluginCapability.Engine,
      PluginCapability.UiEditor,
      PluginCapability.EventsWrite,
    ],
  },
  contributes: {
    engine: {
      expand: expandRecurrences,
      applyChange: applyRecurringChange,
      rule: { parse: recurrenceOfText, format: textOfRecurrence },
      repeatField: () =>
        import("./field").then((module) => ({ default: module.RepeatField })),
    },
  },
}));

export { expandRecurrences } from "../../recurrence";
