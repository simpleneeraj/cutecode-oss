import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuShortcut, MenuTrigger } from "@cutecode/ui/components/menu";

export function MenuPreview() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Open menu</MenuTrigger>
      <MenuPopup>
        <MenuItem>
          Duplicate
          <MenuShortcut>Cmd D</MenuShortcut>
        </MenuItem>
        <MenuItem>Rename</MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">Delete</MenuItem>
      </MenuPopup>
    </Menu>
  );
}
