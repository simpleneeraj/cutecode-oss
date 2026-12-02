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

export function MenuGroups() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Account</MenuTrigger>
      <MenuPopup>
        <MenuGroup>
          <MenuGroupLabel>Signed in</MenuGroupLabel>
          <MenuItem>Profile</MenuItem>
          <MenuItem>Billing</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Session</MenuGroupLabel>
          <MenuItem variant="destructive">Sign out</MenuItem>
        </MenuGroup>
      </MenuPopup>
    </Menu>
  );
}
