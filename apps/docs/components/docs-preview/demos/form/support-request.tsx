"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Input } from "@cutecode/ui/components/input";
import { Textarea } from "@cutecode/ui/components/textarea";
import { CheckCircleIcon } from "@solar-icons/react/linear/check-circle";
import { useState } from "react";

import { formStatusStyles } from "./status-form.style";

const styles = formStatusStyles();

const requestRules = {
  messageLength: 20,
  firstTicket: 4821,
};

type SentRequest = { ticket: number; subject: string };

function validateSubject(value: unknown) {
  const isFilled = typeof value === "string" && value.trim().length > 0;
  if (isFilled) {
    return null;
  }
  return "Add a short subject.";
}

function validateMessage(value: unknown) {
  const isLongEnough = typeof value === "string" && value.trim().length >= requestRules.messageLength;
  if (isLongEnough) {
    return null;
  }
  return `Add a bit more detail, at least ${requestRules.messageLength} characters.`;
}

function RequestStatus({ request }: { request: SentRequest | null }) {
  if (!request) {
    return <p className={styles.status()} role="status" />;
  }
  return (
    <p className={styles.status()} role="status">
      <CheckCircleIcon aria-hidden="true" className={styles.icon()} />
      Request #{request.ticket} sent: “{request.subject}”. Replies come to your inbox.
    </p>
  );
}

export function FormSupportRequest() {
  const [sentRequest, setSentRequest] = useState<SentRequest | null>(null);

  function sendRequest(values: Record<string, unknown>) {
    const ticket = sentRequest ? sentRequest.ticket + 1 : requestRules.firstTicket;
    setSentRequest({ ticket, subject: String(values.subject ?? "").trim() });
  }

  return (
    <Form className={styles.form()} onFormSubmit={sendRequest}>
      <Field className={styles.field()} name="subject" validate={validateSubject}>
        <FieldLabel>Subject</FieldLabel>
        <Input placeholder="Export stops at 90%" type="text" />
        <FieldError />
      </Field>
      <Field className={styles.field()} name="message" validate={validateMessage}>
        <FieldLabel>What happened?</FieldLabel>
        <Textarea placeholder="Steps you took, what you expected and what you saw." rows={4} />
        <FieldDescription>Add the browser you use if the problem is on the web.</FieldDescription>
        <FieldError />
      </Field>
      <Button type="submit">Send request</Button>
      <RequestStatus request={sentRequest} />
    </Form>
  );
}
