"use client";

import { Field, FieldError } from "@cutecode/ui/components/field";
import { Input } from "@cutecode/ui/components/input";
import type { Icon } from "@solar-icons/react/lib/types";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import type { ReactNode } from "react";

import { messageOf } from "../../validate";
import type { EventWhen } from "../event-details/when";
import { quickEventSchema } from "./schema";
import { quickEventStyles } from "./style";

type FormRowProps = {
  icon: Icon;
  children: ReactNode;
};

type TitleFieldProps = {
  defaultValue: string;
};

type WhenRowProps = {
  when: EventWhen;
};

const titleCopy = {
  label: "Title",
  placeholder: "New event",
};

const styles = quickEventStyles();

const validateTitle = messageOf(quickEventSchema.shape.title);

function FormRow({ icon: RowIcon, children }: FormRowProps) {
  return (
    <div className={styles.row()}>
      <RowIcon aria-hidden="true" className={styles.rowIcon()} />
      {children}
    </div>
  );
}

function TitleField({ defaultValue }: TitleFieldProps) {
  return (
    <Field className={styles.titleField()} name="title" validate={validateTitle} validationMode="onChange">
      <Input
        aria-label={titleCopy.label}
        autoFocus
        className={styles.title()}
        defaultValue={defaultValue}
        placeholder={titleCopy.placeholder}
        type="text"
        unstyled
      />
      <FieldError className={styles.hint()} />
    </Field>
  );
}

function WhenRow({ when }: WhenRowProps) {
  return (
    <FormRow icon={ClockCircleIcon}>
      <span className={styles.rowText()}>
        <span className={styles.rowPrimary()}>{when.day}</span>
        <span className={styles.rowSecondary()}>{when.time}</span>
      </span>
      <span className={styles.rowValue()}>{when.duration}</span>
    </FormRow>
  );
}

export { FormRow, TitleField, WhenRow };
