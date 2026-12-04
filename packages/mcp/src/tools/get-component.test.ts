import { describe, expect, it } from "vitest";
import { manifest, mockSite } from "../mock-site.ts";
import { getComponent, getComponentInput } from "./get-component.ts";

const routes = {
  "/components.json": manifest,
  "/docs/components/button.md": "# Button\n\nButton is a control.",
  "/docs/components/dialog.md": "# Dialog\n\nDialog is a window.",
  "/r/button.json": { files: [{ path: "components/ui/button.tsx", content: "export function Button() {}" }] },
};

describe("get_component", () => {
  it("returns the summary and the docs Markdown", async () => {
    const { site, requested } = mockSite(routes);
    const text = await getComponent(site, getComponentInput.parse({ name: "button" }));
    expect(text).toContain(manifest.notice);
    expect(text).toContain("- Install: `npx shadcn@latest add @cutecode/button`");
    expect(text).toContain("- Parts: Button");
    expect(text).toContain("- Dependencies: @base-ui/react");
    expect(text).toContain("- Registry dependencies: @cutecode/utils");
    expect(text).toContain("- Examples: Loading, Icon toolbar");
    expect(text).toContain("Button is a control.");
    expect(text).not.toContain("# Source");
    expect(requested).toContain("http://localhost:4100/docs/components/button.md");
  });

  it("adds the registry source from the local site when asked", async () => {
    const { site, requested } = mockSite(routes);
    const text = await getComponent(site, getComponentInput.parse({ name: "button", includeSource: true }));
    expect(text).toContain("## components/ui/button.tsx\n\n```tsx\nexport function Button() {}\n```");
    expect(requested).toContain("http://localhost:4100/r/button.json");
  });

  it("says when a component is not in the registry", async () => {
    const { site } = mockSite(routes);
    const text = await getComponent(site, getComponentInput.parse({ name: "dialog" }));
    expect(text).toContain("- Install: not in the registry.");
    await expect(getComponent(site, getComponentInput.parse({ name: "dialog", includeSource: true }))).rejects.toThrow(
      "Dialog has no registry item",
    );
  });

  it("explains a missing docs page", async () => {
    const { site } = mockSite({ "/components.json": manifest });
    await expect(getComponent(site, getComponentInput.parse({ name: "button" }))).rejects.toThrow(
      "button.md returned 404",
    );
  });

  it("rejects an empty name", () => {
    expect(getComponentInput.safeParse({ name: "" }).success).toBe(false);
  });
});
