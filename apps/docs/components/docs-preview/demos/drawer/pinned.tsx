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

export function DrawerPinned() {
  return (
    <Drawer disablePointerDismissal>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>Delete account</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>Delete account</DrawerTitle>
          <DrawerDescription>Selecting the backdrop does not close this drawer.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <DrawerPrimitive.Close render={<Button variant="gray" />}>Keep account</DrawerPrimitive.Close>
          <DrawerPrimitive.Close render={<Button variant="destructive" />}>Delete</DrawerPrimitive.Close>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
