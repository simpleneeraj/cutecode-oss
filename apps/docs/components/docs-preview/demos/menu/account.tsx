import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Button } from "@cutecode/ui/components/button";
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from "@cutecode/ui/components/menu";
import { CardIcon } from "@solar-icons/react/linear/card";
import { Logout2Icon } from "@solar-icons/react/linear/logout-2";
import { SettingsIcon } from "@solar-icons/react/linear/settings";
import { UserIcon } from "@solar-icons/react/linear/user";

export function MenuAccount() {
  return (
    <Menu>
      <MenuTrigger render={<Button aria-label="Account" size="icon" variant="ghost" />}>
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
            <UserIcon aria-hidden="true" />
            Profile
          </MenuItem>
          <MenuItem>
            <CardIcon aria-hidden="true" />
            Billing
          </MenuItem>
          <MenuItem>
            <SettingsIcon aria-hidden="true" />
            Settings
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem variant="destructive">
          <Logout2Icon aria-hidden="true" />
          Sign out
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}
