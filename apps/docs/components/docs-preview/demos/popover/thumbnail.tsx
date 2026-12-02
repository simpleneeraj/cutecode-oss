import { Button } from "@cutecode/ui/components/button";
import { Popover, PopoverTrigger } from "@cutecode/ui/components/popover";

export function PopoverThumbnail() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Open popover</PopoverTrigger>
    </Popover>
  );
}
