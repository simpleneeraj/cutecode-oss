"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { useState } from "react";

import { fieldSignUpStyles } from "./sign-up.style";

const signUpRules = {
  passwordLength: 8,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  emailDebounce: 400,
};

const styles = fieldSignUpStyles();

function validateName(value: unknown) {
  const isFilled = typeof value === "string" && value.trim().length > 0;
  if (isFilled) {
    return null;
  }
  return "Enter your name.";
}

function validateEmail(value: unknown) {
  const isEmail = typeof value === "string" && signUpRules.emailPattern.test(value);
  if (isEmail) {
    return null;
  }
  return "Enter an email like ada@example.com.";
}

function validatePassword(value: unknown) {
  const isLongEnough = typeof value === "string" && value.length >= signUpRules.passwordLength;
  if (isLongEnough) {
    return null;
  }
  return `Use at least ${signUpRules.passwordLength} characters.`;
}

function SignUpStatus({ email }: { email: string }) {
  if (!email) {
    return <p className={styles.status()} role="status" />;
  }
  return (
    <p className={styles.status()} role="status">
      <CheckCircleIcon aria-hidden="true" className={styles.icon()} />
      Account created. Check {email} for the link to confirm it.
    </p>
  );
}

export function FieldSignUp() {
  const [createdEmail, setCreatedEmail] = useState("");

  function handleSubmit(values: Record<string, unknown>) {
    const email = values.email;
    if (typeof email === "string") {
      setCreatedEmail(email);
    }
  }

  return (
    <Form className={styles.form()} onFormSubmit={handleSubmit}>
      <Field className={styles.field()} name="name" validate={validateName} validationMode="onChange">
        <FieldLabel>Name</FieldLabel>
        <Input autoComplete="name" placeholder="Ada Lovelace" type="text" />
        <FieldError />
      </Field>
      <Field
        className={styles.field()}
        name="email"
        validate={validateEmail}
        validationDebounceTime={signUpRules.emailDebounce}
        validationMode="onChange"
      >
        <FieldLabel>Email</FieldLabel>
        <Input autoComplete="email" placeholder="ada@example.com" type="email" />
        <FieldError />
      </Field>
      <Field className={styles.field()} name="password" validate={validatePassword} validationMode="onChange">
        <FieldLabel>Password</FieldLabel>
        <Input autoComplete="new-password" type="password" />
        <FieldDescription>Use {signUpRules.passwordLength} or more characters.</FieldDescription>
        <FieldError />
      </Field>
      <Button type="submit">Create account</Button>
      <SignUpStatus email={createdEmail} />
    </Form>
  );
}
