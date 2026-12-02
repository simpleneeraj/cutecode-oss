import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@cutecode/ui/components/toolbar";

export function ToolbarThumbnail() {
  return (
    <Toolbar aria-label="Text formatting">
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Bold</ToolbarButton>
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Italic</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Link</ToolbarButton>
    </Toolbar>
  );
}
