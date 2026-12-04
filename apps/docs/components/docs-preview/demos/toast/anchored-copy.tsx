"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@cutecode/ui/components/input-group";
import { AnchoredToastProvider, anchoredToastManager } from "@cutecode/ui/components/toast";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import type { MouseEvent } from "react";

const shareLink = "https://cutecode.app/s/launch-plan";
const copyToastId = "share-link-copy";
const copiedTimeout = 1500;

function showCopied(anchor: Element) {
  anchoredToastManager.add({
    id: copyToastId,
    title: "Copied",
    timeout: copiedTimeout,
    positionerProps: { anchor, side: "top" },
    data: { tooltipStyle: true },
  });
}

function showCopyFailed(anchor: Element) {
  anchoredToastManager.add({
    id: copyToastId,
    type: "error",
    title: "Couldn’t copy the link",
    description: "Select the link and copy it yourself.",
    positionerProps: { anchor, side: "top" },
    data: { tooltipStyle: false },
  });
}

function copyLink(event: MouseEvent<HTMLButtonElement>) {
  const anchor = event.currentTarget;
  navigator.clipboard.writeText(shareLink).then(
    () => showCopied(anchor),
    () => showCopyFailed(anchor),
  );
}

export function ToastAnchoredCopy() {
  return (
    <AnchoredToastProvider>
      <InputGroup>
        <InputGroupInput aria-label="Share link" defaultValue={shareLink} readOnly />
        <InputGroupAddon align="inline-end">
          <InputGroupButton aria-label="Copy link" onClick={copyLink}>
            <CopyIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </AnchoredToastProvider>
  );
}
