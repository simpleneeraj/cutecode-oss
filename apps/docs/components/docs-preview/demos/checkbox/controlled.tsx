"use client";

import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Label } from "@cutecode/ui/components/label";
import { Fragment, useState } from "react";

export function CheckboxControlled() {
  const [checked, setChecked] = useState(false);

  return (
    <Fragment>
      <Label>
        <Checkbox checked={checked} onCheckedChange={setChecked} />
        Subscribe
      </Label>
      <span>{checked ? "Subscribed" : "Not subscribed"}</span>
    </Fragment>
  );
}
