import { Button } from "@cutecode/ui/components/button";
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from "@cutecode/ui/components/menu";

export function MenuSubmenu() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>File</MenuTrigger>
      <MenuPopup>
        <MenuItem>New</MenuItem>
        <MenuSub>
          <MenuSubTrigger>Share</MenuSubTrigger>
          <MenuSubPopup>
            <MenuItem>Copy link</MenuItem>
            <MenuItem>Email</MenuItem>
          </MenuSubPopup>
        </MenuSub>
      </MenuPopup>
    </Menu>
  );
}
