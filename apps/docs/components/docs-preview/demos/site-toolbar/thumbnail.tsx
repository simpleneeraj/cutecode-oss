import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarActions, ToolbarBrand, ToolbarLink, ToolbarLinks } from "@cutecode/ui/tactile/toolbar";

export function SiteToolbarThumbnail() {
  return (
    <Toolbar>
      <ToolbarBrand href="/">CuteCode</ToolbarBrand>
      <ToolbarLinks label="Main">
        <ToolbarLink href="/docs" isCurrent>
          Docs
        </ToolbarLink>
        <ToolbarLink href="/docs/components">Components</ToolbarLink>
      </ToolbarLinks>
      <ToolbarActions>
        <Button size="sm">Get started</Button>
      </ToolbarActions>
    </Toolbar>
  );
}
