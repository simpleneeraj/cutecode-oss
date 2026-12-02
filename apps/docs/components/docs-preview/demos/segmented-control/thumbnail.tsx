import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";

export function SegmentedControlThumbnail() {
  return (
    <SegmentedControl aria-label="Billing period" defaultValue="monthly">
      <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
      <SegmentedControlItem value="yearly">Yearly</SegmentedControlItem>
    </SegmentedControl>
  );
}
