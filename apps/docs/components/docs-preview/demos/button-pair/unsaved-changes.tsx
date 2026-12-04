"use client";

import { Card, CardDescription, CardFooter, CardHeader, CardPanel, CardTitle } from "@cutecode/ui/components/card";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import { ButtonPair } from "@cutecode/ui/tactile/button-pair";
import { useState } from "react";

import { buttonPairUnsavedChangesStyles } from "./unsaved-changes.style";

const styles = buttonPairUnsavedChangesStyles();

export function ButtonPairUnsavedChanges() {
  const [savedName, setSavedName] = useState("Northwind Studio");
  const [draftName, setDraftName] = useState("Northwind Studio");
  const hasChanges = draftName !== savedName;

  return (
    <Card className={styles.card()}>
      <CardHeader>
        <CardTitle>Workspace</CardTitle>
        <CardDescription>Your team sees this name in invites and emails.</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Workspace name</FieldLabel>
          <Input onValueChange={setDraftName} type="text" value={draftName} />
        </Field>
      </CardPanel>
      <CardFooter className={styles.footer()}>
        <span aria-live="polite" className={styles.status()}>
          {hasChanges ? "You have unsaved changes." : "All changes saved."}
        </span>
        <ButtonPair
          label="Workspace changes"
          onPrimaryClick={() => setSavedName(draftName)}
          onSecondaryClick={() => setDraftName(savedName)}
          primary="Save"
          secondary="Discard"
        />
      </CardFooter>
    </Card>
  );
}
