import { Badge } from "@cutecode/ui/components/badge";
import { Fragment } from "react";

export function BadgeVariants() {
  return (
    <Fragment>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </Fragment>
  );
}
