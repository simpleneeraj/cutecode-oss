import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Combobox, ComboboxContext, ComboboxInput, ComboboxPrimitive, createComboboxItems } from "./combobox";
import { slotsIn } from "./markup.test.helpers";

describe("Combobox", () => {
  it("renders its input slots", () => {
    const markup = renderToStaticMarkup(
      <Combobox items={["Apple"]}>
        <ComboboxInput aria-label="Fruit" showClear startAddon="S" />
      </Combobox>,
    );
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "input-group",
        "combobox-start-addon",
        "combobox-input",
        "input-group-addon",
        "combobox-trigger",
      ]),
    );
  });

  it("re-exports the Base UI items helper and the chips context", () => {
    expect(createComboboxItems).toBe(ComboboxPrimitive.createItems);
    expect(ComboboxContext).toBeDefined();
  });
});
