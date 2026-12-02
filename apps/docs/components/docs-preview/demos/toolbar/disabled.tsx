import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarButton } from "@cutecode/ui/components/toolbar";

export function ToolbarDisabled() {
  return (
    <Toolbar aria-label="Editing" disabled>
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Undo</ToolbarButton>
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Redo</ToolbarButton>
    </Toolbar>
  );
}
