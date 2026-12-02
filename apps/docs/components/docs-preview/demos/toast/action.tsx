"use client";

import { Button } from "@cutecode/ui/components/button";
import { ToastProvider, toastManager } from "@cutecode/ui/components/toast";

function showToast() {
  toastManager.add({
    title: "Snippet deleted",
    actionProps: { children: "Undo" },
  });
}

export function ToastAction() {
  return (
    <ToastProvider>
      <Button onClick={showToast} variant="outline">
        Delete snippet
      </Button>
    </ToastProvider>
  );
}
