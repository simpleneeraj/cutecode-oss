"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";

const terms = Array.from({ length: 12 }, (_, index) => `Term ${index + 1}. Read this clause before you continue.`);

export function DrawerPanelExample() {
  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>Read terms</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Terms</DrawerTitle>
          <DrawerDescription>Scroll to read all of them.</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>
          {terms.map((term) => (
            <p key={term}>{term}</p>
          ))}
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
}
