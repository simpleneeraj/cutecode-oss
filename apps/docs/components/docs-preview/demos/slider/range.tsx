"use client";

import { Slider, SliderValue } from "@cutecode/ui/components/slider";
import { Label } from "@cutecode/ui/components/label";

export function SliderRange() {
  return (
    <Slider defaultValue={[25, 75]} getAriaLabel={(index) => (index === 0 ? "Lowest price" : "Highest price")}>
      <div className="mb-2 flex items-center justify-between">
        <Label>Price range</Label>
        <SliderValue />
      </div>
    </Slider>
  );
}
