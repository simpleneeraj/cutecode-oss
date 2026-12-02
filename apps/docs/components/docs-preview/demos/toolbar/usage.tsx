import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarButton } from "@cutecode/ui/components/toolbar";

export function ToolbarUsage() {
  return (
    <Toolbar aria-label="Actions">
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Copy</ToolbarButton>
      <ToolbarButton render={<Button size="sm" variant="ghost" />}>Paste</ToolbarButton>
    </Toolbar>
  );
}
