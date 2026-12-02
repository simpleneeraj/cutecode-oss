import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@cutecode/ui/components/otp-field";

export function OTPFieldPreview() {
  return (
    <OTPField aria-label="Verification code" length={6}>
      <OTPFieldInput aria-label="Digit 1" />
      <OTPFieldInput aria-label="Digit 2" />
      <OTPFieldInput aria-label="Digit 3" />
      <OTPFieldSeparator />
      <OTPFieldInput aria-label="Digit 4" />
      <OTPFieldInput aria-label="Digit 5" />
      <OTPFieldInput aria-label="Digit 6" />
    </OTPField>
  );
}
