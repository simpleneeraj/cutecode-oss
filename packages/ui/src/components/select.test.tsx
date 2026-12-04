import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Field } from "./field";
import { slotsIn } from "./markup.test.helpers";
import { Select, SelectLabel, SelectTrigger, SelectValue } from "./select";

describe("Select", () => {
  it("renders a label slot", () => {
    const markup = renderToStaticMarkup(
      <Select>
        <SelectLabel>Fruit</SelectLabel>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
      </Select>,
    );
    expect(slotsIn(markup)).toEqual(expect.arrayContaining(["select-label", "select-trigger"]));
  });

  it("marks the trigger invalid inside an invalid field", () => {
    const markup = renderToStaticMarkup(
      <Field invalid>
        <Select>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
        </Select>
      </Field>,
    );
    expect(markup).toMatch(
      /aria-invalid="true"[^>]*data-slot="select-trigger"|data-slot="select-trigger"[^>]*aria-invalid="true"/,
    );
    expect(markup).toContain("aria-invalid:inset-ring-destructive/36");
  });

  it("nests the trigger radius inside a toolbar", () => {
    const markup = renderToStaticMarkup(
      <Select>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
      </Select>,
    );
    expect(markup).toContain("in-data-[slot=toolbar]:rounded-density-surface-inner");
    expect(markup).not.toContain("in-data-[slot=toolbar]:rounded-control");
  });
});
