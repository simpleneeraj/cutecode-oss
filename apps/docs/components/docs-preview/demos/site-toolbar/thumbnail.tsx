import { Button } from "@cutecode/ui/components/button";
import { SiteToolbar, SiteToolbarActions, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";

export function SiteToolbarThumbnail() {
  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/">CuteCode</SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        <SiteToolbarLink href="/docs" isCurrent>
          Docs
        </SiteToolbarLink>
        <SiteToolbarLink href="/docs/components">Components</SiteToolbarLink>
      </SiteToolbarLinks>
      <SiteToolbarActions>
        <Button size="sm">Get started</Button>
      </SiteToolbarActions>
    </SiteToolbar>
  );
}
