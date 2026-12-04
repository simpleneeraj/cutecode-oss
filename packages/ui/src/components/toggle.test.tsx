import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Toggle } from "./toggle";

function readToggleTag(markup: string) {
  return markup.match(/<[^>]*data-slot="toggle"[^>]*>/)?.[0] ?? "";
}

describe("Toggle", () => {
  it("renders without loading markup by default", () => {
    const markup = renderToStaticMarkup(<Toggle aria-label="Bold">B</Toggle>);

    expect(readToggleTag(markup)).not.toContain("aria-busy");
    expect(markup).not.toContain("button-loading-indicator");
  });

  it("marks a loading toggle busy and shows the spinner", () => {
    const markup = renderToStaticMarkup(
      <Toggle aria-label="Bold" loading>
        B
      </Toggle>,
    );
    const tag = readToggleTag(markup);

    expect(tag).toContain('aria-busy="true"');
    expect(tag).toContain('aria-disabled="true"');
    expect(tag).toContain('data-loading=""');
    expect(tag).toContain("data-loading:text-transparent");
    expect(markup).toContain('data-slot="button-loading-indicator"');
  });
});
