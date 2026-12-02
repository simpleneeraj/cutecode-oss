import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Fragment } from "react";

export function AvatarThumbnail() {
  return (
    <Fragment>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
    </Fragment>
  );
}
