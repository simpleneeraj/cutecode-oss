"use client";

import { Button } from "@cutecode/ui/components/button";
import { Slider } from "@cutecode/ui/components/slider";
import { useState } from "react";

const bands = ["60 Hz", "250 Hz", "1 kHz", "4 kHz", "16 kHz"];
const flatGains = bands.map(() => 0);
const gainRange = { max: 12, min: -12 };

function formatGain(gain: number) {
  return gain > 0 ? `+${gain}` : String(gain);
}

function readFirstValue(value: number | readonly number[]) {
  return typeof value === "number" ? value : value[0];
}

export function SliderEqualizer() {
  const [gains, setGains] = useState([4, 2, 0, -2, 3]);

  function changeGain(bandIndex: number, gain: number) {
    setGains((current) => current.map((value, index) => (index === bandIndex ? gain : value)));
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-4 sm:gap-6">
        {bands.map((band, index) => (
          <div className="flex flex-col items-center gap-2" key={band}>
            <span className="text-density-footnote text-foreground tabular-nums">{formatGain(gains[index])}</span>
            <Slider
              getAriaLabel={() => `${band} gain in decibels`}
              className="h-44"
              max={gainRange.max}
              min={gainRange.min}
              onValueChange={(value) => changeGain(index, readFirstValue(value))}
              orientation="vertical"
              value={gains[index]}
            />
            <span className="text-density-footnote whitespace-nowrap text-muted-foreground">{band}</span>
          </div>
        ))}
      </div>
      <Button onClick={() => setGains(flatGains)} size="sm" variant="gray">
        Reset to flat
      </Button>
    </div>
  );
}
