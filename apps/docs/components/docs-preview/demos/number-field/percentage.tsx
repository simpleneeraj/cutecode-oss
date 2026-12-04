"use client";

import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";
import { useState } from "react";

const planPrice = 40;

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function describeDiscountedPrice(discount: number | null) {
  const price = planPrice * (1 - (discount ?? 0));
  return `Customers pay ${dollars.format(price)} instead of ${dollars.format(planPrice)} for the first month.`;
}

export function NumberFieldPercentage() {
  const [discount, setDiscount] = useState<number | null>(0.25);

  return (
    <Field>
      <FieldLabel>Discount</FieldLabel>
      <NumberField
        format={{ style: "percent" }}
        locale="en-US"
        max={1}
        min={0}
        onValueChange={setDiscount}
        step={0.05}
        value={discount}
      >
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>{describeDiscountedPrice(discount)}</FieldDescription>
    </Field>
  );
}
