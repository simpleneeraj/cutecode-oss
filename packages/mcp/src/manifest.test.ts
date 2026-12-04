import { describe, expect, it } from "vitest";
import { findComponent, loadManifest } from "./manifest.ts";
import { manifest, mockSite } from "./mock-site.ts";

describe("manifest", () => {
  it("loads the components and the notice", async () => {
    const { site } = mockSite({ "/components.json": manifest });
    const loaded = await loadManifest(site);
    expect(loaded.components).toHaveLength(2);
    expect(loaded.notice).toBe(manifest.notice);
  });

  it("names the field when the shape is wrong", async () => {
    const { site } = mockSite({ "/components.json": { components: [{ name: "Button" }] } });
    await expect(loadManifest(site)).rejects.toThrow(/unexpected shape[\s\S]*slug/);
  });

  it("finds a component by name, slug or registry name", () => {
    expect(findComponent(manifest, "BUTTON").slug).toBe("button");
    expect(findComponent(manifest, "@cutecode/button").slug).toBe("button");
    expect(findComponent(manifest, "dialog").name).toBe("Dialog");
  });

  it("explains an unknown component", () => {
    expect(() => findComponent(manifest, "rocket")).toThrow('No component named "rocket"');
  });
});
