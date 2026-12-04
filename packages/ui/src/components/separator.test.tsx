import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, expectTypeOf, it } from "vitest";

import { slotsIn } from "./markup.test.helpers";
import { Separator } from "./separator";

describe("Separator", () => {
  it("renders its slot with the caller's classes", () => {
    const markup = renderToStaticMarkup(<Separator className="my-4" />);
    expect(slotsIn(markup)).toEqual(["separator"]);
    expect(markup).toMatch(/class="[^"]*\bmy-4\b/);
  });

  it("takes className as a string only", () => {
    expectTypeOf<ComponentProps<typeof Separator>["className"]>().toEqualTypeOf<string | undefined>();
  });
});
