import { Button } from "@cutecode/ui/components/button";
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@cutecode/ui/components/sheet";

export function SheetFooterExample() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="gray" />}>Open with footer</SheetTrigger>
      <SheetPopup showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Discard changes</SheetTitle>
          <SheetDescription>Your edits will be lost.</SheetDescription>
        </SheetHeader>
        <SheetPanel>Close the sheet with a button in the footer.</SheetPanel>
        <SheetFooter>
          <SheetClose render={<Button variant="gray" />}>Keep editing</SheetClose>
          <SheetClose render={<Button variant="destructive" />}>Discard</SheetClose>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
