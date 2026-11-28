import { describe, expect, it } from "vitest";

import { scopedStorage, storagePrefix, type StorageBackend } from "./storage";

function memoryBackend() {
  const values = new Map<string, string>();
  const backend: StorageBackend = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
  };
  return { values, backend };
}

const throwing: StorageBackend = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("blocked");
  },
  removeItem: () => {
    throw new Error("blocked");
  },
};

describe("scopedStorage", () => {
  it("prefixes keys with the plugin id", () => {
    const { values, backend } = memoryBackend();
    const storage = scopedStorage("acme.weather", backend);
    storage.set("unit", "celsius");
    expect(values.get(`${storagePrefix}acme.weather.unit`)).toBe("celsius");
    expect(storage.get("unit")).toBe("celsius");
    storage.remove("unit");
    expect(storage.get("unit")).toBeNull();
  });

  it("falls back to memory when storage throws", () => {
    const storage = scopedStorage("acme.weather", throwing);
    storage.set("unit", "fahrenheit");
    expect(storage.get("unit")).toBe("fahrenheit");
  });

  it("works without any storage", () => {
    const storage = scopedStorage("acme.weather", null);
    storage.set("unit", "celsius");
    expect(storage.get("unit")).toBe("celsius");
  });
});
