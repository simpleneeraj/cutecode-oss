"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";
import { useRef, useState } from "react";

import { otpFieldInviteCodeStyles } from "./invite-code.style";

const inviteCodeLength = 6;

const styles = otpFieldInviteCodeStyles();

function toUpperCase(value: string) {
  return value.toUpperCase();
}

export function OTPFieldInviteCode() {
  const [code, setCode] = useState("");
  const [hasRejected, setHasRejected] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);
  const rejectedEvent = useRef<Event | null>(null);

  function rejectCharacters(event: Event) {
    rejectedEvent.current = event;
    setHasRejected(true);
  }

  function changeCode(value: string, event: Event) {
    const isSameAsRejected = event === rejectedEvent.current;
    setCode(value);
    setHasRejected(isSameAsRejected);
    setHasJoined(false);
  }

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Join Northwind Studio</CardTitle>
        <CardDescription>Ask a workspace admin for your invite code.</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field className={styles.field()} invalid={hasRejected}>
          <FieldLabel>Invite code</FieldLabel>
          <OTPField
            length={inviteCodeLength}
            normalizeValue={toUpperCase}
            onValueChange={(value, details) => changeCode(value, details.event)}
            onValueInvalid={(_value, details) => rejectCharacters(details.event)}
            validationType="alphanumeric"
            value={code}
          >
            <OTPFieldInput />
            <OTPFieldInput aria-label="Character 2" />
            <OTPFieldInput aria-label="Character 3" />
            <OTPFieldInput aria-label="Character 4" />
            <OTPFieldInput aria-label="Character 5" />
            <OTPFieldInput aria-label="Character 6" />
          </OTPField>
          <FieldError match={hasRejected}>Invite codes use letters and numbers only.</FieldError>
          <FieldDescription aria-live="polite">
            {hasJoined ? "You’re in. Your team can see you now." : "Letters turn uppercase as you type."}
          </FieldDescription>
        </Field>
      </CardPanel>
      <CardFooter>
        <Button
          className={styles.join()}
          disabled={code.length < inviteCodeLength}
          onClick={() => setHasJoined(true)}
        >
          Join workspace
        </Button>
      </CardFooter>
    </Card>
  );
}
