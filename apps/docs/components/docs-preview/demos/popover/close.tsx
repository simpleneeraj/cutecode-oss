import { Button } from "@cutecode/ui/components/button";
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@cutecode/ui/components/popover";

export function PopoverCloseDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Delete draft</PopoverTrigger>
      <PopoverPopup>
        <div>
          <PopoverTitle>Delete this draft?</PopoverTitle>
          <PopoverDescription>You cannot undo this.</PopoverDescription>
          <PopoverClose render={<Button size="sm" variant="gray" />}>Cancel</PopoverClose>
        </div>
      </PopoverPopup>
    </Popover>
  );
}
