"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerPopup,
  DrawerPosition,
  DrawerPrimitive,
  DrawerSwipeArea,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";

export function DrawerSwipeAreaExample() {
  return (
    <Drawer position={DrawerPosition.Left}>
      <DrawerSwipeArea />
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>Open library</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Library</DrawerTitle>
          <DrawerDescription>On a phone, this also opens from the start edge of the screen.</DrawerDescription>
        </DrawerHeader>
      </DrawerPopup>
    </Drawer>
  );
}
