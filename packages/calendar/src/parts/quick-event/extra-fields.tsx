"use client";

import { Input } from "@cutecode/ui/components/input";
import { Switch } from "@cutecode/ui/components/switch";
import { Textarea } from "@cutecode/ui/components/textarea";
import { NotesIcon } from "@solar-icons/react/linear/notes";
import { Fragment } from "react";
import { Controller, type Control, type UseFormRegister } from "react-hook-form";

import { EventFieldKind, switchValues, type EventField } from "../../types";
import { FormRow } from "./rows";
import type { QuickEventValues } from "./schema";
import { quickEventStyles } from "./style";

type ExtraFieldsProps = {
  fields: EventField[];
  register: UseFormRegister<QuickEventValues>;
  control: Control<QuickEventValues>;
};

type ExtraFieldProps = {
  field: EventField;
  register: UseFormRegister<QuickEventValues>;
  control: Control<QuickEventValues>;
};

const styles = quickEventStyles();

function SwitchField({ field, control }: Omit<ExtraFieldProps, "register">) {
  return (
    <label className={styles.switchRow()}>
      <span className={styles.switchLabel()}>{field.label}</span>
      <Controller
        control={control}
        name={`meta.${field.name}`}
        render={({ field: input }) => (
          <Switch
            checked={input.value === switchValues.on}
            onCheckedChange={(checked) => input.onChange(checked ? switchValues.on : switchValues.off)}
          />
        )}
      />
    </label>
  );
}

function TextField({ field, register }: Omit<ExtraFieldProps, "control">) {
  const inputProps = { ...register(`meta.${field.name}`), "aria-label": field.label, placeholder: field.placeholder ?? field.label };
  const isLongText = field.kind === EventFieldKind.LongText;
  if (isLongText) {
    return <Textarea {...inputProps} className={styles.field()} size="sm" />;
  }
  return <Input {...inputProps} className={styles.field()} nativeInput size="sm" />;
}

function ExtraField({ field, register, control }: ExtraFieldProps) {
  const isSwitch = field.kind === EventFieldKind.Switch;

  return (
    <FormRow icon={NotesIcon}>
      {isSwitch ? <SwitchField control={control} field={field} /> : <TextField field={field} register={register} />}
    </FormRow>
  );
}

function ExtraFields({ fields, register, control }: ExtraFieldsProps) {
  return (
    <Fragment>
      {fields.map((field) => (
        <ExtraField key={field.name} control={control} field={field} register={register} />
      ))}
    </Fragment>
  );
}

export { ExtraFields };
