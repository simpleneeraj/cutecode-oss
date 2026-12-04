"use client";

import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { StickyNote } from "@cutecode/ui/tactile/sticky-note";
import { useState } from "react";

import { stickyNoteChecklistStyles } from "./checklist.style";

enum LaunchTask {
  Changelog = "changelog",
  Pricing = "pricing",
  Email = "email",
}

const tasks = [
  { value: LaunchTask.Changelog, label: "Post the changelog" },
  { value: LaunchTask.Pricing, label: "Check the pricing page" },
  { value: LaunchTask.Email, label: "Send the launch email" },
];

const styles = stickyNoteChecklistStyles();

export function StickyNoteChecklist() {
  const [done, setDone] = useState([LaunchTask.Changelog]);

  function toggleTask(value: LaunchTask, checked: boolean) {
    setDone((current) => (checked ? [...current, value] : current.filter((task) => task !== value)));
  }

  return (
    <StickyNote>
      <div className={styles.list()}>
        <p className={styles.title()}>Before launch</p>
        {tasks.map((task) => (
          <Label className={styles.item()} key={task.value}>
            <Checkbox
              checked={done.includes(task.value)}
              onCheckedChange={(checked) => toggleTask(task.value, checked)}
            />
            {task.label}
          </Label>
        ))}
      </div>
    </StickyNote>
  );
}
