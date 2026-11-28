import type { PluginId, PluginStorage } from "./types";

export const storagePrefix = "cutecode.plugin.";

export type StorageBackend = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function browserStorage(): StorageBackend | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

export function scopedStorage(pluginId: PluginId, backend: StorageBackend | null = browserStorage()): PluginStorage {
  const memory = new Map<string, string>();
  const keyOf = (key: string) => `${storagePrefix}${pluginId}.${key}`;
  return {
    get: (key) => {
      try {
        return backend?.getItem(keyOf(key)) ?? memory.get(key) ?? null;
      } catch {
        return memory.get(key) ?? null;
      }
    },
    set: (key, value) => {
      memory.set(key, value);
      try {
        backend?.setItem(keyOf(key), value);
      } catch {
        return;
      }
    },
    remove: (key) => {
      memory.delete(key);
      try {
        backend?.removeItem(keyOf(key));
      } catch {
        return;
      }
    },
  };
}
