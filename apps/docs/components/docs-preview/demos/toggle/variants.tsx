import { Toggle } from "@cutecode/ui/components/toggle";
import { Fragment } from "react";

export function ToggleVariants() {
  return (
    <Fragment>
      <Toggle>Default</Toggle>
      <Toggle variant="outline">Outline</Toggle>
    </Fragment>
  );
}
