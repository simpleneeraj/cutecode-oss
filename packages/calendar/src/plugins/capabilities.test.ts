import { describe, expect, it } from "vitest";

import { PluginCapability, allowedContributions, capabilitiesOf, effectiveCapabilities } from "./capabilities";
import { definePlugin } from "./define-plugin";
import { defineFirstPartyPlugin } from "./first-party";
import { isFirstPartyPlugin } from "./first-party-marks";

const load = () => Promise.resolve({ default: () => null });

const sampleDefinition = (id: string) => ({
  manifest: {
    id,
    name: "Sample",
    version: "1.0.0",
    apiVersion: 1,
    capabilities: [PluginCapability.UiToolbar, PluginCapability.Network, PluginCapability.Engine],
  },
  contributes: {
    toolbar: [{ id: "item", load }],
    panel: [{ id: "panel", load }],
    engine: { constraints: [] },
  },
});

const sample = definePlugin(sampleDefinition);

const firstPartySample = defineFirstPartyPlugin(sampleDefinition);

describe("effectiveCapabilities", () => {
  it("keeps the manifest when the app gives no allowlist", () => {
    const capabilities = capabilitiesOf(firstPartySample("cutecode.sample"));
    expect([...capabilities]).toEqual([PluginCapability.UiToolbar, PluginCapability.Network, PluginCapability.Engine]);
  });

  it("intersects the manifest with the allowlist", () => {
    const capabilities = effectiveCapabilities(sample("acme.sample").manifest, { "acme.sample": [PluginCapability.UiToolbar] });
    expect([...capabilities]).toEqual([PluginCapability.UiToolbar]);
  });

  it("allows engine only for plugins built by the first-party factory or an allowlist", () => {
    expect(capabilitiesOf(sample("acme.sample")).has(PluginCapability.Engine)).toBe(false);
    expect(capabilitiesOf(sample("cutecode.sample")).has(PluginCapability.Engine)).toBe(false);
    expect(capabilitiesOf(firstPartySample("acme.sample")).has(PluginCapability.Engine)).toBe(true);
    const allowed = { "acme.sample": [PluginCapability.Engine, PluginCapability.UiToolbar] };
    expect(capabilitiesOf(sample("acme.sample"), allowed).has(PluginCapability.Engine)).toBe(true);
    expect(effectiveCapabilities(sample("acme.sample").manifest, allowed).has(PluginCapability.Engine)).toBe(true);
  });

  it("does not trust a copy of a first-party plugin", () => {
    const original = firstPartySample("cutecode.sample");
    const copy = { ...original };
    expect(isFirstPartyPlugin(original)).toBe(true);
    expect(isFirstPartyPlugin(copy)).toBe(false);
    expect(Object.isFrozen(original)).toBe(true);
    expect(capabilitiesOf(copy).has(PluginCapability.Engine)).toBe(false);
  });

  it("gives nothing to a plugin missing from a given allowlist", () => {
    const allowlist = { "acme.other": [PluginCapability.UiToolbar] };
    expect([...capabilitiesOf(sample("acme.sample"), allowlist)]).toEqual([]);
    expect([...capabilitiesOf(firstPartySample("cutecode.sample"), allowlist)]).toEqual([]);
  });

  it("still lets the allowlist narrow a first-party plugin", () => {
    const capabilities = capabilitiesOf(firstPartySample("cutecode.sample"), { "cutecode.sample": [PluginCapability.UiToolbar] });
    expect([...capabilities]).toEqual([PluginCapability.UiToolbar]);
  });
});

describe("allowedContributions", () => {
  it("drops contributions whose capability is missing", () => {
    const plugin = sample("acme.sample");
    const contributes = allowedContributions(plugin, effectiveCapabilities(plugin.manifest));
    expect(contributes.toolbar).toHaveLength(1);
    expect(contributes.panel).toBeUndefined();
    expect(contributes.engine).toBeUndefined();
  });
});
