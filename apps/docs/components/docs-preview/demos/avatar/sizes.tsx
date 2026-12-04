import { Avatar, AvatarFallback } from "@cutecode/ui/components/avatar";
import { Fragment } from "react";

const sizes = [
  { id: "small", className: "size-6 text-caption2" },
  { id: "default", className: undefined },
  { id: "large", className: "size-10 text-footnote" },
  { id: "extra-large", className: "size-12 text-subheadline" },
];

export function AvatarSizes() {
  return (
    <Fragment>
      {sizes.map((size) => (
        <Avatar className={size.className} key={size.id}>
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
      ))}
    </Fragment>
  );
}
