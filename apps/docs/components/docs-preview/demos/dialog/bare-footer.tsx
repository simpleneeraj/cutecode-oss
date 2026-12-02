import { Button } from "@cutecode/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@cutecode/ui/components/dialog";

export function DialogBareFooter() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Rename folder</DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Rename folder</DialogTitle>
          <DialogDescription>Pick a name you can find later.</DialogDescription>
        </DialogHeader>
        <DialogFooter variant="bare">
          <DialogClose render={<Button variant="gray" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Rename</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
