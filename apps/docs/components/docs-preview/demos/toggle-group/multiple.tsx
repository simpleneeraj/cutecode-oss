import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";

export function ToggleGroupMultiple() {
  return (
    <ToggleGroup aria-label="Text style" defaultValue={["bold"]} multiple>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  );
}
