import { Toggle } from "@cutecode/ui/components/toggle";
import { Fragment } from "react";

export function ToggleDisabled() {
  return (
    <Fragment>
      <Toggle disabled>Off</Toggle>
      <Toggle defaultPressed disabled>
        On
      </Toggle>
    </Fragment>
  );
}
