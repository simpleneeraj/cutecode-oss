import { Input } from "@cutecode/ui/components/input";
import { Label } from "@cutecode/ui/components/label";
import { Fragment } from "react";

export function LabelInput() {
  return (
    <Fragment>
      <Label htmlFor="label-input-title">Title</Label>
      <Input id="label-input-title" placeholder="My snippet" />
    </Fragment>
  );
}
