"use client";

import { FrameTone } from "../../parts/picker-frame/choices";
import { dateRulesOf } from "../flat/date-rules";
import type { DateLimitProps, DateRangeValue, FlatSettingsProps, RangeValueProps } from "../flat/props";
import { useFamilyInput, useRangeValue } from "../flat/use-family-input";
import { RangePickerView } from "./view";

export type RangePickerProps = RangeValueProps &
  DateLimitProps &
  FlatSettingsProps & {
    onCancel?: () => void;
    label?: string;
    tone?: FrameTone;
  };

function ignoreCancel() {
  return undefined;
}

function RangePicker(props: RangePickerProps) {
  const { options, timeZone } = useFamilyInput(props);
  const [value, setValue] = useRangeValue(props, timeZone);
  const setup = { label: props.label, tone: props.tone, rules: dateRulesOf(props, timeZone) };

  return (
    <RangePickerView
      onCancel={props.onCancel ?? ignoreCancel}
      onValueChange={setValue}
      options={options}
      setup={setup}
      value={value}
    />
  );
}

export { FrameTone, RangePicker, type DateRangeValue };
