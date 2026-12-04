import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuGroup, MenuGroupLabel, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";
import { SiteToolbar, SiteToolbarActions, SiteToolbarBrand, SiteToolbarLink, SiteToolbarLinks } from "@cutecode/ui/tactile/site-toolbar";
import { BellIcon } from "@solar-icons/react/linear/bell";
import { CardIcon } from "@solar-icons/react/linear/card";
import { Logout2Icon } from "@solar-icons/react/linear/logout-2";
import { MagnifierIcon } from "@solar-icons/react/linear/magnifier";
import { SettingsIcon } from "@solar-icons/react/linear/settings";

export function SiteToolbarAccount() {
  return (
    <SiteToolbar>
      <SiteToolbarBrand href="/" render={<button type="button" />}>
        Northwind
      </SiteToolbarBrand>
      <SiteToolbarLinks label="Main">
        <SiteToolbarLink href="/projects" isCurrent render={<button type="button" />}>
          Projects
        </SiteToolbarLink>
        <SiteToolbarLink href="/deployments" render={<button type="button" />}>
          Deployments
        </SiteToolbarLink>
        <SiteToolbarLink href="/usage" render={<button type="button" />}>
          Usage
        </SiteToolbarLink>
      </SiteToolbarLinks>
      <SiteToolbarActions>
        <Button aria-label="Search" size="icon-sm" variant="ghost">
          <MagnifierIcon aria-hidden="true" />
        </Button>
        <Button aria-label="Notifications" size="icon-sm" variant="ghost">
          <BellIcon aria-hidden="true" />
        </Button>
        <Menu>
          <MenuTrigger render={<Button aria-label="Account" size="icon-sm" variant="ghost" />}>
            <Avatar>
              <AvatarFallback>MP</AvatarFallback>
            </Avatar>
          </MenuTrigger>
          <MenuPopup align="end" className="w-60">
            <MenuGroup>
              <MenuGroupLabel className="flex min-w-0 flex-col gap-0.5">
                <span className="truncate text-foreground">Maya Patel</span>
                <span className="truncate font-normal">maya.patel@northwind.studio</span>
              </MenuGroupLabel>
              <MenuItem>
                <SettingsIcon aria-hidden="true" />
                Settings
              </MenuItem>
              <MenuItem>
                <CardIcon aria-hidden="true" />
                Billing
              </MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuItem variant="destructive">
              <Logout2Icon aria-hidden="true" />
              Sign out
            </MenuItem>
          </MenuPopup>
        </Menu>
      </SiteToolbarActions>
    </SiteToolbar>
  );
}
