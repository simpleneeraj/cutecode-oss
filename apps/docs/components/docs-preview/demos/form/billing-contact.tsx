"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { useState } from "react";

import { formStatusStyles } from "./status-form.style";

const styles = formStatusStyles();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCompany(value: unknown) {
  const isFilled = typeof value === "string" && value.trim().length > 0;
  if (isFilled) {
    return null;
  }
  return "Enter the company name for your invoices.";
}

function validateEmail(value: unknown) {
  const isEmail = typeof value === "string" && emailPattern.test(value);
  if (isEmail) {
    return null;
  }
  return "Enter an email like billing@example.com.";
}

function BillingStatus({ email }: { email: string }) {
  if (!email) {
    return <p className={styles.status()} role="status" />;
  }
  return (
    <p className={styles.status()} role="status">
      <LetterIcon aria-hidden="true" className={styles.icon()} />
      Saved. The next invoice goes to {email}.
    </p>
  );
}

export function FormBillingContact() {
  const [savedEmail, setSavedEmail] = useState("");

  function saveContact(values: Record<string, unknown>) {
    setSavedEmail(String(values.email ?? ""));
  }

  return (
    <Form className={styles.form()} onFormSubmit={saveContact} validationMode="onBlur">
      <Field className={styles.field()} name="company" validate={validateCompany}>
        <FieldLabel>Company name</FieldLabel>
        <Input autoComplete="organization" placeholder="Northwind Studio" type="text" />
        <FieldError />
      </Field>
      <Field className={styles.field()} name="email" validate={validateEmail}>
        <FieldLabel>Billing email</FieldLabel>
        <Input autoComplete="email" placeholder="billing@example.com" type="email" />
        <FieldDescription>Receipts and invoices go here.</FieldDescription>
        <FieldError />
      </Field>
      <Button type="submit">Save billing contact</Button>
      <BillingStatus email={savedEmail} />
    </Form>
  );
}
