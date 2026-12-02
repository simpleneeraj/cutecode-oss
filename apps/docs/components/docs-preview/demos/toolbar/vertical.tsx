import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@cutecode/ui/components/toolbar";

export function ToolbarVertical() {
  return (
    <Toolbar aria-label="Tools" orientation="vertical">
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Select</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Draw</ToolbarButton>
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Erase</ToolbarButton>
    </Toolbar>
  );
}
