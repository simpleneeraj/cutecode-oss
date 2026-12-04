import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { slotsIn } from "./markup.test.helpers";
import { SegmentedControl, SegmentedControlItem } from "./segmented-control";

function renderBillingPeriod() {
  return renderToStaticMarkup(
    <SegmentedControl aria-label="Billing period" defaultValue="yearly">
      <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
      <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
    </SegmentedControl>,
  );
}

describe("SegmentedControl", () => {
  it("renders its data-slot parts", () => {
    expect(slotsIn(renderBillingPeriod())).toEqual(
      expect.arrayContaining(["segmented-control", "segmented-control-item", "segment-thumb"]),
    );
  });

  it("draws the thumb only in the checked item", () => {
    const markup = renderBillingPeriod();
    expect(markup.match(/data-slot="segment-thumb"/g)).toHaveLength(1);
    expect(markup).toMatch(/<button[^>]*aria-checked="true"[^>]*>.*?segment-thumb.*?Yearly/);
  });

  it("renders each item as a radio button that never submits a form", () => {
    const markup = renderToStaticMarkup(
      <SegmentedControl aria-label="View" size="sm">
        <SegmentedControlItem value="list">List</SegmentedControlItem>
      </SegmentedControl>,
    );
    expect(markup).toMatch(/<button[^>]*type="button"[^>]*role="radio"|<button[^>]*role="radio"[^>]*type="button"/);
    expect(markup).toContain('data-size="sm"');
  });

  it("keeps the thumb and button type when the item has a custom render", () => {
    const markup = renderToStaticMarkup(
      <SegmentedControl aria-label="Billing period" defaultValue="yearly">
        <SegmentedControlItem render={<button data-custom="" />} value="yearly">
          Yearly
        </SegmentedControlItem>
      </SegmentedControl>,
    );
    expect(markup).toMatch(/<button[^>]*data-custom=""[^>]*>.*?segment-thumb.*?Yearly/);
    expect(markup).toContain('type="button"');
    expect(markup).toContain('data-slot="segmented-control-item"');
  });
});
