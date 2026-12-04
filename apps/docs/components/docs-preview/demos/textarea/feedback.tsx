"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldLabel } from "@cutecode/ui/components/field";
import { Form } from "@cutecode/ui/components/form";
import { Textarea } from "@cutecode/ui/components/textarea";
import { ToggleGroup, ToggleGroupItem, ToggleGroupVariant } from "@cutecode/ui/components/toggle-group";
import { DislikeIcon } from "@solar-icons/react/linear/dislike";
import { LikeIcon } from "@solar-icons/react/linear/like";
import { type FormEvent, useId, useState } from "react";

import { textareaFeedbackStyles } from "./feedback.style";

enum PageAnswer {
  Yes = "yes",
  No = "no",
}

const followUpLabels = {
  [PageAnswer.Yes]: "What helped most?",
  [PageAnswer.No]: "What was missing?",
};

const styles = textareaFeedbackStyles();

function findAnswer(pressed: string[]) {
  return Object.values(PageAnswer).find((answer) => pressed.includes(answer));
}

export function TextareaFeedback() {
  const [pressed, setPressed] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [isSent, setIsSent] = useState(false);
  const questionId = useId();
  const answer = findAnswer(pressed);
  const label = answer ? followUpLabels[answer] : "Tell the docs team more";

  function choose(value: string[]) {
    setPressed(value);
    setIsSent(false);
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPressed([]);
    setNote("");
    setIsSent(true);
  }

  return (
    <Form className={styles.form()} onSubmit={send}>
      <div className={styles.question()}>
        <span className={styles.title()} id={questionId}>
          Was this page helpful?
        </span>
        <ToggleGroup
          aria-labelledby={questionId}
          onValueChange={choose}
          size="sm"
          value={pressed}
          variant={ToggleGroupVariant.Outline}
        >
          <ToggleGroupItem value={PageAnswer.Yes}>
            <LikeIcon aria-hidden="true" />
            Yes
          </ToggleGroupItem>
          <ToggleGroupItem value={PageAnswer.No}>
            <DislikeIcon aria-hidden="true" />
            No
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <Field className={styles.field()} name="note">
        <FieldLabel>{label}</FieldLabel>
        <Textarea
          onChange={(event) => setNote(event.target.value)}
          placeholder="The install steps skip the CSS import."
          value={note}
        />
      </Field>
      <div className={styles.footer()}>
        <p className={styles.status()} role="status">
          {isSent ? "Thanks. The docs team reads every note." : ""}
        </p>
        <Button disabled={!answer} size="sm" type="submit">
          Send feedback
        </Button>
      </div>
    </Form>
  );
}
