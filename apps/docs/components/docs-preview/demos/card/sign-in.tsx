"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { type FormEvent, useTransition } from "react";
import { cardSignInStyles } from "./sign-in.style";

const signInDelay = 1500;

const styles = cardSignInStyles();

function signIn() {
  return new Promise<void>((resolve) => setTimeout(resolve, signInDelay));
}

export function CardSignIn() {
  const [isSigningIn, startSigningIn] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startSigningIn(signIn);
  }

  return (
    <Card className={styles.card()} render={<form onSubmit={handleSubmit} />}>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Use the email you signed up with.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.fields()}>
        <Field className={styles.field()} name="email">
          <FieldLabel>Email</FieldLabel>
          <Input autoComplete="email" placeholder="maya@studio.dev" required type="email" />
        </Field>
        <Field className={styles.field()} name="password">
          <FieldLabel>Password</FieldLabel>
          <Input autoComplete="current-password" required type="password" />
        </Field>
      </CardPanel>
      <CardFooter>
        <Button className={styles.submit()} loading={isSigningIn} type="submit">
          Sign in
        </Button>
      </CardFooter>
    </Card>
  );
}
