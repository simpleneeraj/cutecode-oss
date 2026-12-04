"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerPopup,
  DrawerPrimitive,
  DrawerTitle,
  DrawerVariant,
} from "@cutecode/ui/components/drawer";
import { Fragment } from "react";

const variants = [
  { variant: DrawerVariant.Default, label: "Default", description: "Rounded on the edge that faces the page." },
  { variant: DrawerVariant.Straight, label: "Straight", description: "Square corners that sit flush with the screen." },
  { variant: DrawerVariant.Inset, label: "Inset", description: "Floats away from the screen edges with every corner rounded." },
];

export function DrawerVariants() {
  return (
    <Fragment>
      {variants.map(({ variant, label, description }) => (
        <Drawer key={variant}>
          <DrawerPrimitive.Trigger render={<Button variant="gray" />}>{label}</DrawerPrimitive.Trigger>
          <DrawerPopup variant={variant}>
            <DrawerHeader>
              <DrawerTitle>{label}</DrawerTitle>
              <DrawerDescription>{description}</DrawerDescription>
            </DrawerHeader>
          </DrawerPopup>
        </Drawer>
      ))}
    </Fragment>
  );
}
