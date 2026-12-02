import { Button } from "@cutecode/ui/components/button";
import { Fragment } from "react";

export function ButtonThumbnail() {
  return (
    <Fragment>
      <Button>Save</Button>
      <Button variant="gray">Cancel</Button>
      <Button variant="tinted">Share</Button>
    </Fragment>
  );
}
