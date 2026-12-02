import { Avatar, AvatarFallback, AvatarImage } from "@cutecode/ui/components/avatar";

export function AvatarDelay() {
  return (
    <Avatar>
      <AvatarImage alt="Grace Hopper" src="/brand/missing-photo.png" />
      <AvatarFallback delay={600}>GH</AvatarFallback>
    </Avatar>
  );
}
