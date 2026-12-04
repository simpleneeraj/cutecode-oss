import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupPrimitive,
  ToggleGroupSeparator,
  ToggleGroupVariant,
} from "./toggle-group";

function renderGroup(variant?: `${ToggleGroupVariant}`, orientation?: ToggleGroupPrimitive.Props["orientation"]) {
  return renderToStaticMarkup(
    <ToggleGroup aria-label="View" defaultValue={["grid"]} orientation={orientation} variant={variant}>
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
      <ToggleGroupSeparator />
      <ToggleGroupItem value="board">Board</ToggleGroupItem>
    </ToggleGroup>,
  );
}

describe("ToggleGroup", () => {
  it("keeps the tray and thumb by default", () => {
    const markup = renderGroup();
    expect(markup).toContain('data-variant="default"');
    expect(markup).toContain("bg-secondary p-0.5");
    expect(markup).toContain('data-slot="segment-thumb"');
    expect(markup).toContain("h-segment-medium");
  });

  it("joins the items in the outline look", () => {
    const markup = renderGroup(ToggleGroupVariant.Outline);
    expect(markup).toContain('data-variant="outline"');
    expect(markup).not.toContain('data-slot="segment-thumb"');
    expect(markup).not.toContain("bg-secondary p-0.5");
    expect(markup).not.toContain("h-segment-medium");
    expect(markup).toContain("*:not-first:rounded-s-none");
    expect(markup).toContain("*:[[data-slot=toggle]+[data-slot=toggle]]:border-s");
    expect(markup).toContain('aria-pressed="true"');
  });

  it("joins the items top to bottom when vertical", () => {
    const markup = renderGroup(ToggleGroupVariant.Outline, "vertical");
    expect(markup).toContain("flex-col");
    expect(markup).toContain("*:not-first:rounded-t-none");
    expect(markup).toContain("*:[[data-slot=toggle]+[data-slot=toggle]]:border-t");
    expect(markup).not.toContain("rounded-s-none");
  });
});
