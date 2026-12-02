"use client";

import { Field, FieldControl, FieldLabel, FieldValidity } from "@cutecode/ui/components/field";

export function FieldValidityExample() {
  return (
    <Field>
      <FieldLabel>Code</FieldLabel>
      <FieldControl placeholder="cute" required minLength={4} />
      <FieldValidity>
        {(state) => <span>{state.validity.valid ? "Looks good" : "Not valid yet"}</span>}
      </FieldValidity>
    </Field>
  );
}
