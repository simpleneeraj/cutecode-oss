import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Badge } from "./badge";

describe("Badge", () => {
  it("drops the shadow and pointer events when disabled", () => {
    const markup = renderToStaticMarkup(<Badge variant="outline">New</Badge>);

    for (const className of [
      "disabled:shadow-none",
      "data-disabled:shadow-none",
      "aria-disabled:shadow-none",
      "aria-disabled:pointer-events-none",
      "aria-disabled:opacity-64",
    ]) {
      expect(markup).toContain(className);
    }
  });
});
