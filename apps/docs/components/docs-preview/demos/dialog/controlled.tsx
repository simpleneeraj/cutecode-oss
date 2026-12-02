"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
} from "@cutecode/ui/components/dialog";
import { Fragment, useState } from "react";

export function DialogControlled() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Fragment>
      <Button onClick={() => setIsOpen(true)} variant="outline">
        Open from state
      </Button>
      <Dialog onOpenChange={setIsOpen} open={isOpen}>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Controlled dialog</DialogTitle>
            <DialogDescription>Your state decides when this is open.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button />}>Done</DialogClose>
          </DialogFooter>
        </DialogPopup>
      </Dialog>
    </Fragment>
  );
}
