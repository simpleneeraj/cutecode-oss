import { object, optional, text, type InferOutput } from "../../validate";
import { PluginCapability } from "../capabilities";
import { definePlugin } from "../define-plugin";
import { calendarVersion, pluginApiVersion } from "../version";

export type IcsOptions = {
  id: string;
  url: string;
  calendar?: string;
};

export const icsSettingsSchema = object({
  id: text({ min: { length: 1 } }),
  url: text({ min: { length: 1 } }),
  calendar: optional(text()),
});

export type IcsSettings = InferOutput<typeof icsSettingsSchema>;

export const icsDefaults: IcsSettings = { id: "", url: "" };

export const icsCopy = {
  failed: (status: number) => `The feed answered with ${status}.`,
  noNetwork: "The ICS plugin needs the network capability.",
};

export const ics = definePlugin((options: IcsOptions) => ({
  manifest: {
    id: `cutecode.ics.${options.id}`,
    name: "ICS feed",
    version: "1.0.0",
    apiVersion: pluginApiVersion,
    requires: { calendar: `^${calendarVersion}` },
    capabilities: [PluginCapability.Sources, PluginCapability.Network],
  },
  settings: { schema: icsSettingsSchema, defaults: icsDefaults },
  contributes: {
    sources: [
      {
        id: "feed",
        readOnly: true,
        calendar: options.calendar,
        fetch: async (range, request, context) => {
          if (context.fetch === undefined) {
            throw new Error(icsCopy.noNetwork);
          }
          const response = await context.fetch(context.settings.url, {
            signal: request.signal,
          });
          if (!response.ok) {
            throw new Error(icsCopy.failed(response.status));
          }
          const [text, { parseIcs }] = await Promise.all([
            response.text(),
            import("./parse"),
          ]);
          return parseIcs(text, range);
        },
      },
    ],
  },
}));
