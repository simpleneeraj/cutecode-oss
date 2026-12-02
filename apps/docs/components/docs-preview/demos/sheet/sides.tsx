import { Button } from "@cutecode/ui/components/button";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";
import { type ComponentProps, Fragment } from "react";

type SheetSide = NonNullable<ComponentProps<typeof SheetPopup>["side"]>;

const sides: SheetSide[] = ["right", "left", "top", "bottom"];

export function SheetSides() {
  return (
    <Fragment>
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="gray" />}>{side}</SheetTrigger>
          <SheetPopup side={side}>
            <SheetHeader>
              <SheetTitle>Slides from the {side}</SheetTitle>
              <SheetDescription>Press Escape or the close button to dismiss.</SheetDescription>
            </SheetHeader>
          </SheetPopup>
        </Sheet>
      ))}
    </Fragment>
  );
}
