"use client";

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
} from "@cutecode/ui/components/dialog";
import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { Menu, MenuItem, MenuPopup, MenuSeparator, MenuTrigger } from "@cutecode/ui/components/menu";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { DocumentTextIcon } from "@solar-icons/react/linear/document-text";
import { MenuDotsIcon } from "@solar-icons/react/linear/menu-dots";
import { PenIcon } from "@solar-icons/react/linear/pen";
import { TrashBinMinimalisticIcon } from "@solar-icons/react/linear/trash-bin-minimalistic";
import { Fragment, useState } from "react";
import { dialogFromMenuStyles } from "./from-menu.style";

const styles = dialogFromMenuStyles();

function checkName(value: unknown) {
  const hasName = typeof value === "string" && value.trim().length > 0;
  if (hasName) {
    return null;
  }
  return "Give the document a name.";
}

function DocumentActions({ name, onRename }: { name: string; onRename: () => void }) {
  return (
    <Menu>
      <MenuTrigger render={<Button aria-label={`Actions for ${name}`} size="icon-sm" variant="ghost" />}>
        <MenuDotsIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuItem onClick={onRename}>
          <PenIcon aria-hidden="true" />
          Rename
        </MenuItem>
        <MenuItem>
          <CopyIcon aria-hidden="true" />
          Make a copy
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="destructive">
          <TrashBinMinimalisticIcon aria-hidden="true" />
          Move to trash
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
}

export function DialogFromMenu() {
  const [name, setName] = useState("Q3 launch plan");
  const [draft, setDraft] = useState(name);
  const [isOpen, setIsOpen] = useState(false);

  function openRename() {
    setDraft(name);
    setIsOpen(true);
  }

  function saveName() {
    setName(draft.trim());
    setIsOpen(false);
  }

  return (
    <Fragment>
      <div className={styles.root()}>
        <DocumentTextIcon aria-hidden="true" className={styles.icon()} />
        <div className={styles.details()}>
          <span className={styles.name()}>{name}</span>
          <span className={styles.meta()}>Edited 2 hours ago by Leo Martin</span>
        </div>
        <DocumentActions name={name} onRename={openRename} />
      </div>
      <Dialog onOpenChange={setIsOpen} open={isOpen}>
        <DialogPopup>
          <DialogHeader>
            <DialogTitle>Rename document</DialogTitle>
            <DialogDescription>Everyone with access sees the new name.</DialogDescription>
          </DialogHeader>
          <Form className={styles.form()} onFormSubmit={saveName}>
            <DialogPanel>
              <Field className={styles.field()} name="name" validate={checkName} validationMode="onChange">
                <FieldLabel>Name</FieldLabel>
                <Input onValueChange={setDraft} value={draft} />
                <FieldError />
              </Field>
            </DialogPanel>
            <DialogFooter>
              <DialogClose render={<Button variant="gray" />}>Cancel</DialogClose>
              <Button type="submit">Rename</Button>
            </DialogFooter>
          </Form>
        </DialogPopup>
      </Dialog>
    </Fragment>
  );
}
