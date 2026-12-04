"use client";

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
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { TrashBinMinimalisticIcon } from "@solar-icons/react/linear/trash-bin-minimalistic";
import { useState, useTransition } from "react";
import { alertDialogDeleteProjectStyles } from "./delete-project.style";

const styles = alertDialogDeleteProjectStyles();

const projectName = "northwind-web";
const deleteDelay = 1500;

enum ProjectStatus {
  Active = "active",
  Closing = "closing",
  Deleted = "deleted",
}

function waitForDelete() {
  return new Promise<void>((resolve) => setTimeout(resolve, deleteDelay));
}

function DeletedProject({ onRestore }: { onRestore: () => void }) {
  return (
    <div className={styles.root()}>
      <div className={styles.details()}>
        <span className={styles.title()}>Project deleted</span>
        <span className={styles.description()}>
          <span className={styles.name()}>{projectName}</span> and its 3 deployments are gone.
        </span>
      </div>
      <Button onClick={onRestore} variant="gray">
        Reset demo
      </Button>
    </div>
  );
}

export function AlertDialogDeleteProject() {
  const [status, setStatus] = useState(ProjectStatus.Active);
  const [isOpen, setIsOpen] = useState(false);
  const [typedName, setTypedName] = useState("");
  const [isDeleting, startDeleting] = useTransition();
  const isNameMatch = typedName === projectName;
  const isDeleted = status === ProjectStatus.Deleted;
  const isClosingAfterDelete = status === ProjectStatus.Closing;

  function changeOpen(nextOpen: boolean) {
    if (isDeleting) {
      return;
    }
    setIsOpen(nextOpen);
  }

  function clearAfterClose(isOpenNow: boolean) {
    if (isOpenNow) {
      return;
    }
    setTypedName("");
    if (isClosingAfterDelete) {
      setStatus(ProjectStatus.Deleted);
    }
  }

  function deleteProject() {
    startDeleting(async () => {
      await waitForDelete();
      setIsOpen(false);
      setStatus(ProjectStatus.Closing);
    });
  }

  if (isDeleted) {
    return <DeletedProject onRestore={() => setStatus(ProjectStatus.Active)} />;
  }

  return (
    <div className={styles.root()}>
      <div className={styles.details()}>
        <span className={styles.title()}>Delete project</span>
        <span className={styles.description()}>Removes every deployment, domain and environment variable.</span>
      </div>
      <AlertDialog onOpenChange={changeOpen} onOpenChangeComplete={clearAfterClose} open={isOpen}>
        <AlertDialogTrigger render={<Button variant="destructive-outline" />}>Delete project</AlertDialogTrigger>
        <AlertDialogPopup>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {projectName}?</AlertDialogTitle>
            <AlertDialogDescription>
              This deletes 3 deployments and frees the northwind.app domain. You cannot undo it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Form className={styles.form()} onFormSubmit={deleteProject}>
            <div className={styles.panel()}>
              <Field className={styles.field()} name="projectName">
                <FieldLabel>
                  Type <span className={styles.name()}>{projectName}</span> to confirm
                </FieldLabel>
                <Input
                  autoComplete="off"
                  disabled={isDeleting}
                  onValueChange={setTypedName}
                  spellCheck={false}
                  value={typedName}
                />
              </Field>
            </div>
            <AlertDialogFooter>
              <AlertDialogClose disabled={isDeleting} render={<Button variant="gray" />}>
                Cancel
              </AlertDialogClose>
              <Button disabled={!isNameMatch} loading={isDeleting} type="submit" variant="destructive">
                <TrashBinMinimalisticIcon aria-hidden="true" />
                Delete project
              </Button>
            </AlertDialogFooter>
          </Form>
        </AlertDialogPopup>
      </AlertDialog>
    </div>
  );
}
