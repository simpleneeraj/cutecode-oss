"use client";

import { Label } from "@cutecode/ui/components/label";
import { Slider, SliderValue } from "@cutecode/ui/components/slider";

const priceFormat: Intl.NumberFormatOptions = { currency: "USD", maximumFractionDigits: 0, style: "currency" };

export function SliderRange() {
  return (
    <Slider
      className="max-w-xs"
      defaultValue={[80, 320]}
      format={priceFormat}
      getAriaLabel={(index) => (index === 0 ? "Lowest price" : "Highest price")}
      max={500}
      minStepsBetweenValues={2}
      step={10}
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <Label>Price range</Label>
        <SliderValue />
      </div>
    </Slider>
  );
}
