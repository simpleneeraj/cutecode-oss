"use client";

import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";
import { useState } from "react";

export function RadioGroupControlled() {
  const [plan, setPlan] = useState("monthly");

  return (
    <RadioGroup onValueChange={(value) => setPlan(String(value))} value={plan}>
      <Label>
        <Radio value="monthly" />
        Monthly
      </Label>
      <Label>
        <Radio value="yearly" />
        Yearly
      </Label>
      <span>Plan: {plan}</span>
    </RadioGroup>
  );
}
