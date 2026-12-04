"use client";

import { Label } from "@cutecode/ui/components/label";
import { Slider } from "@cutecode/ui/components/slider";
import { useId, useState } from "react";

enum TextSize {
  Small = "Small",
  Default = "Default",
  Large = "Large",
  Larger = "Larger",
}

const textSizes = Object.values(TextSize);

function readTextSize(_formattedValue: string, value: number) {
  return textSizes[value] ?? "";
}

function readFirstValue(value: number | readonly number[]) {
  return typeof value === "number" ? value : value[0];
}

export function SliderMarks() {
  const [sizeIndex, setSizeIndex] = useState(1);
  const labelId = useId();

  return (
    <div className="flex w-full max-w-xs min-w-0 flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <Label id={labelId}>Text size</Label>
        <span className="text-density-subheadline text-muted-foreground">{textSizes[sizeIndex]}</span>
      </div>
      <Slider
        aria-labelledby={labelId}
        getAriaValueText={readTextSize}
        max={textSizes.length - 1}
        onValueChange={(value) => setSizeIndex(readFirstValue(value))}
        value={sizeIndex}
      />
      <div aria-hidden="true" className="flex justify-between gap-2 text-density-footnote text-muted-foreground">
        {textSizes.map((size) => (
          <span key={size}>{size}</span>
        ))}
      </div>
    </div>
  );
}
