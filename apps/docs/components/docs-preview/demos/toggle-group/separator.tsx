import { ToggleGroup, ToggleGroupItem, ToggleGroupSeparator } from "@cutecode/ui/components/toggle-group";

export function ToggleGroupSeparatorExample() {
  return (
    <ToggleGroup aria-label="Text style" multiple>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupSeparator />
      <ToggleGroupItem value="code">Code</ToggleGroupItem>
    </ToggleGroup>
  );
}
