import { logPluginError } from "./safe-call";
import type { PluginEventMap, PluginEventName, PluginListener } from "./types";

type ListenerSets = { [Name in PluginEventName]: Set<PluginListener<Name>> };

export type PluginEmitter = {
  on: <Name extends PluginEventName>(name: Name, listener: PluginListener<Name>) => () => void;
  off: <Name extends PluginEventName>(name: Name, listener: PluginListener<Name>) => void;
  emit: <Name extends PluginEventName>(name: Name, payload: PluginEventMap[Name]) => void;
};

const emitterCopy = {
  owner: "emitter",
};

export function createEmitter(): PluginEmitter {
  const listeners: ListenerSets = {
    rangeChange: new Set(),
    viewChange: new Set(),
    eventSelect: new Set(),
    localeChange: new Set(),
  };
  const setOf = <Name extends PluginEventName>(name: Name): Set<PluginListener<Name>> => listeners[name];
  const off: PluginEmitter["off"] = (name, listener) => {
    setOf(name).delete(listener);
  };
  const on: PluginEmitter["on"] = (name, listener) => {
    setOf(name).add(listener);
    return () => off(name, listener);
  };
  const emit: PluginEmitter["emit"] = (name, payload) => {
    for (const listener of setOf(name)) {
      try {
        listener(payload);
      } catch (error) {
        logPluginError(emitterCopy.owner, name, error);
      }
    }
  };
  return { on, off, emit };
}
