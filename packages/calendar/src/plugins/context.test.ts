import { describe, expect, it } from "vitest";

import { createTestContext, makeSettings } from "../testing";
import { PluginCapability } from "./capabilities";
import { definePlugin } from "./define-plugin";
import { createPluginSession, type SessionLatest } from "./session";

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

  it("carries the resolved view settings", () => {
    const settings = makeSettings({ locale: "de-AT" });
    const { context } = createTestContext(withCapabilities([]), { settings });
    expect(context.viewSettings).toBe(settings);
    expect(context.locale).toBe("de-AT");
  });

  it("offers write helpers only for the handlers the calendar has", () => {
    const plugin = withCapabilities([PluginCapability.EventsWrite]);
    const latestOf = (props: SessionLatest["props"]): SessionLatest => ({ props, events: [], speak: () => undefined, toast: () => undefined });
    const input = { plugins: [plugin], settings: makeSettings(), previous: null };
    const bare = createPluginSession({ ...input, latest: latestOf({ events: [] }) }).active[0]?.context.events;
    expect([bare?.create, bare?.update, bare?.remove]).toEqual([undefined, undefined, undefined]);
    const session = createPluginSession({ ...input, latest: latestOf({ events: [], onEventCreate: () => undefined }) });
    const events = session.active[0]?.context.events;
    expect(events?.create).toBeTypeOf("function");
    expect(events?.update).toBeUndefined();
    session.sync(latestOf({ events: [] }), makeSettings());
    expect(events?.create).toBeUndefined();
  });
});
