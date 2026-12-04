"use client";

import { Slider } from "@cutecode/ui/components/slider";

export function SliderPreview() {
  return <Slider getAriaLabel={() => "Volume"} defaultValue={40} />;
}
