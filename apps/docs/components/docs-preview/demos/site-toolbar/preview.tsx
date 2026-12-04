import { Button } from "@cutecode/ui/components/button";
import { SiteToolbar, SiteToolbarActions, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import Link from "next/link";

export function SiteToolbarPreview() {
  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<Link href="/" />}>
        CuteCode
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        <SiteToolbarLink href="/docs/components" isCurrent render={<Link href="/docs/components" />}>
          Components
        </SiteToolbarLink>
        <SiteToolbarLink href="/themes" render={<Link href="/themes" />}>
          Themes
        </SiteToolbarLink>
        <SiteToolbarLink href="/docs" render={<Link href="/docs" />}>
          Docs
        </SiteToolbarLink>
        <SiteToolbarLink href="/#pricing" render={<Link href="/#pricing" />}>
          Pricing
        </SiteToolbarLink>
      </SiteToolbarLinks>
      <SiteToolbarActions>
        <Button render={<Link href="/docs/installation" />} size="sm">
          Get started
        </Button>
      </SiteToolbarActions>
    </SiteToolbar>
  );
}
