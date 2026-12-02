import { Toggle } from "@cutecode/ui/components/toggle";
import { Fragment } from "react";

export function ToggleThumbnail() {
  return (
    <Fragment>
      <Toggle>Mute</Toggle>
      <Toggle defaultPressed>Pinned</Toggle>
      <Toggle variant="outline">Share</Toggle>
    </Fragment>
  );
}
