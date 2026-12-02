import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { Fragment } from "react";

export function CheckboxDisabled() {
  return (
    <Fragment>
      <Label>
        <Checkbox disabled />
        Disabled
      </Label>
      <Label>
        <Checkbox defaultChecked disabled />
        Disabled and checked
      </Label>
    </Fragment>
  );
}
