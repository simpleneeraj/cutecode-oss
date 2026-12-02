"use client";

import { Button } from "@cutecode/ui/components/button";
import { ToastProvider, toastManager } from "@cutecode/ui/components/toast";

function showToast() {
  toastManager.add({ title: "This one stays until you dismiss it", timeout: 0 });
}

export function ToastTimeout() {
  return (
    <ToastProvider>
      <Button onClick={showToast} variant="outline">
        Show sticky toast
      </Button>
    </ToastProvider>
  );
}
