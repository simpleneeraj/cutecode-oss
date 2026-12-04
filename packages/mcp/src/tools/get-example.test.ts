import { describe, expect, it } from "vitest";
import { buttonComponent, manifest, mockSite } from "../mock-site.ts";
import { codeAfterHeading, getExample, getExampleInput } from "./get-example.ts";

const markdown = [
  "# Button",
  "",
  "## Examples [#examples]",
  "",
  "### Loading [#loading]",
  "",
  "Show a spinner while it saves.",
  "",
  "```tsx",
  "<Button loading>Save</Button>",
  "```",
  "",
  "### Icon toolbar [#icon-toolbar]",
  "",
  "No code here.",
  "",
  "### Sizes [#sizes]",
  "",
  "```tsx",
  '<Button size="lg">Save</Button>',
  "```",
].join("\n");

const routes = { "/components.json": manifest, "/docs/components/button.md": markdown };

describe("get_example", () => {
  it("returns the code under the example heading", async () => {
    const { site } = mockSite(routes);
    const text = await getExample(site, getExampleInput.parse({ component: "button", example: "Loading" }));
    expect(text).toBe("# Button: Loading\n\n```tsx\n<Button loading>Save</Button>\n```");
  });

  it("finds an example by its demo id", async () => {
    const { site } = mockSite(routes);
    const text = await getExample(site, getExampleInput.parse({ component: "button", example: "button/loading" }));
    expect(text).toContain("<Button loading>Save</Button>");
  });

  it("finds an example that has no demo id by its title", async () => {
    const examples = [...buttonComponent.examples, { title: "Sizes", demo: null }];
    const { site } = mockSite({ ...routes, "/components.json": { components: [{ ...buttonComponent, examples }] } });
    const text = await getExample(site, getExampleInput.parse({ component: "button", example: "Sizes" }));
    expect(text).toContain('<Button size="lg">Save</Button>');
  });

  it("lists the examples when the name is unknown", async () => {
    const { site } = mockSite(routes);
    await expect(getExample(site, getExampleInput.parse({ component: "button", example: "huge" }))).rejects.toThrow(
      "Examples: Loading, Icon toolbar.",
    );
  });

  it("explains a section with no code", async () => {
    const { site } = mockSite(routes);
    await expect(getExample(site, getExampleInput.parse({ component: "button", example: "toolbar" }))).rejects.toThrow(
      'Could not find the code for "Icon toolbar"',
    );
  });

  it("stops at the next heading", () => {
    expect(codeAfterHeading(markdown, "Icon toolbar")).toBeUndefined();
  });

  it("requires both fields", () => {
    expect(getExampleInput.safeParse({ component: "button" }).success).toBe(false);
  });
});
