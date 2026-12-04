import { Button } from "@cutecode/ui/components/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { DownloadMinimalisticIcon } from "@solar-icons/react/linear/download-minimalistic";
import { LockKeyholeMinimalisticIcon } from "@solar-icons/react/linear/lock-keyhole-minimalistic";

export function TooltipDisabledReason() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="gray">
        <DownloadMinimalisticIcon aria-hidden="true" />
        Export 1080p
      </Button>
      <Tooltip>
        <TooltipTrigger
          render={<span className="inline-flex rounded-control outline-none focus-visible:shadow-focus" tabIndex={0} />}
        >
          <Button disabled>
            <LockKeyholeMinimalisticIcon aria-hidden="true" />
            Export 4K
          </Button>
        </TooltipTrigger>
        <TooltipPopup>4K export comes with Pro</TooltipPopup>
      </Tooltip>
    </div>
  );
}
