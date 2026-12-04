import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from "@cutecode/ui/components/menu";

export function MenuLinks() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>Resources</MenuTrigger>
      <MenuPopup>
        <MenuLinkItem href="https://base-ui.com" rel="noreferrer" target="_blank">
          Base UI docs
        </MenuLinkItem>
        <MenuLinkItem href="https://github.com/simpleneeraj" rel="noreferrer" target="_blank">
          GitHub
        </MenuLinkItem>
      </MenuPopup>
    </Menu>
  );
}
