import { StatusBadge } from "@cutecode/ui/tactile/status-badge";
import { Tone } from "@cutecode/ui/tactile/tone";
import { Fragment } from "react";

export function StatusBadgeTones() {
  return (
    <Fragment>
      <StatusBadge tone={Tone.Accent}>Accent</StatusBadge>
      <StatusBadge tone={Tone.Gray}>Gray</StatusBadge>
      <StatusBadge tone={Tone.Neutral}>Neutral</StatusBadge>
    </Fragment>
  );
}
