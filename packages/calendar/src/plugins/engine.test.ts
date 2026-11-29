import { describe, expect, it } from "vitest";

import { createTestContext } from "../testing";
import { PluginCapability, allowedContributions, capabilitiesOf } from "./capabilities";
import { definePlugin } from "./define-plugin";
import { defineFirstPartyPlugin } from "./first-party";
import { engineOf } from "./runtime";
import type { ActivePlugin } from "./types";

const dayView = () => Promise.resolve({ default: () => null });

const resourcesDefinition = (id: string) => ({
  manifest: { id, name: "Resources", version: "1.0.0", apiVersion: 1, capabilities: [PluginCapability.Engine] },
  contributes: { engine: { dayView } },
});

const thirdParty = definePlugin(resourcesDefinition);

const firstParty = defineFirstPartyPlugin(resourcesDefinition);

function activeOf(plugin: ReturnType<typeof thirdParty>): ActivePlugin {
  const capabilities = capabilitiesOf(plugin);
  return { plugin, capabilities, contributes: allowedContributions(plugin, capabilities), context: createTestContext(plugin).context };
}

describe("engineOf", () => {
  it("renders the day view a plugin contributes", () => {
    expect(engineOf([activeOf(firstParty("cutecode.resources"))]).renderDay).toBeTypeOf("function");
  });

  it("drops the day view without the engine capability", () => {
    expect(engineOf([activeOf(thirdParty("cutecode.resources"))]).renderDay).toBeUndefined();
  });

  it("leaves the built-in day view alone without plugins", () => {
    expect(engineOf([]).renderDay).toBeUndefined();
  });
});
