import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldDisabled() {
  return (
    <Field>
      <FieldLabel>Verification code</FieldLabel>
      <OTPField disabled length={4}>
        <OTPFieldInput />
        <OTPFieldInput aria-label="Digit 2" />
        <OTPFieldInput aria-label="Digit 3" />
        <OTPFieldInput aria-label="Digit 4" />
      </OTPField>
    </Field>
  );
}
