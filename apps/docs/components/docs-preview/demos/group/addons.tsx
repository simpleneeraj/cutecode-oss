import { Button } from "@cutecode/ui/components/button";
import { Group, GroupText } from "@cutecode/ui/components/group";
import { Input } from "@cutecode/ui/components/input";

export function GroupAddons() {
  return (
    <Group>
      <GroupText>https://</GroupText>
      <Input aria-label="Site address" placeholder="cuteui.dev" />
      <Button>Go</Button>
    </Group>
  );
}
