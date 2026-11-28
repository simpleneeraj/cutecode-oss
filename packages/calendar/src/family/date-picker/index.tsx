"use client";

import { FrameTone } from "../../parts/picker-frame/choices";
import type { PlainDate } from "../../types";
import { dateRulesOf } from "../flat/date-rules";
import type { DateLimitProps, DateValueProps, FlatSettingsProps } from "../flat/props";
import { useDateValue, useFamilyInput } from "../flat/use-family-input";
import { DatePickerView } from "./view";

export type DatePickerProps = DateValueProps &
  DateLimitProps &
  FlatSettingsProps & {
    onCancel?: () => void;
    label?: string;
    tone?: FrameTone;
  };

function ignoreCancel() {
  return undefined;
}

function DatePicker(props: DatePickerProps) {
  const { options, timeZone } = useFamilyInput(props);
  const [value, setValue] = useDateValue(props, timeZone);
  const confirm = (date: PlainDate) => {
    const isSameDate = date === value;
    setValue(date);
    if (isSameDate) {
      props.onValueChange?.(date);
    }
  };
  const setup = { label: props.label, tone: props.tone, rules: dateRulesOf(props, timeZone) };

  return (
    <DatePickerView
      onCancel={props.onCancel ?? ignoreCancel}
      onValueChange={confirm}
      options={options}
      setup={setup}
      value={value}
    />
  );
}

export { DatePicker, FrameTone };
