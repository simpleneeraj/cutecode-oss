import { describe, expect, it } from "vitest";

import { createTestContext } from "../testing";
import { PluginCapability, allowedContributions, effectiveCapabilities } from "./capabilities";
import { definePlugin } from "./define-plugin";
import { engineOf } from "./runtime";
import type { ActivePlugin } from "./types";

const dayView = () => Promise.resolve({ default: () => null });

const resources = definePlugin((id: string) => ({
  manifest: { id, name: "Resources", version: "1.0.0", apiVersion: 1, capabilities: [PluginCapability.Engine] },
  contributes: { engine: { dayView } },
}));

function activeOf(id: string): ActivePlugin {
  const plugin = resources(id);
  const capabilities = effectiveCapabilities(plugin.manifest);
  return { plugin, capabilities, contributes: allowedContributions(plugin, capabilities), context: createTestContext(plugin).context };
}

describe("engineOf", () => {
  it("renders the day view a plugin contributes", () => {
    expect(engineOf([activeOf("cutecode.resources")]).renderDay).toBeTypeOf("function");
  });

  it("drops the day view without the engine capability", () => {
    expect(engineOf([activeOf("acme.resources")]).renderDay).toBeUndefined();
  });

  it("leaves the built-in day view alone without plugins", () => {
    expect(engineOf([]).renderDay).toBeUndefined();
  });
});
