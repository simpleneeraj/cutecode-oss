"use client";

import { Button } from "@cutecode/ui/components/button";
import { ToastProvider, toastManager } from "@cutecode/ui/components/toast";
import { Fragment } from "react";

function showInfo() {
  toastManager.add({ title: "Update available", type: "info" });
}

function showSuccess() {
  toastManager.add({ title: "Snippet saved", type: "success" });
}

function showWarning() {
  toastManager.add({ title: "Storage almost full", type: "warning" });
}

function showError() {
  toastManager.add({ title: "Could not save", type: "error" });
}

function showLoading() {
  toastManager.add({ title: "Saving", type: "loading" });
}

export function ToastTypes() {
  return (
    <ToastProvider>
      <Fragment>
        <Button onClick={showInfo} variant="outline">
          Info
        </Button>
        <Button onClick={showSuccess} variant="outline">
          Success
        </Button>
        <Button onClick={showWarning} variant="outline">
          Warning
        </Button>
        <Button onClick={showError} variant="outline">
          Error
        </Button>
        <Button onClick={showLoading} variant="outline">
          Loading
        </Button>
      </Fragment>
    </ToastProvider>
  );
}
