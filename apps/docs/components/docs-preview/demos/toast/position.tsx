"use client";

import { Button } from "@cutecode/ui/components/button";
import { type ToastData, ToastPrimitive, ToastProvider } from "@cutecode/ui/components/toast";

const topToastManager = ToastPrimitive.createToastManager<ToastData>();

function showToast() {
  topToastManager.add({ title: "Snippet saved", type: "success" });
}

export function ToastPosition() {
  return (
    <ToastProvider position="top-center" toastManager={topToastManager}>
      <Button onClick={showToast} variant="outline">
        Show at top
      </Button>
    </ToastProvider>
  );
}
