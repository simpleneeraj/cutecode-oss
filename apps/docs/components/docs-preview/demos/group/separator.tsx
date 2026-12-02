import { Button } from "@cutecode/ui/components/button";
import { Group, GroupSeparator } from "@cutecode/ui/components/group";

export function GroupSeparators() {
  return (
    <Group>
      <Button variant="tinted">Copy</Button>
      <GroupSeparator />
      <Button variant="tinted">Paste</Button>
    </Group>
  );
}
