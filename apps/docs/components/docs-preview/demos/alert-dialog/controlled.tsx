"use client";

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "@cutecode/ui/components/alert-dialog";
import { Button } from "@cutecode/ui/components/button";
import { Fragment, useState } from "react";

export function AlertDialogControlled() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Fragment>
      <Button onClick={() => setIsOpen(true)} variant="outline">
        Sign out
      </Button>
      <AlertDialog onOpenChange={setIsOpen} open={isOpen}>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Sign out?</AlertDialogTitle>
            <AlertDialogDescription>You will need to sign in again to see your snippets.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="gray" />}>Stay signed in</AlertDialogClose>
            <AlertDialogClose render={<Button />}>Sign out</AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </Fragment>
  );
}
