import { Button } from "@cutecode/ui/components/button";
import { Sheet, SheetPopup, SheetTitle, SheetTrigger } from "@cutecode/ui/components/sheet";

export function SheetThumbnail() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="gray" />}>Open sheet</SheetTrigger>
      <SheetPopup>
        <SheetTitle>Edit profile</SheetTitle>
      </SheetPopup>
    </Sheet>
  );
}
