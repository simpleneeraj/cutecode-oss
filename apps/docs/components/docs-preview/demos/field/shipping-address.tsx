"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { useState } from "react";

import { fieldShippingAddressStyles } from "./shipping-address.style";

const styles = fieldShippingAddressStyles();

export function FieldShippingAddress() {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <Form className={styles.form()} onFormSubmit={() => setIsSaved(true)}>
      <Fieldset className={styles.fieldset()}>
        <FieldsetLegend>Shipping address</FieldsetLegend>
        <Field className={styles.field()} name="fullName">
          <FieldLabel>Full name</FieldLabel>
          <Input autoComplete="shipping name" required type="text" />
          <FieldError match="valueMissing">Enter the name for the delivery.</FieldError>
        </Field>
        <Field className={styles.field()} name="street">
          <FieldLabel>Street address</FieldLabel>
          <Input autoComplete="shipping address-line1" placeholder="221 Baker Street" required type="text" />
          <FieldError match="valueMissing">Enter a street address.</FieldError>
        </Field>
        <Field className={styles.field()} name="unit">
          <FieldLabel>Apartment or suite</FieldLabel>
          <Input autoComplete="shipping address-line2" placeholder="Flat 2B" type="text" />
          <FieldDescription>Optional. Helps the courier find your door.</FieldDescription>
        </Field>
        <div className={styles.row()}>
          <Field className={styles.field()} name="city">
            <FieldLabel>City</FieldLabel>
            <Input autoComplete="shipping address-level2" required type="text" />
            <FieldError match="valueMissing">Enter a city.</FieldError>
          </Field>
          <Field className={styles.field()} name="postalCode">
            <FieldLabel>Postal code</FieldLabel>
            <Input autoComplete="shipping postal-code" required type="text" />
            <FieldError match="valueMissing">Enter a postal code.</FieldError>
          </Field>
        </div>
      </Fieldset>
      <div className={styles.footer()}>
        <Button type="submit">Save address</Button>
        <p className={styles.status()} role="status">
          {isSaved && "Saved. Your next order ships here."}
        </p>
      </div>
    </Form>
  );
}
