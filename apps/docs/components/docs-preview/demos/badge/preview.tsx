import { Badge } from "@cutecode/ui/components/badge";
import { Fragment } from "react";

export function BadgePreview() {
  return (
    <Fragment>
      <Badge>New</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="success">Paid</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="error">Failed</Badge>
    </Fragment>
  );
}
