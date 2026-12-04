"use client";

import { Slider } from "@cutecode/ui/components/slider";

export function SliderThumbnail() {
  return <Slider getAriaLabel={(index) => (index === 0 ? "Lowest price" : "Highest price")} defaultValue={[20, 65]} />;
}
