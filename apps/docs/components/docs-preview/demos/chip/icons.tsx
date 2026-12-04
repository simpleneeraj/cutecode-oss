"use client";

import { Chip } from "@cutecode/ui/tactile/chip";
import { Tone } from "@cutecode/ui/tactile/tone";
import { HeartIcon } from "@solar-icons/react/linear/heart";
import { StarIcon } from "@solar-icons/react/linear/star";
import { Fragment } from "react";

export function ChipIcons() {
  return (
    <Fragment>
      <Chip icon={StarIcon}>Starred</Chip>
      <Chip icon={HeartIcon} tone={Tone.Accent}>
        Liked
      </Chip>
    </Fragment>
  );
}
