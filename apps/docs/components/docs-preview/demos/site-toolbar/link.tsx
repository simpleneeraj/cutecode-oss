import { SiteToolbar, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import Link from "next/link";

export function SiteToolbarLinkDemo() {
  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<Link href="/" />}>
        CuteCode
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        <SiteToolbarLink href="/docs" render={<Link href="/docs" />}>
          Docs
        </SiteToolbarLink>
      </SiteToolbarLinks>
    </SiteToolbar>
  );
}
