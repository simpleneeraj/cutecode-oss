import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { slotsIn } from "./markup.test.helpers";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "./number-field";

function renderNumberField(value: number) {
  return renderToStaticMarkup(
    <NumberField max={10} min={0} value={value}>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput aria-label="Quantity" />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>,
  );
}

function isDisabled(markup: string, slot: string) {
  return new RegExp(`<button[^>]*aria-disabled="true"[^>]*data-slot="${slot}"`).test(markup);
}

describe("NumberField", () => {
  it("renders its data-slot parts", () => {
    expect(slotsIn(renderNumberField(2))).toEqual(
      expect.arrayContaining([
        "number-field",
        "number-field-group",
        "number-field-decrement",
        "number-field-input",
        "number-field-increment",
      ]),
    );
  });

  it("disables the increment stepper at max", () => {
    const markup = renderNumberField(10);
    expect(isDisabled(markup, "number-field-increment")).toBe(true);
    expect(isDisabled(markup, "number-field-decrement")).toBe(false);
  });

  it("marks the stepper at min with data-disabled", () => {
    expect(renderNumberField(0)).toMatch(/<button[^>]*data-disabled[^>]*data-slot="number-field-decrement"/);
  });

  it("disables the decrement stepper at min", () => {
    const markup = renderNumberField(0);
    expect(isDisabled(markup, "number-field-decrement")).toBe(true);
    expect(isDisabled(markup, "number-field-increment")).toBe(false);
  });
});
