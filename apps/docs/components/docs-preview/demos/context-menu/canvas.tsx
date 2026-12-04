"use client";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@cutecode/ui/components/context-menu";
import { useState } from "react";

function describeCanvas(hasGrid: boolean, snapsToGrid: boolean, hasRulers: boolean) {
  const gridText = hasGrid ? "Grid shown" : "Grid hidden";
  const snapText = snapsToGrid ? "snap on" : "snap off";
  const rulerText = hasRulers ? "rulers shown" : "rulers hidden";
  return `${gridText}, ${snapText}, ${rulerText}`;
}

export function ContextMenuCanvas() {
  const [hasGrid, setHasGrid] = useState(true);
  const [snapsToGrid, setSnapsToGrid] = useState(true);
  const [hasRulers, setHasRulers] = useState(false);

  return (
    <ContextMenu>
      <ContextMenuTrigger
        aria-label="Canvas"
        role="group"
        className="flex h-44 w-full max-w-sm min-w-0 flex-col justify-between gap-3 rounded-density-surface bg-muted p-4 outline-none select-none focus-visible:shadow-focus"
        tabIndex={0}
      >
        <div className="flex min-w-0 flex-col gap-1 self-center rounded-density-control bg-card px-4 py-3 shadow-rest">
          <span className="truncate text-density-subheadline font-medium">Pricing page</span>
          <span className="truncate text-density-footnote text-muted-foreground">Desktop, 1440 by 900</span>
        </div>
        <span className="truncate text-density-footnote text-muted-foreground">
          {describeCanvas(hasGrid, snapsToGrid, hasRulers)}
        </span>
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem>
          Paste here
          <ContextMenuShortcut>Cmd V</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Zoom to fit
          <ContextMenuShortcut>Shift 1</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuGroupLabel>Canvas</ContextMenuGroupLabel>
          <ContextMenuCheckboxItem checked={hasGrid} onCheckedChange={setHasGrid} variant="switch">
            Show grid
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={snapsToGrid} onCheckedChange={setSnapsToGrid} variant="switch">
            Snap to grid
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={hasRulers} onCheckedChange={setHasRulers} variant="switch">
            Show rulers
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
