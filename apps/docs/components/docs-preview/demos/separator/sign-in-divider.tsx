"use client";

import { Brand, BrandIcon } from "@cutecode/ui/components/brand-icon";
import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { Separator } from "@cutecode/ui/components/separator";
import { type FormEvent, useState, useTransition } from "react";
import { separatorSignInDividerStyles } from "./sign-in-divider.style";

const sendDelay = 1200;

const styles = separatorSignInDividerStyles();

function sendLink() {
  return new Promise<void>((resolve) => setTimeout(resolve, sendDelay));
}

export function SeparatorSignInDivider() {
  const [isSending, startSending] = useTransition();
  const [isSent, setIsSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSent(false);
    startSending(async () => {
      await sendLink();
      startSending(() => setIsSent(true));
    });
  }

  return (
    <Card className={styles.card()} render={<form onSubmit={handleSubmit} />}>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>Pick the account you use for work.</CardDescription>
      </CardHeader>
      <CardPanel className={styles.panel()}>
        <Button className={styles.wide()} variant="outline">
          <BrandIcon brand={Brand.LinkedIn} />
          Sign in with LinkedIn
        </Button>
        <div className={styles.divider()}>
          <Separator className={styles.line()} />
          <span className={styles.dividerLabel()}>or</span>
          <Separator className={styles.line()} />
        </div>
        <Field className={styles.wide()} name="email">
          <FieldLabel>Email</FieldLabel>
          <Input autoComplete="email" placeholder="maya@studio.dev" required type="email" />
        </Field>
        <Button className={styles.wide()} loading={isSending} type="submit">
          Email me a link
        </Button>
        <p aria-live="polite" className={styles.status()}>
          {isSent ? "Check your email for a sign-in link." : ""}
        </p>
      </CardPanel>
    </Card>
  );
}
