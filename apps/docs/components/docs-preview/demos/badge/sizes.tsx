import { Badge } from "@cutecode/ui/components/badge";
import { Fragment } from "react";

export function BadgeSizes() {
  return (
    <Fragment>
      <Badge size="sm">Small</Badge>
      <Badge>Default</Badge>
      <Badge size="lg">Large</Badge>
    </Fragment>
  );
}
