"use client";

import { Card } from "@cutecode/ui/components/card";
import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";
import { MonitorIcon } from "@solar-icons/react/linear/monitor";
import { MoonIcon } from "@solar-icons/react/linear/moon";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { useId } from "react";

enum Appearance {
  Light = "light",
  Dark = "dark",
  System = "system",
}

export function SegmentedControlAppearance() {
  const labelId = useId();

  return (
    <Card className="w-full max-w-md flex-row flex-wrap items-center justify-between gap-3 p-4">
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-density-body font-medium" id={labelId}>
          Appearance
        </p>
        <p className="text-density-footnote text-muted-foreground">Match your device or pick one.</p>
      </div>
      <SegmentedControl aria-labelledby={labelId} defaultValue={Appearance.System} name="appearance" size="sm">
        <SegmentedControlItem value={Appearance.Light}>
          <SunIcon aria-hidden="true" />
          Light
        </SegmentedControlItem>
        <SegmentedControlItem value={Appearance.Dark}>
          <MoonIcon aria-hidden="true" />
          Dark
        </SegmentedControlItem>
        <SegmentedControlItem value={Appearance.System}>
          <MonitorIcon aria-hidden="true" />
          System
        </SegmentedControlItem>
      </SegmentedControl>
    </Card>
  );
}
