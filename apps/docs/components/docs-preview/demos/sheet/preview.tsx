import { Button } from "@cutecode/ui/components/button";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";

export function SheetPreview() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="gray" />}>Open sheet</SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>Update how your name shows to others.</SheetDescription>
        </SheetHeader>
        <SheetPanel>Your changes save when you press Done.</SheetPanel>
      </SheetPopup>
    </Sheet>
  );
}
