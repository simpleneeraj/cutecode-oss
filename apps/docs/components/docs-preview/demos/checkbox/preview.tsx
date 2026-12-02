import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { Fragment } from "react";

export function CheckboxPreview() {
  return (
    <Fragment>
      <Label>
        <Checkbox defaultChecked />
        Email me updates
      </Label>
      <Label>
        <Checkbox />
        Share my usage
      </Label>
    </Fragment>
  );
}
