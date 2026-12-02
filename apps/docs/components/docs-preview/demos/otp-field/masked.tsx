import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";

export function OTPFieldMasked() {
  return (
    <OTPField aria-label="PIN" length={4} mask>
      <OTPFieldInput aria-label="PIN digit 1" />
      <OTPFieldInput aria-label="PIN digit 2" />
      <OTPFieldInput aria-label="PIN digit 3" />
      <OTPFieldInput aria-label="PIN digit 4" />
    </OTPField>
  );
}
