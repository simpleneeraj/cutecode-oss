import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@cutecode/ui/components/otp-field";

export function OTPFieldPreview() {
  return (
    <Field>
      <FieldLabel>Verification code</FieldLabel>
      <OTPField length={6}>
        <OTPFieldInput />
        <OTPFieldInput aria-label="Digit 2" />
        <OTPFieldInput aria-label="Digit 3" />
        <OTPFieldSeparator />
        <OTPFieldInput aria-label="Digit 4" />
        <OTPFieldInput aria-label="Digit 5" />
        <OTPFieldInput aria-label="Digit 6" />
      </OTPField>
    </Field>
  );
}
