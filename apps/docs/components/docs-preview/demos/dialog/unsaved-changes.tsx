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
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@cutecode/ui/components/dialog";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Textarea } from "@cutecode/ui/components/textarea";
import { PenNewSquareIcon } from "@solar-icons/react/linear/pen-new-square";
import { useState } from "react";
import { dialogUnsavedChangesStyles } from "./unsaved-changes.style";

const styles = dialogUnsavedChangesStyles();

export function DialogUnsavedChanges() {
  const [isOpen, setIsOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [note, setNote] = useState("");
  const hasDraft = note.trim().length > 0;

  function changeOpen(nextOpen: boolean) {
    const isLeavingDraft = !nextOpen && hasDraft;
    if (isLeavingDraft) {
      setIsConfirmOpen(true);
      return;
    }
    setIsOpen(nextOpen);
  }

  function clearAfterClose(isOpenNow: boolean) {
    if (isOpenNow) {
      return;
    }
    setNote("");
  }

  function discardDraft() {
    setIsConfirmOpen(false);
    setIsOpen(false);
  }

  return (
    <Dialog onOpenChange={changeOpen} onOpenChangeComplete={clearAfterClose} open={isOpen}>
      <DialogTrigger render={<Button variant="outline" />}>
        <PenNewSquareIcon aria-hidden="true" />
        New release note
      </DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>New release note</DialogTitle>
          <DialogDescription>Tell users what changed in this version.</DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <Field className={styles.field()} name="note">
            <FieldLabel>Release note</FieldLabel>
            <Textarea
              onChange={(event) => setNote(event.target.value)}
              placeholder="Dark mode now follows your system setting…"
              value={note}
            />
            <FieldDescription>Users see it in the “What’s new” panel.</FieldDescription>
          </Field>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="gray" />}>Cancel</DialogClose>
          <Button disabled={!hasDraft} onClick={() => setIsOpen(false)}>
            Publish note
          </Button>
        </DialogFooter>
        <AlertDialog onOpenChange={setIsConfirmOpen} open={isConfirmOpen}>
          <AlertDialogPopup>
            <AlertDialogHeader>
              <AlertDialogTitle>Discard this note?</AlertDialogTitle>
              <AlertDialogDescription>Your release note is not saved. You can’t get it back.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogClose render={<Button variant="gray" />}>Keep editing</AlertDialogClose>
              <Button onClick={discardDraft} variant="destructive">
                Discard
              </Button>
            </AlertDialogFooter>
          </AlertDialogPopup>
        </AlertDialog>
      </DialogPopup>
    </Dialog>
  );
}
