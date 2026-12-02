import { Button } from "@cutecode/ui/components/button";
import { TrashBinMinimalisticIcon } from "@solar-icons/react/linear/trash-bin-minimalistic";
import { Fragment } from "react";

export function ButtonDestructiveConfirm() {
  return (
    <Fragment>
      <Button variant="gray">Cancel</Button>
      <Button variant="destructive">
        <TrashBinMinimalisticIcon aria-hidden="true" />
        Delete project
      </Button>
    </Fragment>
  );
}
