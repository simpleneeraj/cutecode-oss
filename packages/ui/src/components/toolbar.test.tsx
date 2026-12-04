import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Button } from "./button";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "./toolbar";

function readClassOf(markup: string, slot: string) {
  const tag = markup.match(new RegExp(`<[^>]*data-slot="${slot}"[^>]*>`))?.[0] ?? "";
  return tag.match(/class="([^"]*)"/)?.[1] ?? "";
}

function renderEditorToolbar() {
  return renderToStaticMarkup(
    <Toolbar aria-label="Formatting">
      <ToolbarGroup>
        <ToolbarButton aria-label="Bold" size="sm">
          B
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="/docs">Docs</ToolbarLink>
      <ToolbarInput aria-label="Find" />
    </Toolbar>,
  );
}

describe("Toolbar", () => {
  it("renders every slot", () => {
    const markup = renderEditorToolbar();

    for (const slot of [
      "toolbar",
      "toolbar-group",
      "toolbar-button",
      "toolbar-separator",
      "toolbar-link",
      "toolbar-input",
    ]) {
      expect(markup).toContain(`data-slot="${slot}"`);
    }
  });

  it("nests the child radius inside the bar radius", () => {
    const markup = renderEditorToolbar();

    expect(readClassOf(markup, "toolbar").split(" ")).toEqual(
      expect.arrayContaining(["rounded-density-surface", "p-1"]),
    );
    for (const slot of ["toolbar-button", "toolbar-link", "toolbar-input"]) {
      expect(readClassOf(markup, slot)).toContain("rounded-density-surface-inner");
    }
  });

  it("gives buttons and links the ghost tone at density heights", () => {
    const markup = renderEditorToolbar();

    expect(readClassOf(markup, "toolbar-button")).toContain("h-control-small");
    expect(readClassOf(markup, "toolbar-button")).toContain("hover:bg-muted");
    expect(readClassOf(markup, "toolbar-link")).toContain("h-control-medium");
    expect(readClassOf(markup, "toolbar-input")).toContain("h-control-medium");
  });

  it("keeps the rendered element's look when render is passed", () => {
    const markup = renderToStaticMarkup(
      <Toolbar aria-label="Search">
        <ToolbarButton render={<Button size="sm" />}>Find</ToolbarButton>
      </Toolbar>,
    );
    const buttonClass = readClassOf(markup, "toolbar-button");

    expect(buttonClass).toContain("bg-primary");
    expect(buttonClass).toContain("h-control-small");
    expect(buttonClass).toContain("rounded-density-surface-inner");
    expect(buttonClass).not.toContain("hover:bg-muted");
  });

  it("marks a loading button busy and shows the spinner", () => {
    const markup = renderToStaticMarkup(
      <Toolbar aria-label="Formatting">
        <ToolbarButton loading>Save</ToolbarButton>
      </Toolbar>,
    );
    const tag = markup.match(/<[^>]*data-slot="toolbar-button"[^>]*>/)?.[0] ?? "";

    expect(tag).toContain('aria-busy="true"');
    expect(tag).toContain('aria-disabled="true"');
    expect(tag).toContain('data-loading=""');
    expect(readClassOf(markup, "toolbar-button")).toContain("data-loading:text-transparent");
    expect(markup).toContain('data-slot="button-loading-indicator"');
  });
});
