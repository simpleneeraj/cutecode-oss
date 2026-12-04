"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { OTPField, OTPFieldInput } from "@cutecode/ui/components/otp-field";
import { LetterIcon } from "@solar-icons/react/linear/letter";
import { type FormEvent, useState } from "react";

import { otpFieldEmailVerificationStyles } from "./email-verification.style";

enum EmailStatus {
  Sent = "sent",
  Resent = "resent",
  Verified = "verified",
}

const statusMessages: Record<EmailStatus, string> = {
  [EmailStatus.Sent]: "The code works for 10 minutes.",
  [EmailStatus.Resent]: "New code sent. Check your spam folder too.",
  [EmailStatus.Verified]: "Email verified. You can close this tab.",
};

const styles = otpFieldEmailVerificationStyles();

export function OTPFieldEmailVerification() {
  const [status, setStatus] = useState(EmailStatus.Sent);

  function verifyEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(EmailStatus.Verified);
  }

  return (
    <Form className={styles.form()} onSubmit={verifyEmail}>
      <span className={styles.badge()}>
        <LetterIcon aria-hidden="true" className={styles.icon()} />
      </span>
      <div className={styles.heading()}>
        <p className={styles.title()}>Check your email</p>
        <p className={styles.body()}>Enter the code sent to maya@studio.dev.</p>
      </div>
      <Field className={styles.field()} name="code">
        <FieldLabel>Verification code</FieldLabel>
        <OTPField autoSubmit length={6} required>
          <OTPFieldInput />
          <OTPFieldInput aria-label="Digit 2" />
          <OTPFieldInput aria-label="Digit 3" />
          <OTPFieldInput aria-label="Digit 4" />
          <OTPFieldInput aria-label="Digit 5" />
          <OTPFieldInput aria-label="Digit 6" />
        </OTPField>
        <FieldError match="valueMissing">Enter the 6 digit code.</FieldError>
        <FieldError match="patternMismatch">Enter all 6 digits.</FieldError>
        <FieldDescription aria-live="polite">{statusMessages[status]}</FieldDescription>
      </Field>
      <div className={styles.actions()}>
        <Button className={styles.submit()} type="submit">
          Verify email
        </Button>
        <Button onClick={() => setStatus(EmailStatus.Resent)} variant="ghost">
          Resend code
        </Button>
      </div>
    </Form>
  );
}
