"use client";

import { Button } from "@cutecode/ui/components/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { useState } from "react";

const commitId = "a1c94e2";

export function TooltipCopy() {
  const [isCopied, setIsCopied] = useState(false);

  function copyCommitId() {
    navigator.clipboard.writeText(commitId).then(() => setIsCopied(true));
  }

  function resetAfterClose(open: boolean) {
    if (open) {
      return;
    }
    setIsCopied(false);
  }

  return (
    <div className="flex w-full max-w-80 min-w-0 items-center gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="truncate text-density-body font-medium text-foreground">Fix the share sheet on iPad</p>
        <p className="font-mono text-density-footnote text-muted-foreground">{commitId}</p>
      </div>
      <Tooltip onOpenChangeComplete={resetAfterClose}>
        <TooltipTrigger
          closeOnClick={false}
          onClick={copyCommitId}
          render={<Button aria-label="Copy commit ID" size="icon-sm" variant="ghost" />}
        >
          <CopyIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipPopup>{isCopied ? "Copied" : "Copy commit ID"}</TooltipPopup>
      </Tooltip>
    </div>
  );
}
