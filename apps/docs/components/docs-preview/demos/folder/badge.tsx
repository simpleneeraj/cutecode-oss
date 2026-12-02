"use client";

import { Button } from "@cutecode/ui/components/button";
import { Folder } from "@cutecode/ui/tactile/folder";
import { FolderBadge } from "@cutecode/ui/tactile/folder-badge";
import { Fragment, useState } from "react";

export function FolderBadgeDemo() {
  const [value, setValue] = useState(2);

  return (
    <Fragment>
      <Folder count="Inbox" title="Mail">
        <FolderBadge value={value} />
      </Folder>
      <Button onClick={() => setValue(value + 1)} variant="gray">
        Add
      </Button>
      <Button onClick={() => setValue(Math.max(0, value - 1))} variant="gray">
        Remove
      </Button>
    </Fragment>
  );
}
