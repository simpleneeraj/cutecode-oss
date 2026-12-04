import { Button } from "@cutecode/ui/components/button";
import { SiteToolbar, SiteToolbarActions, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import { ArrowRightUpIcon } from "@solar-icons/react/linear/arrow-right-up";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";

export function SiteToolbarDocsSite() {
  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<button type="button" />}>
        Relay docs
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Docs">
        <SiteToolbarLink href="/guides" isCurrent render={<button type="button" />}>
          Guides
        </SiteToolbarLink>
        <SiteToolbarLink href="/api" render={<button type="button" />}>
          API
        </SiteToolbarLink>
        <SiteToolbarLink href="https://github.com/simpleneeraj" render={<a rel="noreferrer" target="_blank" />}>
          GitHub
          <ArrowRightUpIcon aria-hidden="true" className="size-4" />
        </SiteToolbarLink>
      </SiteToolbarLinks>
      <SiteToolbarActions>
        <Button size="sm" variant="outline">
          <MagnifierIcon aria-hidden="true" />
          Search docs
        </Button>
      </SiteToolbarActions>
    </SiteToolbar>
  );
}
