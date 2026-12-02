import { Badge } from "@cutecode/ui/components/badge";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { Fragment } from "react";

export function BadgeIcons() {
  return (
    <Fragment>
      <Badge variant="info">
        <HeartIcon aria-hidden="true" />
        Liked
      </Badge>
      <Badge variant="outline">12</Badge>
    </Fragment>
  );
}
