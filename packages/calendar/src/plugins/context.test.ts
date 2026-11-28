import { describe, expect, it } from "vitest";

import { createTestContext } from "../testing";
import { PluginCapability } from "./capabilities";
import { definePlugin } from "./define-plugin";

const withCapabilities = definePlugin((capabilities: PluginCapability[]) => ({
  manifest: { id: "acme.test", name: "Test", version: "1.0.0", apiVersion: 1, capabilities },
  contributes: { messages: { en: { hello: "Hello {name}" }, de: { hello: "Hallo {name}" } } },
}));

describe("plugin context", () => {
  it("has no helpers without capabilities", () => {
    const { context } = createTestContext(withCapabilities([]));
    expect(context.fetch).toBeUndefined();
    expect(context.events).toBeUndefined();
    expect(context.storage).toBeUndefined();
    expect("fetch" in context).toBe(false);
  });

  it("exposes only the helpers the manifest declares", () => {
    const { context } = createTestContext(withCapabilities([PluginCapability.EventsRead, PluginCapability.Storage]));
    expect(context.events?.list?.()).toEqual([]);
    expect(context.events?.update).toBeUndefined();
    expect(context.storage).toBeDefined();
    expect(context.fetch).toBeUndefined();
  });

  it("routes writes with events.write", () => {
    const test = createTestContext(withCapabilities([PluginCapability.EventsWrite]));
    expect(test.context.events?.list).toBeUndefined();
    expect(test.context.events?.update).toBeTypeOf("function");
  });

  it("is frozen", () => {
    const { context } = createTestContext(withCapabilities([PluginCapability.Network]));
    expect(Object.isFrozen(context)).toBe(true);
    expect(context.fetch).toBeTypeOf("function");
  });

  it("translates with the calendar locale", () => {
    expect(createTestContext(withCapabilities([]), { locale: "de-AT" }).context.t("hello", { name: "Ana" })).toBe("Hallo Ana");
    expect(createTestContext(withCapabilities([])).context.t("hello", { name: "Ana" })).toBe("Hello Ana");
  });
});
