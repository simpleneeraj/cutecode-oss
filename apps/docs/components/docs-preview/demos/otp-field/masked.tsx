import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldMasked() {
  return (
    <Field>
      <FieldLabel>PIN</FieldLabel>
      <OTPField length={4} mask>
        <OTPFieldInput />
        <OTPFieldInput aria-label="PIN digit 2" />
        <OTPFieldInput aria-label="PIN digit 3" />
        <OTPFieldInput aria-label="PIN digit 4" />
      </OTPField>
    </Field>
  );
}
