"use client";

import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Switch } from "@cutecode/ui/components/switch";
import { useState } from "react";

export function SwitchControlled() {
  const [isOn, setIsOn] = useState(false);

  return (
    <Field>
      <FieldLabel>
        <Switch checked={isOn} onCheckedChange={setIsOn} />
        {isOn ? "Sounds on" : "Sounds off"}
      </FieldLabel>
    </Field>
  );
}
