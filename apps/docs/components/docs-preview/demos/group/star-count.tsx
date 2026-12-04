"use client";

import { Button } from "@cutecode/ui/components/button";
import { Group, GroupText } from "@cutecode/ui/components/group";
import { StarIcon } from "@solar-icons/react/linear/star";
import { useState } from "react";

const starCount = 1284;

export function GroupStarCount() {
  const [isStarred, setIsStarred] = useState(false);
  const count = isStarred ? starCount + 1 : starCount;

  return (
    <Group aria-label="Stars for cutecode/ui">
      <Button onClick={() => setIsStarred(!isStarred)} variant="outline">
        <StarIcon aria-hidden="true" />
        {isStarred ? "Starred" : "Star"}
      </Button>
      <GroupText aria-live="polite">{count.toLocaleString("en-US")}</GroupText>
    </Group>
  );
}
