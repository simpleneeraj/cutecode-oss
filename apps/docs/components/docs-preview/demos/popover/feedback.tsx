"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@cutecode/ui/components/popover";
import { Textarea } from "@cutecode/ui/components/textarea";
import { ChatRoundDotsIcon } from "@solar-icons/react/linear/chat-round-dots";
import { type FormEvent, useState } from "react";

import { popoverFeedbackStyles } from "./feedback.style";

const styles = popoverFeedbackStyles();

function FeedbackSent() {
  return (
    <div className={styles.panel()}>
      <div className={styles.header()} role="status">
        <PopoverTitle>Thanks for the note</PopoverTitle>
        <PopoverDescription>The team reads every message.</PopoverDescription>
      </div>
      <div className={styles.footer()}>
        <PopoverClose render={<Button ref={(node) => node?.focus()} size="sm" variant="gray" />}>Close</PopoverClose>
      </div>
    </div>
  );
}

export function PopoverFeedback() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const isEmpty = message.trim().length === 0;

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  function resetAfterClose(open: boolean) {
    if (open) {
      return;
    }
    setMessage("");
    setSent(false);
  }

  return (
    <Popover onOpenChangeComplete={resetAfterClose}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <ChatRoundDotsIcon aria-hidden="true" />
        Feedback
      </PopoverTrigger>
      <PopoverPopup>
        {sent ? (
          <FeedbackSent />
        ) : (
          <Form className={styles.panel()} onSubmit={send}>
            <div className={styles.header()}>
              <PopoverTitle>Send feedback</PopoverTitle>
              <PopoverDescription>Tell the team what works and what gets in your way.</PopoverDescription>
            </div>
            <Field name="feedback">
              <FieldLabel>Your feedback</FieldLabel>
              <Textarea
                onChange={(event) => setMessage(event.target.value)}
                placeholder="The export button is hard to find on small screens…"
                value={message}
              />
            </Field>
            <div className={styles.footer()}>
              <PopoverClose render={<Button size="sm" variant="ghost" />}>Cancel</PopoverClose>
              <Button disabled={isEmpty} size="sm" type="submit">
                Send feedback
              </Button>
            </div>
          </Form>
        )}
      </PopoverPopup>
    </Popover>
  );
}
