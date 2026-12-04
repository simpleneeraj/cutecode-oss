"use client";

import { Chip } from "@cutecode/ui/tactile/chip";
import { Tone } from "@cutecode/ui/tactile/tone";
import { StarIcon } from "@solar-icons/react/linear/star";
import { Fragment } from "react";

export function ChipThumbnail() {
  return (
    <Fragment>
      <Chip>Draft</Chip>
      <Chip icon={StarIcon} tone={Tone.Accent}>
        Starred
      </Chip>
      <Chip tone={Tone.Neutral}>Published</Chip>
      <Chip tone={Tone.Gray}>TypeScript</Chip>
    </Fragment>
  );
}
