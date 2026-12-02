"use client";

import { Button } from "@cutecode/ui/components/button";
import { ToastProvider, toastManager } from "@cutecode/ui/components/toast";

function showToast() {
  toastManager.add({ title: "Snippet saved", type: "success" });
}

export function ToastPosition() {
  return (
    <ToastProvider position="top-center">
      <Button onClick={showToast} variant="outline">
        Show at top
      </Button>
    </ToastProvider>
  );
}
