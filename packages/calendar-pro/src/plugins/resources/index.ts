import { PluginCapability, pluginApiVersion } from "@cutecode/calendar/plugins";
import { defineFirstPartyPlugin } from "@cutecode/calendar/plugins/first-party";

export const resourcesPluginId = "cutecode.resources";

export const resources = defineFirstPartyPlugin(() => ({
  manifest: {
    id: resourcesPluginId,
    name: "Resources",
    version: "1.0.0",
    apiVersion: pluginApiVersion,
    requires: { calendar: ">=1.1 <2" },
    capabilities: [PluginCapability.Engine],
  },
  contributes: {
    engine: {
      dayView: () =>
        import("./day-view").then((module) => ({
          default: module.ResourcesDayView,
        })),
    },
  },
}));
