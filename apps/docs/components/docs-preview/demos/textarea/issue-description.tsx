"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Textarea } from "@cutecode/ui/components/textarea";
import { type FormEvent, useState } from "react";

import { textareaIssueDescriptionStyles } from "./issue-description.style";

const firstDescription = [
  "Export stops at 90% when a project has more than 200 frames.",
  "",
  "Steps: open a large project, choose Export, pick PNG.",
  "Seen on Safari 18 and Chrome 131.",
].join("\n");

const styles = textareaIssueDescriptionStyles();

export function TextareaIssueDescription() {
  const [saved, setSaved] = useState(firstDescription);
  const [draft, setDraft] = useState(firstDescription);
  const isEdited = draft !== saved;

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(draft);
  }

  return (
    <Form className={styles.form()} onSubmit={save}>
      <Field className={styles.field()} name="description">
        <FieldLabel>Description</FieldLabel>
        <Textarea onChange={(event) => setDraft(event.target.value)} value={draft} />
        <FieldDescription>Add steps so the team can see it too. The field grows as you type.</FieldDescription>
      </Field>
      <div className={styles.footer()}>
        <p className={styles.status()} role="status">
          {isEdited ? "Unsaved changes" : "All changes saved"}
        </p>
        <Button disabled={!isEdited} onClick={() => setDraft(saved)} size="sm" variant="ghost">
          Discard
        </Button>
        <Button disabled={!isEdited} size="sm" type="submit">
          Save
        </Button>
      </div>
    </Form>
  );
}
