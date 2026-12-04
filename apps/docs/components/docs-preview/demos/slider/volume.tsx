"use client";

import { Slider } from "@cutecode/ui/components/slider";
import { Toggle } from "@cutecode/ui/components/toggle";
import { VolumeCrossIcon } from "@solar-icons/react/linear/volume-cross";
import { VolumeLoudIcon } from "@solar-icons/react/linear/volume-loud";
import { useState } from "react";

function readFirstValue(value: number | readonly number[]) {
  return typeof value === "number" ? value : value[0];
}

export function SliderVolume() {
  const [volume, setVolume] = useState(60);
  const [isMuted, setIsMuted] = useState(false);
  const shownVolume = isMuted ? 0 : volume;

  function changeVolume(value: number | readonly number[]) {
    const nextVolume = readFirstValue(value);
    const isAudible = nextVolume > 0;
    if (isAudible) {
      setVolume(nextVolume);
    }
    setIsMuted(!isAudible);
  }

  return (
    <div className="flex w-full max-w-xs min-w-0 items-center gap-3">
      <Toggle aria-label="Mute" onPressedChange={setIsMuted} pressed={isMuted}>
        {isMuted ? <VolumeCrossIcon aria-hidden="true" /> : <VolumeLoudIcon aria-hidden="true" />}
      </Toggle>
      <Slider getAriaLabel={() => "Volume"} onValueChange={changeVolume} value={shownVolume} />
      <span className="w-8 shrink-0 text-end text-density-subheadline text-muted-foreground tabular-nums">
        {shownVolume}
      </span>
    </div>
  );
}
