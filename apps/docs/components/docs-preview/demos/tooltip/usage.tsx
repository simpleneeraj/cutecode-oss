import { Button } from "@cutecode/ui/components/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@cutecode/ui/components/tooltip";

export function TooltipUsage() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button />}>Save</TooltipTrigger>
      <TooltipPopup>Save the snippet</TooltipPopup>
    </Tooltip>
  );
}
