import { ToggleGroup, ToggleGroupItem, ToggleGroupVariant } from "@cutecode/ui/components/toggle-group";
import { Fragment } from "react";

export function ToggleGroupOutline() {
  return (
    <Fragment>
      <ToggleGroup aria-label="Text style" defaultValue={["bold"]} multiple variant={ToggleGroupVariant.Outline}>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        aria-label="Align"
        defaultValue={["start"]}
        orientation="vertical"
        variant={ToggleGroupVariant.Outline}
      >
        <ToggleGroupItem value="start">Start</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="end">End</ToggleGroupItem>
      </ToggleGroup>
    </Fragment>
  );
}
