import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { Fragment } from "react";

export function CheckboxStates() {
  return (
    <Fragment>
      <Label>
        <Checkbox />
        Unchecked
      </Label>
      <Label>
        <Checkbox defaultChecked />
        Checked
      </Label>
      <Label>
        <Checkbox indeterminate />
        Mixed
      </Label>
    </Fragment>
  );
}
