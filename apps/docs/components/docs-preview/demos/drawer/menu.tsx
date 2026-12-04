"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerMenu,
  DrawerMenuCheckboxItem,
  DrawerMenuGroup,
  DrawerMenuGroupLabel,
  DrawerMenuItem,
  DrawerMenuRadioGroup,
  DrawerMenuRadioItem,
  DrawerMenuSeparator,
  DrawerPanel,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";
import { useState } from "react";

export function DrawerMenuExample() {
  const [showGrid, setShowGrid] = useState(true);
  const [sort, setSort] = useState("name");

  return (
    <Drawer>
      <DrawerPrimitive.Trigger render={<Button variant="gray" />}>View options</DrawerPrimitive.Trigger>
      <DrawerPopup>
        <DrawerHeader>
          <DrawerTitle>View options</DrawerTitle>
          <DrawerDescription>Choose how the library looks and sorts.</DrawerDescription>
        </DrawerHeader>
        <DrawerPanel>
          <DrawerMenu>
            <DrawerMenuGroup>
              <DrawerMenuGroupLabel>Layout</DrawerMenuGroupLabel>
              <DrawerMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid} variant="switch">
                Show grid
              </DrawerMenuCheckboxItem>
            </DrawerMenuGroup>
            <DrawerMenuSeparator />
            <DrawerMenuGroup>
              <DrawerMenuGroupLabel>Sort by</DrawerMenuGroupLabel>
              <DrawerMenuRadioGroup onValueChange={setSort} value={sort}>
                <DrawerMenuRadioItem value="name">Name</DrawerMenuRadioItem>
                <DrawerMenuRadioItem value="date">Date</DrawerMenuRadioItem>
              </DrawerMenuRadioGroup>
            </DrawerMenuGroup>
            <DrawerMenuSeparator />
            <DrawerMenuItem variant="destructive">Reset view</DrawerMenuItem>
          </DrawerMenu>
        </DrawerPanel>
      </DrawerPopup>
    </Drawer>
  );
}
