import type { CalendarPlugin } from "./types";

const firstPartyPlugins = new WeakSet<CalendarPlugin>();

const firstPartyPluginIds = new Set<string>(["cutecode.time-zones", "cutecode.resources", "cutecode.repeat-rules"]);

export function markFirstParty<Plugin extends CalendarPlugin>(plugin: Plugin): Readonly<Plugin> {
  const frozen = Object.freeze(plugin);
  firstPartyPlugins.add(frozen);
  return frozen;
}

export function isFirstPartyPlugin(plugin: CalendarPlugin): boolean {
  return firstPartyPlugins.has(plugin);
}

export function isUnknownFirstPartyPlugin(plugin: CalendarPlugin): boolean {
  return firstPartyPlugins.has(plugin) && !firstPartyPluginIds.has(plugin.manifest.id);
}
