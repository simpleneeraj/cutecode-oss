import { Button } from "@cutecode/ui/components/button";
import { Fragment } from "react";

export function ButtonVariants() {
  return (
    <Fragment>
      <Button>Filled</Button>
      <Button variant="gray">Gray</Button>
      <Button variant="tinted">Tinted</Button>
      <Button variant="plain">Plain</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="glass">Glass</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="destructive-outline">Remove</Button>
    </Fragment>
  );
}
