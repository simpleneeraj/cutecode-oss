import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldLetters() {
  return (
    <OTPField aria-label="Invite code" length={4} validationType="alphanumeric">
      <OTPFieldInput aria-label="Character 1" />
      <OTPFieldInput aria-label="Character 2" />
      <OTPFieldInput aria-label="Character 3" />
      <OTPFieldInput aria-label="Character 4" />
    </OTPField>
  );
}
