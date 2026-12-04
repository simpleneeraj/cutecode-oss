"use client";

import { Button } from "@cutecode/ui/components/button";
import { ToastProvider, toastManager } from "@cutecode/ui/components/toast";

const messages = ["Draft saved", "Image uploaded", "Link copied"];

function showToasts() {
  messages.forEach((title) => toastManager.add({ title }));
}

export function ToastStacking() {
  return (
    <ToastProvider>
      <Button onClick={showToasts} variant="outline">
        Show 3 toasts
      </Button>
    </ToastProvider>
  );
}
