"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput, OTPFieldSeparator } from "@cutecode/ui/components/otp-field";
import { useState, useTransition } from "react";

import { otpFieldTwoFactorStyles } from "./two-factor.style";

enum CodeStatus {
  Waiting = "waiting",
  Wrong = "wrong",
  Accepted = "accepted",
}

const twoFactor = {
  codeLength: 6,
  demoCode: "246810",
  checkDelay: 1200,
};

const hints: Record<CodeStatus, string> = {
  [CodeStatus.Waiting]: "In this demo, the code is 246810.",
  [CodeStatus.Wrong]: "Codes change every 30s, so use the newest one.",
  [CodeStatus.Accepted]: "Code accepted. You’re signed in.",
};

const styles = otpFieldTwoFactorStyles();

function waitForCheck() {
  return new Promise<void>((resolve) => setTimeout(resolve, twoFactor.checkDelay));
}

export function OTPFieldTwoFactor() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState(CodeStatus.Waiting);
  const [isChecking, startChecking] = useTransition();
  const isComplete = code.length === twoFactor.codeLength;

  function changeCode(value: string) {
    setCode(value);
    setStatus(CodeStatus.Waiting);
  }

  function checkCode(value: string) {
    startChecking(async () => {
      await waitForCheck();
      const nextStatus = value === twoFactor.demoCode ? CodeStatus.Accepted : CodeStatus.Wrong;
      startChecking(() => setStatus(nextStatus));
    });
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Confirm it’s you</CardTitle>
        <CardDescription>Enter the 6 digit code from your authenticator app.</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field className={styles.field()} invalid={status === CodeStatus.Wrong}>
          <FieldLabel>Authentication code</FieldLabel>
          <OTPField
            length={twoFactor.codeLength}
            onValueChange={changeCode}
            onValueComplete={checkCode}
            readOnly={isChecking}
            value={code}
          >
            <OTPFieldInput />
            <OTPFieldInput aria-label="Digit 2" />
            <OTPFieldInput aria-label="Digit 3" />
            <OTPFieldSeparator />
            <OTPFieldInput aria-label="Digit 4" />
            <OTPFieldInput aria-label="Digit 5" />
            <OTPFieldInput aria-label="Digit 6" />
          </OTPField>
          <FieldError match={status === CodeStatus.Wrong}>That code didn’t work. Try again.</FieldError>
          <FieldDescription>{hints[status]}</FieldDescription>
        </Field>
      </CardPanel>
      <CardFooter>
        <Button className={styles.verify()} disabled={!isComplete} loading={isChecking} onClick={() => checkCode(code)}>
          Verify
        </Button>
      </CardFooter>
    </Card>
  );
}
