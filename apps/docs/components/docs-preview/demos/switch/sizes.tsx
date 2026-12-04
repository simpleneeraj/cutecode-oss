import { Switch } from "@cutecode/ui/components/switch";
import { Fragment } from "react";

export function SwitchSizes() {
  return (
    <Fragment>
      <Switch aria-label="Small" defaultChecked size="sm" />
      <Switch aria-label="Default" defaultChecked />
      <Switch aria-label="Large" defaultChecked size="lg" />
    </Fragment>
  );
}
