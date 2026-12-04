import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { slotsIn } from "./markup.test.helpers";
import { Slider, SliderValue } from "./slider";

describe("Slider", () => {
  it("renders its data-slot parts", () => {
    const markup = renderToStaticMarkup(
      <Slider defaultValue={[20, 60]}>
        <SliderValue />
      </Slider>,
    );
    expect(slotsIn(markup)).toEqual(
      expect.arrayContaining([
        "slider",
        "slider-value",
        "slider-control",
        "slider-track",
        "slider-indicator",
        "slider-thumb",
      ]),
    );
  });

  it("names each thumb of a range by default", () => {
    const markup = renderToStaticMarkup(<Slider defaultValue={[20, 60]} />);
    expect(markup).toContain('aria-label="Thumb 1"');
    expect(markup).toContain('aria-label="Thumb 2"');
  });

  it("passes value text to each thumb", () => {
    const markup = renderToStaticMarkup(
      <Slider defaultValue={[20, 60]} getAriaValueText={(formattedValue) => `${formattedValue} percent`} />,
    );
    expect(markup).toContain('aria-valuetext="20 percent"');
    expect(markup).toContain('aria-valuetext="60 percent"');
  });
});
