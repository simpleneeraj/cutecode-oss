import { Toggle } from "@cutecode/ui/components/toggle";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { StarIcon } from "@solar-icons/react/linear/star";
import { Fragment } from "react";

export function ToggleIcons() {
  return (
    <Fragment>
      <Toggle aria-label="Favorite">
        <HeartIcon aria-hidden="true" />
      </Toggle>
      <Toggle aria-label="Star" defaultPressed>
        <StarIcon aria-hidden="true" />
      </Toggle>
      <Toggle>
        <StarIcon aria-hidden="true" />
        Starred
      </Toggle>
    </Fragment>
  );
}
