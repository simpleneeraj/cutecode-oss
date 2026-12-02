"use client";

import { Button } from "@cutecode/ui/components/button";
import { ToastProvider, toastManager } from "@cutecode/ui/components/toast";

function showToast() {
  toastManager.add({ title: "Copied to clipboard" });
}

export function ToastUsage() {
  return (
    <ToastProvider>
      <Button onClick={showToast} variant="outline">
        Copy link
      </Button>
    </ToastProvider>
  );
}
