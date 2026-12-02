import { Button } from "@cutecode/ui/components/button";
import { Separator } from "@cutecode/ui/components/separator";
import { Fragment } from "react";

export function SeparatorVertical() {
  return (
    <Fragment>
      <Button variant="ghost">Edit</Button>
      <Separator orientation="vertical" />
      <Button variant="ghost">Share</Button>
      <Separator orientation="vertical" />
      <Button variant="ghost">Delete</Button>
    </Fragment>
  );
}
