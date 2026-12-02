import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@cutecode/ui/components/alert-dialog";
import { Button } from "@cutecode/ui/components/button";

export function AlertDialogUsage() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>Discard draft</AlertDialogTrigger>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>Discard this draft?</AlertDialogTitle>
          <AlertDialogDescription>Your unsaved changes will be lost.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="gray" />}>Keep editing</AlertDialogClose>
          <AlertDialogClose render={<Button />}>Discard</AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
