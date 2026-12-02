"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";

export function DrawerPreview() {
  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>Open drawer</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Share link</DrawerTitle>
          <DrawerDescription>Anyone with the link can view this page.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerPrimitive.Close render={<Button variant="gray" />}>Cancel</DrawerPrimitive.Close>
          <DrawerPrimitive.Close render={<Button />}>Copy link</DrawerPrimitive.Close>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
