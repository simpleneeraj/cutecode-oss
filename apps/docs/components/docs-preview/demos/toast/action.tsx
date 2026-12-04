"use client";

import { Button } from "@cutecode/ui/components/button";
import { toastManager } from "@cutecode/ui/components/toast";
import { ArchiveIcon } from "@solar-icons/react/linear/archive";
import { useState } from "react";

export function ToastAction() {
  const [isArchived, setIsArchived] = useState(false);

  function archiveProject() {
    setIsArchived(true);
    const toastId = toastManager.add({
      title: "Project archived",
      description: "Launch plan is hidden from your list.",
      onRemove: () => setIsArchived(false),
      actionProps: {
        children: "Undo",
        onClick: () => {
          setIsArchived(false);
          toastManager.close(toastId);
        },
      },
    });
  }

  return (
    <Button disabled={isArchived} onClick={archiveProject} variant="outline">
      <ArchiveIcon aria-hidden="true" />
      {isArchived ? "Archived" : "Archive project"}
    </Button>
  );
}
