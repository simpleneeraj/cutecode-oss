import { describe, expect, it } from "vitest";

import { PluginCapability, allowedContributions, effectiveCapabilities } from "./capabilities";
import { definePlugin } from "./define-plugin";

const load = () => Promise.resolve({ default: () => null });

const sample = definePlugin((id: string) => ({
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
}));

describe("effectiveCapabilities", () => {
  it("keeps the manifest when the app gives no allowlist", () => {
    const capabilities = effectiveCapabilities(sample("cutecode.sample").manifest);
    expect([...capabilities]).toEqual([PluginCapability.UiToolbar, PluginCapability.Network, PluginCapability.Engine]);
  });

  it("intersects the manifest with the allowlist", () => {
    const capabilities = effectiveCapabilities(sample("acme.sample").manifest, { "acme.sample": [PluginCapability.UiToolbar] });
    expect([...capabilities]).toEqual([PluginCapability.UiToolbar]);
  });

  it("allows engine only for first-party ids or an allowlist", () => {
    expect(effectiveCapabilities(sample("acme.sample").manifest).has(PluginCapability.Engine)).toBe(false);
    expect(effectiveCapabilities(sample("cutecode.sample").manifest).has(PluginCapability.Engine)).toBe(true);
    const allowed = { "acme.sample": [PluginCapability.Engine, PluginCapability.UiToolbar] };
    expect(effectiveCapabilities(sample("acme.sample").manifest, allowed).has(PluginCapability.Engine)).toBe(true);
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
