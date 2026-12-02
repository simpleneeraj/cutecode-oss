import {
  PluginCapability,
  ToolbarPlacement,
  definePlugin,
  pluginApiVersion,
} from "@cutecode/calendar/plugins";
import {
  object,
  optional,
  text,
  type InferOutput,
} from "@cutecode/calendar/validate";

import { setOpen } from "./open-state";

export type QuickAddOptions = {
  calendarId?: string;
};

export const quickAddSettingsSchema = object({
  calendarId: optional(text()),
});

export type QuickAddSettings = InferOutput<typeof quickAddSettingsSchema>;

function quickAddDefaultsOf({ calendarId }: QuickAddOptions): QuickAddSettings {
  return calendarId === undefined ? {} : { calendarId };
}

export const quickAddPluginId = "cutecode.quick-add";

export const quickAddMessages = {
  en: { open: "Quick add" },
};

export const quickAdd = definePlugin((options: QuickAddOptions = {}) => ({
  manifest: {
    id: quickAddPluginId,
    name: "Quick add",
    version: "1.0.0",
    apiVersion: pluginApiVersion,
    requires: { calendar: ">=1.0 <2" },
    capabilities: [
      PluginCapability.UiToolbar,
      PluginCapability.EventsWrite,
      PluginCapability.Commands,
    ],
  },
  settings: {
    schema: quickAddSettingsSchema,
    defaults: quickAddDefaultsOf(options),
  },
  contributes: {
    toolbar: [
      {
        id: "quick-add",
        placement: ToolbarPlacement.Inline,
        load: () => import("./toolbar"),
      },
    ],
    commands: [
      {
        id: "open",
        label: "open",
        keys: ["mod", "k"],
        run: (context) => setOpen(context, true),
      },
    ],
    messages: quickAddMessages,
  },
}));
