import { Button } from "@cutecode/ui/components/button";
import { Toolbar, ToolbarActions, ToolbarBrand, ToolbarLink, ToolbarLinks } from "@cutecode/ui/tactile/toolbar";
import Link from "next/link";

export function SiteToolbarPreview() {
  return (
    <Toolbar>
      <ToolbarBrand href="/" render={<Link href="/" />}>
        CuteCode
      </ToolbarBrand>
      <ToolbarLinks label="Main">
        <ToolbarLink href="/docs/components" isCurrent render={<Link href="/docs/components" />}>
          Components
        </ToolbarLink>
        <ToolbarLink href="/themes" render={<Link href="/themes" />}>
          Themes
        </ToolbarLink>
        <ToolbarLink href="/docs" render={<Link href="/docs" />}>
          Docs
        </ToolbarLink>
        <ToolbarLink href="/#pricing" render={<Link href="/#pricing" />}>
          Pricing
        </ToolbarLink>
      </ToolbarLinks>
      <ToolbarActions>
        <Button render={<Link href="/docs/installation" />} size="sm">
          Get started
        </Button>
      </ToolbarActions>
    </Toolbar>
  );
}
