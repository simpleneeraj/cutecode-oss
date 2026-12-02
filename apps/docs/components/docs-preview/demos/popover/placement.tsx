import { Button } from "@cutecode/ui/components/button";
import { Popover, PopoverPopup, PopoverTrigger } from "@cutecode/ui/components/popover";
import { Fragment } from "react";

export function PopoverPlacement() {
  return (
    <Fragment>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>Top</PopoverTrigger>
        <PopoverPopup side="top">Opens above.</PopoverPopup>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>Right</PopoverTrigger>
        <PopoverPopup align="start" side="right">
          Opens to the right.
        </PopoverPopup>
      </Popover>
    </Fragment>
  );
}
