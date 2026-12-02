import { Button } from "@cutecode/ui/components/button";
import { Popover, PopoverPopup, PopoverTrigger } from "@cutecode/ui/components/popover";

export function PopoverTooltipStyle() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Hint</PopoverTrigger>
      <PopoverPopup tooltipStyle>A short note that wraps to fit.</PopoverPopup>
    </Popover>
  );
}
