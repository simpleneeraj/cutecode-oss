"use client";

import { Button } from "@cutecode/ui/components/button";
import { Field, FieldError } from "@cutecode/ui/components/field";
import { Fieldset, FieldsetLegend } from "@cutecode/ui/components/fieldset";
import { Form } from "@cutecode/ui/components/form";
import { Label } from "@cutecode/ui/components/label";
import { Radio, RadioGroup } from "@cutecode/ui/components/radio-group";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { useState } from "react";

import { radioGroupCancelReasonStyles } from "./cancel-reason.style";

enum Reason {
  Price = "price",
  NotUsed = "not-used",
  MissingFeature = "missing-feature",
  OtherTool = "other-tool",
}

const reasons = [
  { value: Reason.Price, label: "It costs too much" },
  { value: Reason.NotUsed, label: "I don’t use it enough" },
  { value: Reason.MissingFeature, label: "It’s missing a feature I need" },
  { value: Reason.OtherTool, label: "I’m moving to another tool" },
];

const styles = radioGroupCancelReasonStyles();

function validateReason(value: unknown) {
  const isChosen = reasons.some((reason) => reason.value === value);
  if (isChosen) {
    return null;
  }
  return "Choose a reason to cancel.";
}

function CancelStatus({ isCanceled }: { isCanceled: boolean }) {
  if (!isCanceled) {
    return <p className={styles.status()} role="status" />;
  }
  return (
    <p className={styles.status()} role="status">
      <CalendarIcon aria-hidden="true" className={styles.icon()} />
      Canceled. Your plan stays on until Jan 4, and you won’t be charged again.
    </p>
  );
}

export function RadioGroupCancelReason() {
  const [isCanceled, setIsCanceled] = useState(false);

  return (
    <Form className={styles.form()} onFormSubmit={() => setIsCanceled(true)}>
      <Field className={styles.field()} name="reason" validate={validateReason}>
        <Fieldset render={<RadioGroup />}>
          <FieldsetLegend>Why are you canceling?</FieldsetLegend>
          {reasons.map((reason) => (
            <Label className={styles.option()} key={reason.value}>
              <Radio value={reason.value} />
              {reason.label}
            </Label>
          ))}
        </Fieldset>
        <FieldError />
      </Field>
      <Button type="submit" variant="destructive">
        Cancel subscription
      </Button>
      <CancelStatus isCanceled={isCanceled} />
    </Form>
  );
}
