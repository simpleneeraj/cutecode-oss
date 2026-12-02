import { AvatarStack } from "@cutecode/ui/tactile/avatar-stack";

const people = [
  { id: "ada", initials: "AL" },
  { id: "grace", initials: "GH" },
  { id: "linus", initials: "LT" },
];

export function AvatarStackUsage() {
  return <AvatarStack people={people} />;
}
