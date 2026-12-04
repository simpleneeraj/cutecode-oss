"use client";

import { Slider } from "@cutecode/ui/components/slider";

export function SliderUsage() {
  return <Slider getAriaLabel={() => "Volume"} defaultValue={40} max={100} min={0} />;
}
