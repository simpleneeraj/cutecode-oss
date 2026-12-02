import { Toggle } from "@cutecode/ui/components/toggle";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { Fragment } from "react";

export function TogglePreview() {
  return (
    <Fragment>
      <Toggle aria-label="Favorite">
        <HeartIcon aria-hidden="true" />
      </Toggle>
      <Toggle defaultPressed>Pinned</Toggle>
      <Toggle variant="outline">Mute</Toggle>
    </Fragment>
  );
}
