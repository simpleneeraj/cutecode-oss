import { describe, expect, it } from "vitest";
import { manifest, mockSite } from "../mock-site.js";
import { parseLlmsPages, searchComponents, searchComponentsInput } from "./search-components.js";

const llms = [
  "# Docs",
  "- [Installation](https://cuteui.dev/docs/installation): Add CuteUI parts to your React app with the shadcn CLI.",
  "- [Button](https://cuteui.dev/docs/components/button): A React button.",
  "- [Calendar](https://cuteui.dev/docs/calendar/date-picker)",
].join("\n");

const routes = { "/components.json": manifest, "/llms.txt": llms };

describe("search_components", () => {
  it("ranks components by name, parts and description", async () => {
    const { site } = mockSite(routes);
    const text = await searchComponents(site, searchComponentsInput.parse({ query: "dialog popup" }));
    expect(text).toContain("- Dialog (dialog)");
    expect(text).not.toContain("- Button (button)");
  });

  it("finds docs pages that are not components", async () => {
    const { site } = mockSite(routes);
    const text = await searchComponents(site, searchComponentsInput.parse({ query: "shadcn" }));
    expect(text).toContain("- Installation: https://cuteui.dev/docs/installation");
    expect(text).toContain("No component matches.");
  });

  it("does not repeat component pages as docs pages", async () => {
    const { site } = mockSite(routes);
    const text = await searchComponents(site, searchComponentsInput.parse({ query: "button" }));
    expect(text).toContain("No docs page matches.");
  });

  it("says when nothing matches", async () => {
    const { site } = mockSite(routes);
    expect(await searchComponents(site, searchComponentsInput.parse({ query: "rocket" }))).toContain(
      'Nothing matches "rocket"',
    );
  });

  it("parses llms.txt links with and without descriptions", () => {
    expect(parseLlmsPages(llms)).toHaveLength(3);
  });

  it("rejects a blank query and a large limit", () => {
    expect(searchComponentsInput.safeParse({ query: "  " }).success).toBe(false);
    expect(searchComponentsInput.safeParse({ query: "a", limit: 500 }).success).toBe(false);
  });
});
