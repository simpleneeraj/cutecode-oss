"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "@cutecode/ui/components/input-group";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { useState, useTransition } from "react";

import { formStatusStyles } from "./status-form.style";

const styles = formStatusStyles();

const workspaceRules = {
  checkDelay: 900,
  takenNames: ["acme", "design", "studio"],
};

function waitForServer() {
  return new Promise<void>((resolve) => setTimeout(resolve, workspaceRules.checkDelay));
}

function checkWorkspace(name: string): Record<string, string> {
  if (!name) {
    return { workspace: "Enter a name for your workspace URL." };
  }
  const isTaken = workspaceRules.takenNames.includes(name);
  if (isTaken) {
    return { workspace: `“${name}” is taken. Try ${name}-team.` };
  }
  return {};
}

function WorkspaceStatus({ claimedName }: { claimedName: string }) {
  if (!claimedName) {
    return <p className={styles.status()} role="status" />;
  }
  return (
    <p className={styles.status()} role="status">
      <CheckCircleIcon aria-hidden="true" className={styles.icon()} />
      Your workspace is live at northwind.studio/{claimedName}.
    </p>
  );
}

export function FormWorkspaceUrl() {
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [claimedName, setClaimedName] = useState("");
  const [isChecking, startChecking] = useTransition();

  function claimWorkspace(values: Record<string, unknown>) {
    const name = String(values.workspace ?? "").trim().toLowerCase();
    setClaimedName("");
    startChecking(async () => {
      await waitForServer();
      const errors = checkWorkspace(name);
      setServerErrors(errors);
      const isClaimed = Object.keys(errors).length === 0;
      if (isClaimed) {
        setClaimedName(name);
      }
    });
  }

  return (
    <Form className={styles.form()} errors={serverErrors} onFormSubmit={claimWorkspace}>
      <Field className={styles.field()} name="workspace">
        <FieldLabel>Workspace URL</FieldLabel>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>northwind.studio/</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput autoComplete="off" defaultValue="acme" type="text" />
        </InputGroup>
        <FieldDescription>Teammates use this link to join.</FieldDescription>
        <FieldError />
      </Field>
      <Button loading={isChecking} type="submit">
        Claim URL
      </Button>
      <WorkspaceStatus claimedName={claimedName} />
    </Form>
  );
}
