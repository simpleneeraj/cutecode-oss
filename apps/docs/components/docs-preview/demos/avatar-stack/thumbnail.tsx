import { AvatarStack } from "@cutecode/ui/tactile/avatar-stack";
import { Tone } from "@cutecode/ui/tactile/tone";

const people = [
  { id: "ada", initials: "AL", tone: Tone.Accent },
  { id: "grace", initials: "GH", tone: Tone.Gray },
  { id: "linus", initials: "LT", tone: Tone.Neutral },
  { id: "margaret", initials: "MH" },
];

export function AvatarStackThumbnail() {
  return <AvatarStack people={people} />;
}
