import { PluginCapability } from "@cutecode/calendar/plugins";
import { createTestContext } from "@cutecode/calendar/testing";
import { describe, expect, it } from "vitest";

import { resources, resourcesPluginId } from "./index";

describe("resources plugin", () => {
  it("declares only the engine capability and needs calendar 1.1", () => {
    const plugin = resources();
    expect(plugin.manifest.id).toBe(resourcesPluginId);
    expect(plugin.manifest.capabilities).toEqual([PluginCapability.Engine]);
    expect(plugin.manifest.requires).toEqual({ calendar: ">=1.1 <2" });
    expect(plugin.settingsIssues).toEqual([]);
  });

  it("swaps the day view through a lazy loader", async () => {
    const plugin = resources();
    const { engine } = plugin.contributes;
    expect(engine?.dayView).toBeTypeOf("function");
    expect(plugin.contributes.views).toBeUndefined();
    const view = await engine?.dayView?.();
    expect(view?.default).toBeTypeOf("function");
  });

  it("gets a plain context with no write helpers", () => {
    const { context } = createTestContext(resources());
    expect(context.pluginId).toBe(resourcesPluginId);
    expect(context.events).toBeUndefined();
  });
});
