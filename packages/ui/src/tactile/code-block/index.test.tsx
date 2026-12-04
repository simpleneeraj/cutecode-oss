import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CodeBlock } from ".";

describe("CodeBlock", () => {
  it("announces the highlighted line to screen readers", () => {
    const markup = renderToStaticMarkup(<CodeBlock highlightedLine={2} lines={["one", "two", "three"]} />);
    expect(markup.match(/Highlighted line: /g)).toHaveLength(1);
    expect(markup).toMatch(/data-highlighted="true"[^>]*><span aria-hidden="true"[^>]*>2<\/span><span class="sr-only select-none">Highlighted line: <\/span>/);
  });

  it("adds no marker when no line is highlighted", () => {
    const markup = renderToStaticMarkup(<CodeBlock lines={["one", "two"]} />);
    expect(markup).not.toContain("Highlighted line");
  });
});
