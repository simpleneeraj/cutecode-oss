import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarButton, ToolbarInput, ToolbarLink, ToolbarSeparator } from "@cutecode/ui/components/toolbar";

export function ToolbarInputAndLink() {
  return (
    <Toolbar aria-label="Help">
      <ToolbarInput aria-label="Search help articles" placeholder="Reset my password" />
      <ToolbarButton render={<Button size="sm" />}>Search</ToolbarButton>
      <ToolbarSeparator />
      <ToolbarLink href="https://base-ui.com/react/components/toolbar" rel="noreferrer" target="_blank">
        Base UI
      </ToolbarLink>
    </Toolbar>
  );
}
