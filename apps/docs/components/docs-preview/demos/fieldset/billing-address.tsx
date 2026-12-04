"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@cutecode/ui/components/select";
import { useState } from "react";

import { fieldsetBillingAddressStyles } from "./billing-address.style";

const countries = [
  { label: "United States", value: "us" },
  { label: "Canada", value: "ca" },
  { label: "United Kingdom", value: "gb" },
  { label: "Germany", value: "de" },
  { label: "India", value: "in" },
];

const styles = fieldsetBillingAddressStyles();

export function FieldsetBillingAddress() {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Form className={styles.form()} onFormSubmit={() => setIsSaved(true)}>
      <Fieldset className={styles.fieldset()}>
        <FieldsetLegend>Billing address</FieldsetLegend>
        <Field className={styles.field()} name="country">
          <FieldLabel>Country</FieldLabel>
          <Select defaultValue="us" items={countries}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectPopup>
              {countries.map((country) => (
                <SelectItem key={country.value} value={country.value}>
                  {country.label}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </Field>
        <Field className={styles.field()} name="street">
          <FieldLabel>Street address</FieldLabel>
          <Input autoComplete="billing address-line1" placeholder="12 Alder Lane" required type="text" />
          <FieldDescription>Use the address your bank has on file for this card.</FieldDescription>
          <FieldError match="valueMissing">Enter the street on your card statement.</FieldError>
        </Field>
        <div className={styles.row()}>
          <Field className={styles.field()} name="city">
            <FieldLabel>City</FieldLabel>
            <Input autoComplete="billing address-level2" required type="text" />
            <FieldError match="valueMissing">Enter a city.</FieldError>
          </Field>
          <Field className={styles.field()} name="postalCode">
            <FieldLabel>ZIP code</FieldLabel>
            <Input autoComplete="billing postal-code" required type="text" />
            <FieldError match="valueMissing">Enter a ZIP code.</FieldError>
          </Field>
        </div>
      </Fieldset>
      <div className={styles.footer()}>
        <Button type="submit">Save billing address</Button>
        <p className={styles.status()} role="status">
          {isSaved && "Saved. Your next invoice uses this address."}
        </p>
      </div>
    </Form>
  );
}
