"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { Window } from "@cutecode/ui/tactile/window";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { useState, useTransition } from "react";

import { windowSignInStyles } from "./sign-in.style";

const signInRules = {
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  sendDelay: 1200,
};

const styles = windowSignInStyles();

function validateEmail(value: unknown) {
  const isEmail = typeof value === "string" && signInRules.emailPattern.test(value);
  if (isEmail) {
    return null;
  }
  return "Enter an email like ada@example.com.";
}

function sendSignInLink() {
  return new Promise<void>((resolve) => setTimeout(resolve, signInRules.sendDelay));
}

function SignInStatus({ email }: { email: string }) {
  if (!email) {
    return <p className={styles.status()} role="status" />;
  }
  return (
    <p className={styles.status()} role="status">
      <CheckCircleIcon aria-hidden="true" className={styles.icon()} />
      Check {email} for your sign-in link.
    </p>
  );
}

export function WindowSignIn() {
  const [sentEmail, setSentEmail] = useState("");
  const [isSending, startSending] = useTransition();

  function handleSubmit(values: Record<string, unknown>) {
    const email = values.email;
    if (typeof email !== "string") {
      return;
    }
    startSending(async () => {
      await sendSignInLink();
      startSending(() => setSentEmail(email));
    });
  }

  return (
    <div className={styles.frame()}>
      <Window title="Acme">
        <Form className={styles.form()} onFormSubmit={handleSubmit}>
          <div className={styles.heading()}>
            <h3 className={styles.title()}>Sign in to Acme</h3>
            <p className={styles.subtitle()}>Enter your email and get a sign-in link.</p>
          </div>
          <Field className={styles.field()} name="email" validate={validateEmail}>
            <FieldLabel>Email</FieldLabel>
            <Input autoComplete="email" placeholder="ada@example.com" type="email" />
            <FieldError />
          </Field>
          <Button loading={isSending} type="submit">
            Send link
          </Button>
          <SignInStatus email={sentEmail} />
        </Form>
      </Window>
    </div>
  );
}
