import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "./collapsible";
import { slotsIn } from "./markup.test.helpers";

function renderCollapsible(open: boolean) {
  return renderToStaticMarkup(
    <Collapsible open={open}>
      <CollapsibleTrigger>Details</CollapsibleTrigger>
      <CollapsiblePanel>Hidden body</CollapsiblePanel>
    </Collapsible>,
  );
}

describe("Collapsible", () => {
  it("renders its data-slot parts", () => {
    expect(slotsIn(renderCollapsible(true))).toEqual(
      expect.arrayContaining(["collapsible", "collapsible-trigger", "collapsible-panel"]),
    );
  });

  it("shows the panel and marks the trigger expanded when open", () => {
    const markup = renderCollapsible(true);
    expect(markup).toContain('aria-expanded="true"');
    expect(markup).toContain("Hidden body");
  });

  it("hides the panel and marks the trigger collapsed when closed", () => {
    const markup = renderCollapsible(false);
    expect(markup).toContain('aria-expanded="false"');
    expect(markup).not.toContain("Hidden body");
  });
});
