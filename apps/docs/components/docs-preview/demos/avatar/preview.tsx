import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Fragment } from "react";

export function AvatarPreview() {
  return (
    <Fragment>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>GH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>LT</AvatarFallback>
      </Avatar>
    </Fragment>
  );
}
