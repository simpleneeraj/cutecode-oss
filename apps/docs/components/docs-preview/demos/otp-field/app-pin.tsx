"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";
import { useState } from "react";

import { otpFieldAppPinStyles } from "./app-pin.style";

const pinLength = 4;

const styles = otpFieldAppPinStyles();

type PinBoxesProps = {
  value: string;
  onValueChange: (value: string) => void;
};

function PinBoxes({ value, onValueChange }: PinBoxesProps) {
  return (
    <OTPField length={pinLength} mask onValueChange={onValueChange} value={value}>
      <OTPFieldInput />
      <OTPFieldInput aria-label="Digit 2" />
      <OTPFieldInput aria-label="Digit 3" />
      <OTPFieldInput aria-label="Digit 4" />
    </OTPField>
  );
}

export function OTPFieldAppPin() {
  const [pin, setPin] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [hasSaved, setHasSaved] = useState(false);
  const isMismatch = confirmation.length === pinLength && confirmation !== pin;
  const canSave = pin.length === pinLength && confirmation === pin;

  function changePin(value: string) {
    setPin(value);
    setHasSaved(false);
  }

  function changeConfirmation(value: string) {
    setConfirmation(value);
    setHasSaved(false);
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Set an app PIN</CardTitle>
        <CardDescription>You’ll enter it each time the app opens.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.fields()}>
        <Field className={styles.field()}>
          <FieldLabel>New PIN</FieldLabel>
          <PinBoxes onValueChange={changePin} value={pin} />
        </Field>
        <Field className={styles.field()} invalid={isMismatch}>
          <FieldLabel>Confirm PIN</FieldLabel>
          <PinBoxes onValueChange={changeConfirmation} value={confirmation} />
          <FieldError match={isMismatch}>The PINs don’t match. Enter it again.</FieldError>
        </Field>
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <Button disabled={!canSave} onClick={() => setHasSaved(true)}>
          Save PIN
        </Button>
        <p aria-live="polite" className={styles.status()}>
          {hasSaved ? "PIN saved. You’ll need it next time." : ""}
        </p>
      </CardFooter>
    </Card>
  );
}
