import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { Fragment } from "react";

export function ToggleGroupSizes() {
  return (
    <Fragment>
      <ToggleGroup aria-label="Small" defaultValue={["day"]} size="sm">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Default" defaultValue={["day"]}>
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Large" defaultValue={["day"]} size="lg">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
    </Fragment>
  );
}
