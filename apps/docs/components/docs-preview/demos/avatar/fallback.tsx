import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { UserIcon } from "@solar-icons/react/linear/user";
import { Fragment } from "react";

export function AvatarFallbackDemo() {
  return (
    <Fragment>
      <Avatar>
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>
          <UserIcon aria-hidden="true" />
        </AvatarFallback>
      </Avatar>
    </Fragment>
  );
}
