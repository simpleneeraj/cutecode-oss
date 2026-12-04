"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuTrigger,
} from "@cutecode/ui/components/menu";
import { Tuning2Icon } from "@solar-icons/react/linear/tuning-2";
import { useState } from "react";

export function MenuViewOptions() {
  const [showCompleted, setShowCompleted] = useState(false);
  const [showSubtasks, setShowSubtasks] = useState(true);
  const [compactRows, setCompactRows] = useState(false);

  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>
        <Tuning2Icon aria-hidden="true" />
        View
      </MenuTrigger>
      <MenuPopup align="end">
        <MenuGroup>
          <MenuGroupLabel>Tasks</MenuGroupLabel>
          <MenuCheckboxItem checked={showCompleted} onCheckedChange={setShowCompleted} variant="switch">
            Show completed
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={showSubtasks} onCheckedChange={setShowSubtasks} variant="switch">
            Show subtasks
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={compactRows} onCheckedChange={setCompactRows} variant="switch">
            Compact rows
          </MenuCheckboxItem>
        </MenuGroup>
      </MenuPopup>
    </Menu>
  );
}
