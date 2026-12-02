import { Switch } from "@cutecode/ui/components/switch";
import { Fragment } from "react";

export function SwitchThumbnail() {
  return (
    <Fragment>
      <Switch aria-label="Notifications" defaultChecked />
      <Switch aria-label="Sounds" />
      <Switch aria-label="Locked" disabled />
    </Fragment>
  );
}
