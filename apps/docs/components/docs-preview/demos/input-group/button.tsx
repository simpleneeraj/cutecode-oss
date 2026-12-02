"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@cutecode/ui/components/input-group";
import { CopyCheckIcon } from "@solar-icons/react/linear/copy-check";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { useState } from "react";

const shareLink = "https://cuteui.dev/s/launch-plan";

export function InputGroupCopyButton() {
  const [isCopied, setIsCopied] = useState(false);

  function copyLink() {
    navigator.clipboard.writeText(shareLink).then(() => setIsCopied(true));
  }

  return (
    <InputGroup>
      <InputGroupInput aria-label="Share link" defaultValue={shareLink} readOnly />
      <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label={isCopied ? "Copied" : "Copy link"} onClick={copyLink}>
          {isCopied ? <CopyCheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
