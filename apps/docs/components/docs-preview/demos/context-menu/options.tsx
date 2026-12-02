"use client";

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@cutecode/ui/components/context-menu";
import { useState } from "react";

export function ContextMenuOptions() {
  const [isWrapped, setIsWrapped] = useState(true);
  const [hasLineNumbers, setHasLineNumbers] = useState(false);
  const [theme, setTheme] = useState("light");

  return (
    <ContextMenu>
      <ContextMenuTrigger
        className="flex h-36 w-full max-w-72 items-center justify-center rounded-density-surface border border-dashed p-4 text-center text-density-subheadline text-muted-foreground outline-none select-none focus-visible:shadow-focus"
        tabIndex={0}
      >
        Right-click or long-press the code view
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuGroup>
          <ContextMenuGroupLabel>View</ContextMenuGroupLabel>
          <ContextMenuCheckboxItem checked={isWrapped} onCheckedChange={setIsWrapped}>
            Wrap lines
          </ContextMenuCheckboxItem>
          <ContextMenuCheckboxItem checked={hasLineNumbers} onCheckedChange={setHasLineNumbers}>
            Line numbers
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuGroup>
          <ContextMenuGroupLabel>Theme</ContextMenuGroupLabel>
          <ContextMenuRadioGroup onValueChange={setTheme} value={theme}>
            <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
            <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuPopup>
    </ContextMenu>
  );
}
