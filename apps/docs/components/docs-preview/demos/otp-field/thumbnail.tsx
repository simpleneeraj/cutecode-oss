import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldThumbnail() {
  return (
    <OTPField aria-label="Verification code" defaultValue="4821" length={4}>
      <OTPFieldInput aria-label="Digit 1" />
      <OTPFieldInput aria-label="Digit 2" />
      <OTPFieldInput aria-label="Digit 3" />
      <OTPFieldInput aria-label="Digit 4" />
    </OTPField>
  );
}
