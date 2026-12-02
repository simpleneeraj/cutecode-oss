import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";

export function ToggleGroupVertical() {
  return (
    <ToggleGroup aria-label="Align" defaultValue={["left"]} orientation="vertical">
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="center">Center</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  );
}
