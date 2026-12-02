import { Button } from "@cutecode/ui/components/button";
import {
  Sheet,
  SheetDescription,
  SheetHeader,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";

export function SheetInset() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="gray" />}>Open inset</SheetTrigger>
      <SheetPopup variant="inset">
        <SheetHeader>
          <SheetTitle>Inset sheet</SheetTitle>
          <SheetDescription>On wide screens the sheet floats away from the edge.</SheetDescription>
        </SheetHeader>
      </SheetPopup>
    </Sheet>
  );
}
