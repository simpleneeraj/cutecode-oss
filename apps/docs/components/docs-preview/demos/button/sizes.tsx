import { Button } from "@cutecode/ui/components/button";
import { Fragment } from "react";

export function ButtonSizes() {
  return (
    <Fragment>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
    </Fragment>
  );
}
