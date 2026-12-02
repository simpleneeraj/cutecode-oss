import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldDisabled() {
  return (
    <OTPField aria-label="Verification code" disabled length={4}>
      <OTPFieldInput aria-label="Digit 1" />
      <OTPFieldInput aria-label="Digit 2" />
      <OTPFieldInput aria-label="Digit 3" />
      <OTPFieldInput aria-label="Digit 4" />
    </OTPField>
  );
}
