import { Button } from "@cutecode/ui/components/button";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { Fragment } from "react";

export function ButtonPreview() {
  return (
    <Fragment>
      <Button>Save</Button>
      <Button variant="gray">Cancel</Button>
      <Button variant="tinted">Share</Button>
      <Button aria-label="Favorite" size="icon" variant="glass">
        <HeartIcon aria-hidden="true" />
      </Button>
    </Fragment>
  );
}
