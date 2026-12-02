import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from "@cutecode/ui/components/toolbar";

export function ToolbarPreview() {
  return (
    <Toolbar aria-label="Text formatting">
      <ToolbarGroup>
        <ToolbarButton render={<Button size="sm" variant="ghost" />}>Bold</ToolbarButton>
        <ToolbarButton render={<Button size="sm" variant="ghost" />}>Italic</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Link</ToolbarButton>
    </Toolbar>
  );
}
