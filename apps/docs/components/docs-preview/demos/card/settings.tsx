"use client";

import { Button } from "@cutecode/ui/components/button";
import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { type FormEvent, useState, useTransition } from "react";
import { cardSettingsStyles } from "./settings.style";

const saveDelay = 1200;
const nameLimit = 32;

const styles = cardSettingsStyles();

function wait() {
  return new Promise<void>((resolve) => setTimeout(resolve, saveDelay));
}

export function CardSettings() {
  const [name, setName] = useState("Studio");
  const [savedName, setSavedName] = useState("Studio");
  const [isSaving, startSaving] = useTransition();
  const trimmedName = name.trim();
  const canSave = trimmedName.length > 0 && trimmedName !== savedName;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startSaving(async () => {
      await wait();
      setSavedName(trimmedName);
    });
  }

  return (
    <Card className={styles.card()} render={<form onSubmit={handleSubmit} />}>
      <CardHeader>
        <CardTitle>Workspace name</CardTitle>
        <CardDescription>Your team sees this name in the sidebar and in invites.</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field className={styles.field()} name="workspace">
          <Input
            aria-label="Workspace name"
            maxLength={nameLimit}
            onValueChange={setName}
            required
            value={name}
          />
        </Field>
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <span className={styles.hint()}>Use {nameLimit} characters at most.</span>
        <Button disabled={!canSave} loading={isSaving} size="sm" type="submit">
          Save
        </Button>
      </CardFooter>
    </Card>
  );
}
