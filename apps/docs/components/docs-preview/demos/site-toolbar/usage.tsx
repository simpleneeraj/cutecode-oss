import { Toolbar, ToolbarBrand, ToolbarLink, ToolbarLinks } from "@cutecode/ui/tactile/toolbar";
import Link from "next/link";

export function SiteToolbarUsage() {
  return (
    <Toolbar>
      <ToolbarBrand href="/" render={<Link href="/" />}>
        CuteCode
      </ToolbarBrand>
      <ToolbarLinks label="Main">
        <ToolbarLink href="/docs" render={<Link href="/docs" />}>
          Docs
        </ToolbarLink>
        <ToolbarLink href="/#pricing" render={<Link href="/#pricing" />}>
          Pricing
        </ToolbarLink>
      </ToolbarLinks>
    </Toolbar>
  );
}
