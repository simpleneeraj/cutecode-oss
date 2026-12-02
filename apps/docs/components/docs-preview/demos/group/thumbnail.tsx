import { Button } from "@cutecode/ui/components/button";
import { Group } from "@cutecode/ui/components/group";

export function GroupThumbnail() {
  return (
    <Group>
      <Button variant="gray">Day</Button>
      <Button variant="gray">Week</Button>
      <Button variant="gray">Month</Button>
    </Group>
  );
}
