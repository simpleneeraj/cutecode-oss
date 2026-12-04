"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerPopup,
  DrawerPosition,
  DrawerPrimitive,
  DrawerTitle,
} from "@cutecode/ui/components/drawer";
import { Fragment } from "react";

const positions = [
  { position: DrawerPosition.Bottom, label: "Bottom" },
  { position: DrawerPosition.Top, label: "Top" },
  { position: DrawerPosition.Left, label: "Left" },
  { position: DrawerPosition.Right, label: "Right" },
];

export function DrawerPositions() {
  return (
    <Fragment>
      {positions.map(({ position, label }) => (
        <Drawer key={position} position={position}>
          <DrawerPrimitive.Trigger render={<Button variant="gray" />}>{label}</DrawerPrimitive.Trigger>
          <DrawerPopup>
            <DrawerHeader>
              <DrawerTitle>{label} drawer</DrawerTitle>
              <DrawerDescription>It closes toward the edge it came from.</DrawerDescription>
            </DrawerHeader>
          </DrawerPopup>
        </Drawer>
      ))}
    </Fragment>
  );
}
