import { Button } from "@cutecode/ui/components/button";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { HeartIcon } from "@solar-icons/react/linear/heart";

export function TooltipPreview() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button aria-label="Favorite" size="icon" variant="glass" />}>
          <HeartIcon aria-hidden="true" />
        </TooltipTrigger>
        <TooltipPopup>Add to favorites</TooltipPopup>
      </Tooltip>
    </TooltipProvider>
  );
}
