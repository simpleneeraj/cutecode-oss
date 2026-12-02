import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";

export function ToggleGroupPreview() {
  return (
    <ToggleGroup aria-label="View" defaultValue={["grid"]}>
      <ToggleGroupItem value="list">List</ToggleGroupItem>
      <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
      <ToggleGroupItem value="board">Board</ToggleGroupItem>
    </ToggleGroup>
  );
}
