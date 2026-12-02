"use client";

import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";
import { Columns4Icon } from "@solar-icons/react/linear/columns-4";
import { Grid3x3Icon } from "@solar-icons/react/linear/grid-3x3";
import { ListIcon } from "@solar-icons/react/linear/list";
import { useState } from "react";

enum ProjectView {
  List = "list",
  Grid = "grid",
  Board = "board",
}

const viewLabels = {
  [ProjectView.List]: "Showing 12 projects as a list.",
  [ProjectView.Grid]: "Showing 12 projects as a grid.",
  [ProjectView.Board]: "Showing 12 projects on a board.",
};

export function SegmentedControlView() {
  const [view, setView] = useState(ProjectView.List);

  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl aria-label="View" onValueChange={setView} value={view}>
        <SegmentedControlItem value={ProjectView.List}>
          <ListIcon aria-hidden="true" />
          List
        </SegmentedControlItem>
        <SegmentedControlItem value={ProjectView.Grid}>
          <Grid3x3Icon aria-hidden="true" />
          Grid
        </SegmentedControlItem>
        <SegmentedControlItem value={ProjectView.Board}>
          <Columns4Icon aria-hidden="true" />
          Board
        </SegmentedControlItem>
      </SegmentedControl>
      <p className="text-density-footnote text-muted-foreground">{viewLabels[view]}</p>
    </div>
  );
}
