import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";
import { Fragment } from "react";

export function SegmentedControlSizes() {
  return (
    <Fragment>
      <SegmentedControl aria-label="Range, small" defaultValue="day" size="sm">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl aria-label="Range, default" defaultValue="day">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl aria-label="Range, large" defaultValue="day" size="lg">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
      </SegmentedControl>
    </Fragment>
  );
}
