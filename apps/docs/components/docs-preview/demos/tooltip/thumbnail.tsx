import { Button } from "@cutecode/ui/components/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";

export function TooltipThumbnail() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="gray" />}>Hover me</TooltipTrigger>
      <TooltipPopup>A short hint</TooltipPopup>
    </Tooltip>
  );
}
