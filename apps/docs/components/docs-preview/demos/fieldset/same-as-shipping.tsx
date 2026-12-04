"use client";

import { Checkbox } from "@cutecode/ui/components/checkbox";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Input } from "@cutecode/ui/components/input";
import { Label } from "@cutecode/ui/components/label";
import { useState } from "react";

import { fieldsetSameAsShippingStyles } from "./same-as-shipping.style";

const styles = fieldsetSameAsShippingStyles();

export function FieldsetSameAsShipping() {
  const [isSameAsShipping, setIsSameAsShipping] = useState(true);

  return (
    <div className={styles.root()}>
      <Label>
        <Checkbox checked={isSameAsShipping} onCheckedChange={setIsSameAsShipping} />
        Bill to my shipping address
      </Label>
      <Fieldset className={styles.fieldset()} disabled={isSameAsShipping}>
        <FieldsetLegend>Billing address</FieldsetLegend>
        <Field className={styles.field()} name="street">
          <FieldLabel>Street address</FieldLabel>
          <Input autoComplete="billing address-line1" defaultValue="221 Baker Street" type="text" />
        </Field>
        <div className={styles.row()}>
          <Field className={styles.field()} name="city">
            <FieldLabel>City</FieldLabel>
            <Input autoComplete="billing address-level2" defaultValue="London" type="text" />
          </Field>
          <Field className={styles.field()} name="postalCode">
            <FieldLabel>Postcode</FieldLabel>
            <Input autoComplete="billing postal-code" defaultValue="NW1 6XE" type="text" />
          </Field>
        </div>
      </Fieldset>
    </div>
  );
}
