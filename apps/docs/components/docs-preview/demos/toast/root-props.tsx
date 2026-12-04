"use client";

import { Button } from "@cutecode/ui/components/button";
import { ToastProvider, toastManager } from "@cutecode/ui/components/toast";

function showToast() {
  toastManager.add({
    title: "Export ready",
    description: "Your file is in Downloads.",
    data: { rootProps: { "aria-label": "Export ready, file in Downloads" } },
  });
}

export function ToastRootProps() {
  return (
    <ToastProvider>
      <Button onClick={showToast} variant="outline">
        Export file
      </Button>
    </ToastProvider>
  );
}
