import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarButton, ToolbarInput, ToolbarLink, ToolbarSeparator } from "@cutecode/ui/components/toolbar";

export function ToolbarInputAndLink() {
  return (
    <Toolbar aria-label="Search">
      <ToolbarInput aria-label="Search snippets" placeholder="Search" />
      <ToolbarButton render={<Button size="sm" />}>Find</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarLink href="/docs">Docs</ToolbarLink>
    </Toolbar>
  );
}
