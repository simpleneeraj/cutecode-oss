import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Input } from "@cutecode/ui/components/input";
import { Label } from "@cutecode/ui/components/label";
import { Fragment } from "react";

export function LabelPreview() {
  return (
    <Fragment>
      <Label htmlFor="label-preview-name">Name</Label>
      <Input id="label-preview-name" placeholder="Ada Lovelace" />
      <Label>
        <Checkbox />
        Remember me
      </Label>
    </Fragment>
  );
}
