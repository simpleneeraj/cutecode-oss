import type { EventMeta } from "../types";
import { definePlugin, type PluginFactory } from "./define-plugin";
import { markFirstParty } from "./first-party-marks";
import type { EmptySettings, PluginDefinition } from "./types";

export function defineFirstPartyPlugin<Options extends unknown[], Settings = EmptySettings, Meta extends EventMeta = EventMeta>(
  factory: (...options: Options) => PluginDefinition<Settings, Meta>,
): PluginFactory<Options, Settings, Meta> {
  const make = definePlugin(factory);
  return (...options) => markFirstParty(make(...options));
}
