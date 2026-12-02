import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";

export function ToggleGroupUsage() {
  return (
    <ToggleGroup aria-label="View" defaultValue={["grid"]}>
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
    </ToggleGroup>
  );
}
