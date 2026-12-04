"use client";

import { Button } from "@cutecode/ui/components/button";
import { Group, GroupText } from "@cutecode/ui/components/group";
import { AddIcon } from "@solar-icons/react/linear/add";
import { MinusIcon } from "@solar-icons/react/linear/minus";
import { useState } from "react";

import { groupVerticalStyles } from "./vertical.style";

const styles = groupVerticalStyles();

const zoomLimits = { start: 12, min: 3, max: 20 };

export function GroupVertical() {
  const [zoom, setZoom] = useState(zoomLimits.start);

  return (
    <Group aria-label="Map zoom" orientation="vertical">
      <Button
        aria-label="Zoom in"
        aria-disabled={zoom === zoomLimits.max}
        onClick={() => setZoom(Math.min(zoom + 1, zoomLimits.max))}
        size="icon"
        variant="outline"
      >
        <AddIcon aria-hidden="true" />
      </Button>
      <GroupText aria-live="polite" className={styles.level()}>
        {zoom}
      </GroupText>
      <Button
        aria-label="Zoom out"
        aria-disabled={zoom === zoomLimits.min}
        onClick={() => setZoom(Math.max(zoom - 1, zoomLimits.min))}
        size="icon"
        variant="outline"
      >
        <MinusIcon aria-hidden="true" />
      </Button>
    </Group>
  );
}
