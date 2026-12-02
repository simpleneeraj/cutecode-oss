"use client";

import { Button } from "@cutecode/ui/components/button";
import { Menu, MenuCheckboxItem, MenuPopup, MenuTrigger } from "@cutecode/ui/components/menu";
import { Fragment, useState } from "react";

export function MenuCheckbox() {
  const [showGrid, setShowGrid] = useState(true);
  const [showRulers, setShowRulers] = useState(false);

  return (
    <Fragment>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Check</MenuTrigger>
        <MenuPopup>
          <MenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
            Grid
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers}>
            Rulers
          </MenuCheckboxItem>
        </MenuPopup>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Switch</MenuTrigger>
        <MenuPopup>
          <MenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid} variant="switch">
            Grid
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={showRulers} onCheckedChange={setShowRulers} variant="switch">
            Rulers
          </MenuCheckboxItem>
        </MenuPopup>
      </Menu>
    </Fragment>
  );
}
