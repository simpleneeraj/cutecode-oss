import { Switch } from "@cutecode/ui/components/switch";
import { Fragment } from "react";

export function SwitchStates() {
  return (
    <Fragment>
      <Switch aria-label="Off" />
      <Switch aria-label="On" defaultChecked />
      <Switch aria-label="Disabled off" disabled />
      <Switch aria-label="Disabled on" defaultChecked disabled />
    </Fragment>
  );
}
