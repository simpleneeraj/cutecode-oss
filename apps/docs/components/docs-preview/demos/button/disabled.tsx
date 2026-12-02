import { Button } from "@cutecode/ui/components/button";
import { Fragment } from "react";

export function ButtonDisabled() {
  return (
    <Fragment>
      <Button disabled>Save</Button>
      <Button disabled variant="gray">
        Cancel
      </Button>
      <Button disabled variant="outline">
        Export
      </Button>
    </Fragment>
  );
}
