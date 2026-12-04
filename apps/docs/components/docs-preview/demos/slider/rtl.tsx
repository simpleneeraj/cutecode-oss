"use client";

import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Slider } from "@cutecode/ui/components/slider";

export function SliderRtl() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl">
        <Slider getAriaLabel={() => "Volume"} defaultValue={30} />
      </div>
    </DirectionProvider>
  );
}
