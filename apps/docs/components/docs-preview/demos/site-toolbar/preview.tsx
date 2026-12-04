import { Button } from "@cutecode/ui/components/button";
import { SiteToolbar, SiteToolbarActions, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import { BoltIcon } from "@solar-icons/react/linear/bolt";

export function SiteToolbarPreview() {
  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<button type="button" />}>
        <BoltIcon aria-hidden="true" className="size-5" />
        Relay
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        <SiteToolbarLink href="/features" isCurrent render={<button type="button" />}>
          Features
        </SiteToolbarLink>
        <SiteToolbarLink href="/pricing" render={<button type="button" />}>
          Pricing
        </SiteToolbarLink>
        <SiteToolbarLink href="/changelog" render={<button type="button" />}>
          Changelog
        </SiteToolbarLink>
      </SiteToolbarLinks>
      <SiteToolbarActions>
        <Button size="sm" variant="ghost">
          Sign in
        </Button>
        <Button size="sm">Start free trial</Button>
      </SiteToolbarActions>
    </SiteToolbar>
  );
}
