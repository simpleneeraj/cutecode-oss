import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldError() {
  return (
    <OTPField aria-label="Verification code" defaultValue="1234" length={4}>
      <OTPFieldInput aria-invalid="true" aria-label="Digit 1" />
      <OTPFieldInput aria-invalid="true" aria-label="Digit 2" />
      <OTPFieldInput aria-invalid="true" aria-label="Digit 3" />
      <OTPFieldInput aria-invalid="true" aria-label="Digit 4" />
    </OTPField>
  );
}
