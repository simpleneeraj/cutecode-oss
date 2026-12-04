import { SiteToolbar, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import Link from "next/link";

export function SiteToolbarCurrent() {
  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<Link href="/" />}>
        CuteCode
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        <SiteToolbarLink href="/docs" render={<Link href="/docs" />}>
          Docs
        </SiteToolbarLink>
        <SiteToolbarLink href="/#pricing" isCurrent render={<Link href="/#pricing" />}>
          Pricing
        </SiteToolbarLink>
      </SiteToolbarLinks>
    </SiteToolbar>
  );
}
