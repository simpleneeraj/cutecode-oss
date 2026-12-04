import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";
import { Fragment } from "react";

export function OTPFieldSizes() {
  return (
    <Fragment>
      <Field>
        <FieldLabel>Default</FieldLabel>
        <OTPField length={4}>
          <OTPFieldInput />
          <OTPFieldInput aria-label="Digit 2" />
          <OTPFieldInput aria-label="Digit 3" />
          <OTPFieldInput aria-label="Digit 4" />
        </OTPField>
      </Field>
      <Field>
        <FieldLabel>Large</FieldLabel>
        <OTPField length={4} size="lg">
          <OTPFieldInput />
          <OTPFieldInput aria-label="Digit 2" />
          <OTPFieldInput aria-label="Digit 3" />
          <OTPFieldInput aria-label="Digit 4" />
        </OTPField>
      </Field>
    </Fragment>
  );
}
