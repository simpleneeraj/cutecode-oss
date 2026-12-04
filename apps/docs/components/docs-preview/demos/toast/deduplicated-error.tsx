"use client";

import { Button } from "@cutecode/ui/components/button";
import { toastManager } from "@cutecode/ui/components/toast";
import { RefreshIcon } from "@solar-icons/react/linear/refresh";
import { useState } from "react";

const syncErrorId = "sync-error";

function describeAttempts(attempts: number) {
  if (attempts === 1) {
    return "You’re offline. Check your connection and try again.";
  }
  return `Tried ${attempts} times. Check your connection and try again.`;
}

export function ToastDeduplicatedError() {
  const [attempts, setAttempts] = useState(0);

  function syncNotes() {
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    toastManager.add({
      id: syncErrorId,
      type: "error",
      priority: "high",
      title: "Couldn’t sync your notes",
      description: describeAttempts(nextAttempts),
      onClose: () => setAttempts(0),
    });
  }

  return (
    <Button onClick={syncNotes} variant="outline">
      <RefreshIcon aria-hidden="true" />
      Sync now
    </Button>
  );
}
