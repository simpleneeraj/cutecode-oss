import { Chip } from "@cutecode/ui/tactile/chip";
import { Tone } from "@cutecode/ui/tactile/tone";
import { Fragment } from "react";

export function ChipTones() {
  return (
    <Fragment>
      <Chip tone={Tone.Neutral}>Neutral</Chip>
      <Chip tone={Tone.Gray}>Gray</Chip>
      <Chip tone={Tone.Accent}>Accent</Chip>
    </Fragment>
  );
}
