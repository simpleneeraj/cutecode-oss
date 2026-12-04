"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Switch } from "@cutecode/ui/components/switch";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { useState } from "react";

import { switchShareFormStyles } from "./share-form.style";

enum ShareStatus {
  Unsaved = "unsaved",
  Public = "public",
  Private = "private",
}

const statusMessages: Record<Exclude<ShareStatus, ShareStatus.Unsaved>, string> = {
  [ShareStatus.Public]: "Saved. Anyone with the link can view this snippet.",
  [ShareStatus.Private]: "Saved. Only your team can view this snippet.",
};

const styles = switchShareFormStyles();

function ShareStatusMessage({ status }: { status: ShareStatus }) {
  if (status === ShareStatus.Unsaved) {
    return <p className={styles.status()} role="status" />;
  }
  return (
    <p className={styles.status()} role="status">
      <CheckCircleIcon aria-hidden="true" className={styles.icon()} />
      {statusMessages[status]}
    </p>
  );
}

export function SwitchShareForm() {
  const [status, setStatus] = useState(ShareStatus.Unsaved);

  function resetStatus() {
    setStatus(ShareStatus.Unsaved);
  }

  function saveSharing(values: Record<string, unknown>) {
    const isPublic = values.publicLink === true;
    setStatus(isPublic ? ShareStatus.Public : ShareStatus.Private);
  }

  return (
    <Form className={styles.form()} onFormSubmit={saveSharing}>
      <Field className={styles.field()} name="publicLink">
        <FieldLabel className={styles.label()}>
          <span className={styles.title()}>Public link</span>
          <Switch onCheckedChange={resetStatus} />
        </FieldLabel>
        <FieldDescription>Anyone with the link can view, but not edit.</FieldDescription>
      </Field>
      <Field className={styles.field()} name="allowComments">
        <FieldLabel className={styles.label()}>
          <span className={styles.title()}>Allow comments</span>
          <Switch defaultChecked onCheckedChange={resetStatus} />
        </FieldLabel>
        <FieldDescription>Viewers can leave notes on any line.</FieldDescription>
      </Field>
      <div className={styles.footer()}>
        <Button type="submit">Save sharing</Button>
        <ShareStatusMessage status={status} />
      </div>
    </Form>
  );
}
