"use client";

import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@cutecode/ui/components/number-field";

const teamMembers = 12;

function requireSeatPerMember(value: unknown) {
  const hasTooFewSeats = typeof value === "number" && value < teamMembers;
  if (hasTooFewSeats) {
    return `Add at least ${teamMembers} seats, one for each member.`;
  }
  return null;
}

export function NumberFieldSeats() {
  return (
    <Field name="seats" validate={requireSeatPerMember} validationMode="onChange">
      <FieldLabel>Seats</FieldLabel>
      <NumberField defaultValue={teamMembers} max={100} min={1}>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription>Your team has {teamMembers} members.</FieldDescription>
      <FieldError />
    </Field>
  );
}
