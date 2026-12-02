import { ToggleGroup, ToggleGroupItem } from "@cutecode/ui/components/toggle-group";
import { Fragment } from "react";

export function ToggleGroupDisabled() {
  return (
    <Fragment>
      <ToggleGroup aria-label="Whole group" defaultValue={["list"]} disabled>
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="One item" defaultValue={["list"]}>
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem disabled value="grid">
          Grid
        </ToggleGroupItem>
      </ToggleGroup>
    </Fragment>
  );
}
