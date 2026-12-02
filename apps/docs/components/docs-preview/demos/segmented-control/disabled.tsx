import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";
import { Fragment } from "react";

export function SegmentedControlDisabled() {
  return (
    <Fragment>
      <SegmentedControl aria-label="Plan" defaultValue="free" disabled>
        <SegmentedControlItem value="free">Free</SegmentedControlItem>
        <SegmentedControlItem value="pro">Pro</SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl aria-label="Seats" defaultValue="one">
        <SegmentedControlItem value="one">1 seat</SegmentedControlItem>
        <SegmentedControlItem value="five">5 seats</SegmentedControlItem>
        <SegmentedControlItem disabled value="team">
          Team
        </SegmentedControlItem>
      </SegmentedControl>
    </Fragment>
  );
}
