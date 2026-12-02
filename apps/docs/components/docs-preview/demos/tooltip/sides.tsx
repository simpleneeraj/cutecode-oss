import { Button } from "@cutecode/ui/components/button";
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from "@cutecode/ui/components/tooltip";
import { Fragment } from "react";

export function TooltipSides() {
  return (
    <TooltipProvider>
      <Fragment>
        <Tooltip>
          <TooltipTrigger render={<Button variant="gray" />}>Top</TooltipTrigger>
          <TooltipPopup side="top">Shown above</TooltipPopup>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="gray" />}>Bottom</TooltipTrigger>
          <TooltipPopup side="bottom">Shown below</TooltipPopup>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="gray" />}>Left</TooltipTrigger>
          <TooltipPopup side="left">Shown left</TooltipPopup>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="gray" />}>Right</TooltipTrigger>
          <TooltipPopup side="right">Shown right</TooltipPopup>
        </Tooltip>
      </Fragment>
    </TooltipProvider>
  );
}
