import { Button } from "@cutecode/ui/components/button";
import { Sheet, SheetPopup, SheetTitle, SheetTrigger } from "@cutecode/ui/components/sheet";

export function SheetUsage() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>Open</SheetTrigger>
      <SheetPopup>
        <SheetTitle>Settings</SheetTitle>
      </SheetPopup>
    </Sheet>
  );
}
