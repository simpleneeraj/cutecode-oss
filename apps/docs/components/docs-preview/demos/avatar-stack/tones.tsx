import { AvatarStack } from "@cutecode/ui/tactile/avatar-stack";
import { Tone } from "@cutecode/ui/tactile/tone";
import { Fragment } from "react";

const accent = [
  { id: "ada", initials: "AL", tone: Tone.Accent },
  { id: "grace", initials: "GH", tone: Tone.Accent },
];
const gray = [
  { id: "linus", initials: "LT", tone: Tone.Gray },
  { id: "margaret", initials: "MH", tone: Tone.Gray },
];
const neutral = [
  { id: "alan", initials: "AT", tone: Tone.Neutral },
  { id: "edsger", initials: "ED", tone: Tone.Neutral },
];

export function AvatarStackTones() {
  return (
    <Fragment>
      <AvatarStack people={accent} />
      <AvatarStack people={gray} />
      <AvatarStack people={neutral} />
    </Fragment>
  );
}
