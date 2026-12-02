import { Button } from "@cutecode/ui/components/button";
import { Group, GroupSeparator } from "@cutecode/ui/components/group";
import { Fragment } from "react";

export function GroupPreview() {
  return (
    <Fragment>
      <Group>
        <Button variant="gray">Day</Button>
        <Button variant="gray">Week</Button>
        <Button variant="gray">Month</Button>
      </Group>
      <Group>
        <Button variant="outline">Undo</Button>
        <GroupSeparator />
        <Button variant="outline">Redo</Button>
      </Group>
    </Fragment>
  );
}
