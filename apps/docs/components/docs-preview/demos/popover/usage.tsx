import { Button } from "@cutecode/ui/components/button";
import { Popover, PopoverPopup, PopoverTrigger } from "@cutecode/ui/components/popover";

export function PopoverUsage() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Open</PopoverTrigger>
      <PopoverPopup>Hello from a popover.</PopoverPopup>
    </Popover>
  );
}
