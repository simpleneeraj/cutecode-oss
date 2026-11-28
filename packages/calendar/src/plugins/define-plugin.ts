import type { EventMeta } from "../types";
import { pluginHost } from "./plugin-host";
import { validateSettings, type SettingsResult } from "./settings";
import type { CalendarPlugin, EmptySettings, PluginDefinition, PluginSettings } from "./types";

export type PluginFactory<Options extends unknown[], Settings, Meta extends EventMeta = EventMeta> = (
  ...options: Options
) => CalendarPlugin<Settings, Meta>;

const emptySettings: EmptySettings = Object.freeze({});

function resolvedSettings(settings: PluginSettings<unknown> | undefined, options: unknown): SettingsResult<unknown> {
  if (settings === undefined) {
    return { value: emptySettings, issues: [] };
  }
  return validateSettings(settings.schema, settings.defaults, options);
}

export function definePlugin<Options extends unknown[], Settings = EmptySettings, Meta extends EventMeta = EventMeta>(
  factory: (...options: Options) => PluginDefinition<Settings, Meta>,
): PluginFactory<Options, Settings, Meta>;
export function definePlugin<Options extends unknown[]>(
  factory: (...options: Options) => PluginDefinition<unknown>,
): PluginFactory<Options, unknown> {
  return (...options) => {
    const definition = factory(...options);
    const { value, issues } = resolvedSettings(definition.settings, options[0]);
    return {
      manifest: definition.manifest,
      settings: value,
      settingsIssues: issues,
      contributes: definition.contributes ?? {},
      hooks: definition.hooks ?? {},
      setup: definition.setup,
      host: pluginHost,
    };
  };
}
