"use client";

import { Button } from "@cutecode/ui/components/button";
import { Fragment, useTransition } from "react";

const saveDelay = 1500;

function saveChanges() {
  return new Promise<void>((resolve) => setTimeout(resolve, saveDelay));
}

export function ButtonLoading() {
  const [isSaving, startSaving] = useTransition();

  return (
    <Fragment>
      <Button loading={isSaving} onClick={() => startSaving(saveChanges)}>
        Save changes
      </Button>
      <Button loading variant="gray">
        Uploading
      </Button>
    </Fragment>
  );
}
