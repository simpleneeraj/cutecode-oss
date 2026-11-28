import type { CalendarEventData, VisibleRange } from "../calendar/props";
import type { ViewSettings } from "../types";
import { PluginCapability } from "./capabilities";
import type { PluginEmitter } from "./emitter";
import { messageOf } from "./messages";
import { scopedStorage } from "./storage";
import type { CalendarPlugin, PluginContext, PluginEvents, PluginToast } from "./types";

export type PluginState = {
  range: VisibleRange | null;
  selectedEvent: CalendarEventData | null;
  viewSettings: ViewSettings;
};

export type PluginBridge = {
  state: PluginState;
  emitter: PluginEmitter;
  announce: (text: string) => void;
  toast: (toast: PluginToast) => void;
  events: () => PluginEvents;
  signal: () => AbortSignal;
};

type ContextExtras = Pick<PluginContext, "storage" | "events" | "fetch">;

const noEvents = (): PluginEvents => ({});

function eventsHelper(capabilities: ReadonlySet<PluginCapability>, events: () => PluginEvents): PluginEvents | undefined {
  const canRead = capabilities.has(PluginCapability.EventsRead);
  const canWrite = capabilities.has(PluginCapability.EventsWrite);
  if (!canRead && !canWrite) {
    return undefined;
  }
  const readable = canRead ? events : noEvents;
  const writable = canWrite ? events : noEvents;
  return Object.freeze({
    get list() {
      return readable().list;
    },
    get update() {
      return writable().update;
    },
    get create() {
      return writable().create;
    },
    get remove() {
      return writable().remove;
    },
  });
}

function fetchHelper(signalOf: () => AbortSignal): PluginContext["fetch"] {
  return (input, init) => {
    const signal = signalOf();
    const combined = init?.signal ? AbortSignal.any([signal, init.signal]) : signal;
    return fetch(input, { ...init, signal: combined });
  };
}

function extrasOf(plugin: CalendarPlugin, capabilities: ReadonlySet<PluginCapability>, bridge: PluginBridge): ContextExtras {
  const events = eventsHelper(capabilities, bridge.events);
  return {
    ...(capabilities.has(PluginCapability.Storage) ? { storage: scopedStorage(plugin.manifest.id) } : {}),
    ...(events === undefined ? {} : { events }),
    ...(capabilities.has(PluginCapability.Network) ? { fetch: fetchHelper(bridge.signal) } : {}),
  };
}

export function createPluginContext<Settings>(
  plugin: CalendarPlugin<Settings>,
  capabilities: ReadonlySet<PluginCapability>,
  bridge: PluginBridge,
): PluginContext<Settings> {
  const { state, emitter } = bridge;
  const messages = plugin.contributes.messages;
  const context: PluginContext<Settings> = {
    pluginId: plugin.manifest.id,
    get range() {
      return state.range;
    },
    settings: plugin.settings,
    get selectedEvent() {
      return state.selectedEvent;
    },
    get locale() {
      return state.viewSettings.locale;
    },
    get viewSettings() {
      return state.viewSettings;
    },
    t: (key, values) => messageOf(messages, state.viewSettings.locale, key, values),
    announce: bridge.announce,
    toast: bridge.toast,
    on: emitter.on,
    off: emitter.off,
    ...extrasOf(plugin, capabilities, bridge),
  };
  return Object.freeze(context);
}
