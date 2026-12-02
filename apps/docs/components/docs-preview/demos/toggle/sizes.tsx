import { Toggle } from "@cutecode/ui/components/toggle";
import { Fragment } from "react";

export function ToggleSizes() {
  return (
    <Fragment>
      <Toggle size="sm">Small</Toggle>
      <Toggle>Default</Toggle>
      <Toggle size="lg">Large</Toggle>
    </Fragment>
  );
}
