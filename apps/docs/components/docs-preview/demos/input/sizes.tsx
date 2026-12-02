import { Input } from "@cutecode/ui/components/input";
import { Fragment } from "react";

export function InputSizes() {
  return (
    <Fragment>
      <Input aria-label="Small" placeholder="Small" size="sm" />
      <Input aria-label="Default" placeholder="Default" />
      <Input aria-label="Large" placeholder="Large" size="lg" />
    </Fragment>
  );
}
