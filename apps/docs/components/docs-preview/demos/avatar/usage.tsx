import { Avatar, AvatarFallback, AvatarImage } from "@cutecode/ui/components/avatar";

export function AvatarUsage() {
  return (
    <Avatar>
      <AvatarImage alt="Ada Lovelace" src="/brand/ada.png" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
}
