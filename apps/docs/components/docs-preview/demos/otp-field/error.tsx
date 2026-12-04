import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldError() {
  return (
    <Field invalid>
      <FieldLabel>Verification code</FieldLabel>
      <OTPField defaultValue="1234" length={4}>
        <OTPFieldInput />
        <OTPFieldInput aria-label="Digit 2" />
        <OTPFieldInput aria-label="Digit 3" />
        <OTPFieldInput aria-label="Digit 4" />
      </OTPField>
      <FieldError match>That code didn’t work. Try again.</FieldError>
    </Field>
  );
}
