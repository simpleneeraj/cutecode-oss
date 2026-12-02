import { Button } from "@cutecode/ui/components/button";
import { Group } from "@cutecode/ui/components/group";

export function GroupVertical() {
  return (
    <Group orientation="vertical">
      <Button variant="gray">Top</Button>
      <Button variant="gray">Middle</Button>
      <Button variant="gray">Bottom</Button>
    </Group>
  );
}
