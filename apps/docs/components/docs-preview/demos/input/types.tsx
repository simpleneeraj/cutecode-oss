import { Input } from "@cutecode/ui/components/input";
import { Fragment } from "react";

export function InputTypes() {
  return (
    <Fragment>
      <Input aria-label="Search" placeholder="Search snippets" type="search" />
      <Input aria-label="Password" placeholder="Password" type="password" />
      <Input aria-label="Upload" type="file" />
    </Fragment>
  );
}
