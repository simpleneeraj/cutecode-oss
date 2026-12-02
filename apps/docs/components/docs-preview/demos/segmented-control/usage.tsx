import { SegmentedControl, SegmentedControlItem } from "@cutecode/ui/components/segmented-control";

export function SegmentedControlUsage() {
  return (
    <SegmentedControl aria-label="Theme" defaultValue="light">
      <SegmentedControlItem value="light">Light</SegmentedControlItem>
      <SegmentedControlItem value="dark">Dark</SegmentedControlItem>
    </SegmentedControl>
  );
}
