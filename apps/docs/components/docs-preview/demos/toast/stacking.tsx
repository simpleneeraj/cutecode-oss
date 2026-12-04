"use client";

import { Button } from "@cutecode/ui/components/button";
import { toastManager } from "@cutecode/ui/components/toast";

const messages = [
  { title: "Invite sent" },
  {
    title: "Maya commented on Launch plan",
    description: "“Can we move the review to Thursday? The design pass needs one more day.”",
  },
  { title: "Backup finished", description: "Your workspace is saved.", type: "success" },
];

function showToasts() {
  messages.forEach((message) => toastManager.add(message));
}

export function ToastStacking() {
  return (
    <Button onClick={showToasts} variant="outline">
      Show 3 toasts
    </Button>
  );
}
