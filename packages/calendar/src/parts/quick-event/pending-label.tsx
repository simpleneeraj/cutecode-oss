"use client";

import { Spinner } from "@cutecode/ui/components/spinner";
import { Fragment } from "react";

type PendingLabelProps = {
  isPending: boolean;
  label: string;
  pendingLabel: string;
};

export const pendingCopy = {
  saving: "Saving",
  deleting: "Deleting",
};

function PendingLabel({ isPending, label, pendingLabel }: PendingLabelProps) {
  if (!isPending) {
    return label;
  }
  return (
    <Fragment>
      <Spinner aria-hidden="true" />
      {pendingLabel}
    </Fragment>
  );
}

export { PendingLabel };
