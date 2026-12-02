import { Button } from "@cutecode/ui/components/button";
import { Group, GroupSeparator } from "@cutecode/ui/components/group";
import { Menu, MenuItem, MenuPopup, MenuTrigger } from "@cutecode/ui/components/menu";
import { AltArrowDownIcon } from "@solar-icons/react/linear/alt-arrow-down";

export function ButtonSplit() {
  return (
    <Group aria-label="Publish">
      <Button>Publish</Button>
      <GroupSeparator />
      <Menu>
        <MenuTrigger render={<Button aria-label="More publish options" size="icon" />}>
          <AltArrowDownIcon aria-hidden="true" />
        </MenuTrigger>
        <MenuPopup align="end">
          <MenuItem>Schedule for later</MenuItem>
          <MenuItem>Save as draft</MenuItem>
        </MenuPopup>
      </Menu>
    </Group>
  );
}
