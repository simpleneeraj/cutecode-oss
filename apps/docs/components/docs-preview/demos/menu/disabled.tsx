import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "@cutecode/ui/components/menu";

export function MenuDisabled() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Edit</MenuTrigger>
      <MenuPopup>
        <MenuItem>Copy</MenuItem>
        <MenuItem disabled>Paste</MenuItem>
      </MenuPopup>
    </Menu>
  );
}
