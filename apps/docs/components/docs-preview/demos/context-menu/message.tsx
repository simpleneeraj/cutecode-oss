"use client";

import { Button } from "@cutecode/ui/components/button";
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@cutecode/ui/components/context-menu";
import { CopyIcon } from "@solar-icons/react/linear/copy";
import { PinIcon } from "@solar-icons/react/linear/pin";
import { ReplyIcon } from "@solar-icons/react/linear/reply";
import { TrashBinTrashIcon } from "@solar-icons/react/linear/trash-bin-trash";
import { useState } from "react";

const message = {
  author: "Maya Patel",
  sentAt: "9:41 AM",
  text: "Can you send the final logo files before Friday? The print shop needs them by noon.",
};

function DeletedMessage({ onUndo }: { onUndo: () => void }) {
  return (
    <div className="flex w-full max-w-xs items-center justify-between gap-3">
      <p className="text-density-subheadline text-muted-foreground">You deleted this message.</p>
      <Button onClick={onUndo} size="sm" variant="ghost">
        Undo
      </Button>
    </div>
  );
}

export function ContextMenuMessage() {
  const [isPinned, setIsPinned] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const pinLabel = isPinned ? "Unpin message" : "Pin message";

  if (isDeleted) {
    return <DeletedMessage onUndo={() => setIsDeleted(false)} />;
  }

  return (
    <div className="flex w-full max-w-xs min-w-0 flex-col gap-1">
      <div className="flex min-w-0 items-center gap-2 text-density-footnote text-muted-foreground">
        <span className="truncate font-medium text-foreground">{message.author}</span>
        <span>{message.sentAt}</span>
        {isPinned ? (
          <span className="flex items-center gap-1">
            <PinIcon aria-hidden="true" className="size-3.5" />
            Pinned
          </span>
        ) : null}
      </div>
      <ContextMenu>
        <ContextMenuTrigger
          className="rounded-density-surface bg-muted px-4 py-3 text-density-body outline-none select-none focus-visible:shadow-focus"
          tabIndex={0}
        >
          {message.text}
        </ContextMenuTrigger>
        <ContextMenuPopup>
          <ContextMenuItem>
            <ReplyIcon aria-hidden="true" />
            Reply
          </ContextMenuItem>
          <ContextMenuItem onClick={() => navigator.clipboard.writeText(message.text)}>
            <CopyIcon aria-hidden="true" />
            Copy text
          </ContextMenuItem>
          <ContextMenuItem onClick={() => setIsPinned(!isPinned)}>
            <PinIcon aria-hidden="true" />
            {pinLabel}
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem onClick={() => setIsDeleted(true)} variant="destructive">
            <TrashBinTrashIcon aria-hidden="true" />
            Delete for me
          </ContextMenuItem>
        </ContextMenuPopup>
      </ContextMenu>
    </div>
  );
}
