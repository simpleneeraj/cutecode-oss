"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";

function requireLongName(value: unknown) {
  if (typeof value === "string" && value.length < 3) {
    return "Use at least 3 characters.";
  }
  return null;
}

export function FieldValidate() {
  return (
    <Field name="username" validate={requireLongName} validationMode="onChange">
      <FieldLabel>Username</FieldLabel>
      <Input />
      <FieldDescription>Type fewer than 3 characters to see the error.</FieldDescription>
      <FieldError />
    </Field>
  );
}
