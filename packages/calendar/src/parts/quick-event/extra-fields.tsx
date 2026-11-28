"use client";

import { Input } from "@cutecode/ui/components/input";
import { Switch } from "@cutecode/ui/components/switch";
import { Textarea } from "@cutecode/ui/components/textarea";
import { NotesIcon } from "@solar-icons/react/linear/notes";
import { Fragment, useState } from "react";

import { EventFieldKind, switchValues, type EventField, type EventMeta } from "../../types";
import { metaName } from "./form-data";
import { FormRow } from "./rows";
import { quickEventStyles } from "./style";

type ExtraFieldsProps = {
  fields: EventField[];
  values: EventMeta;
};

type ExtraFieldProps = {
  field: EventField;
  defaultValue: string | undefined;
};

const styles = quickEventStyles();

function SwitchField({ field, defaultValue }: ExtraFieldProps) {
  const [isToggled, setToggled] = useState(false);
  const hasValue = isToggled || defaultValue !== undefined;

  return (
    <label className={styles.switchRow()}>
      <span className={styles.switchLabel()}>{field.label}</span>
      <Switch
        defaultChecked={defaultValue === switchValues.on}
        name={metaName(field)}
        onCheckedChange={() => setToggled(true)}
        uncheckedValue={hasValue ? switchValues.off : undefined}
        value={switchValues.on}
      />
    </label>
  );
}

function TextField({ field, defaultValue }: ExtraFieldProps) {
  const inputProps = {
    "aria-label": field.label,
    defaultValue,
    name: metaName(field),
    placeholder: field.placeholder ?? field.label,
  };
  const isLongText = field.kind === EventFieldKind.LongText;
  if (isLongText) {
    return <Textarea {...inputProps} className={styles.field()} size="sm" />;
  }
  return <Input {...inputProps} className={styles.field()} nativeInput size="sm" />;
}

function ExtraField({ field, defaultValue }: ExtraFieldProps) {
  const isSwitch = field.kind === EventFieldKind.Switch;

  return (
    <FormRow icon={NotesIcon}>
      {isSwitch ? (
        <SwitchField defaultValue={defaultValue} field={field} />
      ) : (
        <TextField defaultValue={defaultValue} field={field} />
      )}
    </FormRow>
  );
}

function ExtraFields({ fields, values }: ExtraFieldsProps) {
  return (
    <Fragment>
      {fields.map((field) => (
        <ExtraField key={field.name} defaultValue={values[field.name]} field={field} />
      ))}
    </Fragment>
  );
}

export { ExtraFields };
