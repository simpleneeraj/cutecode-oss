import { Toggle } from "@cutecode/ui/components/toggle";
import { Fragment } from "react";

export function TogglePressed() {
  return (
    <Fragment>
      <Toggle>Off</Toggle>
      <Toggle defaultPressed>On</Toggle>
    </Fragment>
  );
}
