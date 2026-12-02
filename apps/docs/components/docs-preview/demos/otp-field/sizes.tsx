import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";
import { Fragment } from "react";

export function OTPFieldSizes() {
  return (
    <Fragment>
      <OTPField aria-label="Default code" length={4}>
        <OTPFieldInput aria-label="Digit 1" />
        <OTPFieldInput aria-label="Digit 2" />
        <OTPFieldInput aria-label="Digit 3" />
        <OTPFieldInput aria-label="Digit 4" />
      </OTPField>
      <OTPField aria-label="Large code" length={4} size="lg">
        <OTPFieldInput aria-label="Digit 1" />
        <OTPFieldInput aria-label="Digit 2" />
        <OTPFieldInput aria-label="Digit 3" />
        <OTPFieldInput aria-label="Digit 4" />
      </OTPField>
    </Fragment>
  );
}
