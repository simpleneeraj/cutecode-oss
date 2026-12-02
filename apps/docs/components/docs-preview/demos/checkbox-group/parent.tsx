"use client";

import { Checkbox } from "@cutecode/ui/components/checkbox";
import { CheckboxGroup } from "@cutecode/ui/components/checkbox-group";
import { Label } from "@cutecode/ui/components/label";
import { useState } from "react";

const toppings = ["cheese", "olives", "basil"];

export function CheckboxGroupParent() {
  const [value, setValue] = useState(["cheese"]);

  return (
    <CheckboxGroup allValues={toppings} aria-label="Toppings" onValueChange={setValue} value={value}>
      <Label>
        <Checkbox parent />
        All toppings
      </Label>
      {toppings.map((topping) => (
        <Label className="ps-6" key={topping}>
          <Checkbox value={topping} />
          {topping}
        </Label>
      ))}
    </CheckboxGroup>
  );
}
