import { Toolbar, ToolbarButton, ToolbarInput, ToolbarSeparator } from "@cutecode/ui/components/toolbar";
import { Fragment } from "react";

export function ToolbarSizes() {
  return (
    <Fragment>
      <Toolbar aria-label="Small toolbar">
        <ToolbarInput aria-label="Find in note" placeholder="Find" size="sm" />
        <ToolbarSeparator />
        <ToolbarButton size="sm">Next</ToolbarButton>
      </Toolbar>
      <Toolbar aria-label="Default toolbar">
        <ToolbarInput aria-label="Find in note" placeholder="Find" />
        <ToolbarSeparator />
        <ToolbarButton>Next</ToolbarButton>
      </Toolbar>
      <Toolbar aria-label="Large toolbar">
        <ToolbarInput aria-label="Find in note" placeholder="Find" size="lg" />
        <ToolbarSeparator />
        <ToolbarButton size="lg">Next</ToolbarButton>
      </Toolbar>
    </Fragment>
  );
}
