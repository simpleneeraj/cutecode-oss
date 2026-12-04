import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ScrollArea } from "./scroll-area";

describe("ScrollArea", () => {
  it("fills the viewport and clamps the content width by default", () => {
    const markup = renderToStaticMarkup(<ScrollArea fill>Body</ScrollArea>);
    expect(markup).toContain('style="min-width:0" data-slot="scroll-area-content" class="size-full"');
    expect(markup).toContain("overscroll-y-contain");
  });

  it("lets content set its own width and chain scrolling when asked", () => {
    const markup = renderToStaticMarkup(
      <ScrollArea clampContentMinWidth={false} overscrollContain={false}>
        Body
      </ScrollArea>,
    );
    expect(markup).not.toContain("min-width:0");
    expect(markup).not.toContain("overscroll-y-contain");
  });
});
