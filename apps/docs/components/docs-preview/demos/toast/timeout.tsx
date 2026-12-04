"use client";

import { Button } from "@cutecode/ui/components/button";
import { toastManager } from "@cutecode/ui/components/toast";

function showToast() {
  toastManager.add({ title: "This one stays until you dismiss it", timeout: 0 });
}

export function ToastTimeout() {
  return (
    <Button onClick={showToast} variant="outline">
      Show sticky toast
    </Button>
  );
}
