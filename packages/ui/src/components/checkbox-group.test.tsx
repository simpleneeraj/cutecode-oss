import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Checkbox } from "./checkbox";
import { CheckboxGroup } from "./checkbox-group";

function renderParent(value: string[]) {
  return renderToStaticMarkup(
    <CheckboxGroup allValues={["a", "b"]} value={value}>
      <Checkbox aria-label="All" parent />
      <Checkbox aria-label="A" value="a" />
      <Checkbox aria-label="B" value="b" />
    </CheckboxGroup>,
  );
}

describe("CheckboxGroup", () => {
  it("renders its data-slot part", () => {
    expect(renderToStaticMarkup(<CheckboxGroup aria-label="Toppings" />)).toContain('data-slot="checkbox-group"');
  });

  it("marks the parent indeterminate when only some children are checked", () => {
    expect(renderParent(["a"])).toContain('aria-checked="mixed"');
  });

  it("checks the parent when every child is checked", () => {
    expect(renderParent(["a", "b"])).not.toContain('aria-checked="mixed"');
  });
});
