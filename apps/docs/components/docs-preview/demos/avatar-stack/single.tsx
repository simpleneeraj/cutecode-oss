import { AvatarStack } from "@cutecode/ui/tactile/avatar-stack";

const people = [{ id: "ada", initials: "AL" }];

export function AvatarStackSingle() {
  return <AvatarStack people={people} />;
}
