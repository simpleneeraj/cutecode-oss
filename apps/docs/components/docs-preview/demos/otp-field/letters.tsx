import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldLetters() {
  return (
    <Field>
      <FieldLabel>Invite code</FieldLabel>
      <OTPField length={4} validationType="alphanumeric">
        <OTPFieldInput />
        <OTPFieldInput aria-label="Character 2" />
        <OTPFieldInput aria-label="Character 3" />
        <OTPFieldInput aria-label="Character 4" />
      </OTPField>
    </Field>
  );
}
