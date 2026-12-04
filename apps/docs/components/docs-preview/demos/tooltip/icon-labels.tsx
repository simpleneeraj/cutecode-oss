import { Toolbar, ToolbarButton } from "@cutecode/ui/components/toolbar";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { ChatRoundLineIcon } from "@solar-icons/react/linear/chat-round-line";
import { HistoryIcon } from "@solar-icons/react/linear/history";
import { ShareIcon } from "@solar-icons/react/linear/share";
import { UndoLeftIcon } from "@solar-icons/react/linear/undo-left";
import { UndoRightIcon } from "@solar-icons/react/linear/undo-right";
import type { ReactNode } from "react";

function IconAction({ label, icon }: { label: string; icon: ReactNode }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<ToolbarButton aria-label={label} size="sm" />}>{icon}</TooltipTrigger>
      <TooltipPopup side="bottom">{label}</TooltipPopup>
    </Tooltip>
  );
}

export function TooltipIconLabels() {
  return (
    <div className="flex w-full max-w-md min-w-0 items-center justify-between gap-3">
      <p className="min-w-0 truncate text-density-body font-medium text-foreground">Q3 roadmap review</p>
      <TooltipProvider>
        <Toolbar aria-label="Document actions" className="shrink-0 gap-1">
          <IconAction icon={<UndoLeftIcon aria-hidden="true" />} label="Undo" />
          <IconAction icon={<UndoRightIcon aria-hidden="true" />} label="Redo" />
          <IconAction icon={<ChatRoundLineIcon aria-hidden="true" />} label="Comments" />
          <IconAction icon={<HistoryIcon aria-hidden="true" />} label="Version history" />
          <IconAction icon={<ShareIcon aria-hidden="true" />} label="Share" />
        </Toolbar>
      </TooltipProvider>
    </div>
  );
}
