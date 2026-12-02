import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@cutecode/ui/components/avatar";

const reviewers = [
  { id: "ada", initials: "AL" },
  { id: "grace", initials: "GH" },
  { id: "linus", initials: "LT" },
];

export function AvatarGroupDemo() {
  return (
    <AvatarGroup aria-label="5 reviewers" role="img">
      {reviewers.map((reviewer) => (
        <Avatar aria-hidden="true" key={reviewer.id}>
          <AvatarFallback>{reviewer.initials}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount aria-hidden="true">+2</AvatarGroupCount>
    </AvatarGroup>
  );
}
