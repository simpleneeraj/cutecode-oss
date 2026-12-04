"use client";

import { Button } from "@cutecode/ui/components/button";
import { toastManager } from "@cutecode/ui/components/toast";
import { UploadMinimalisticIcon } from "@solar-icons/react/linear/upload-minimalistic";

const uploadDuration = 4000;

function uploadFile(signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, uploadDuration);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason);
      },
      { once: true },
    );
  });
}

function startUpload() {
  const controller = new AbortController();
  toastManager
    .promise(uploadFile(controller.signal), {
      loading: {
        title: "Uploading cover.png…",
        description: "2.4 MB",
        actionProps: { children: "Cancel", onClick: () => controller.abort() },
      },
      success: { title: "cover.png uploaded", description: "It’s in your media library.", actionProps: undefined },
      error: { title: "Upload canceled", description: "Nothing was saved.", actionProps: undefined },
    })
    .catch(() => undefined);
}

export function ToastUpload() {
  return (
    <Button onClick={startUpload} variant="outline">
      <UploadMinimalisticIcon aria-hidden="true" />
      Upload cover
    </Button>
  );
}
