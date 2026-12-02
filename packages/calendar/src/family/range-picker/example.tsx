"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import { weekdayOf } from "../../time";
import { Weekday } from "../../types";
import { RangePickerVariant } from "./example-variants";
import {
  FrameTone,
  RangePicker,
  type DateRangeValue,
  type RangePickerProps,
} from "./index";

type RangePickerExampleProps = {
  variant?: RangePickerVariant;
};

type RangeState = Pick<
  RangePickerProps,
  "value" | "label" | "tone" | "min" | "isDateDisabled"
>;

function isStayClosed(date: string) {
  return weekdayOf(date) === Weekday.Saturday || date === "2026-11-26";
}

const states: Record<RangePickerVariant, RangeState> = {
  [RangePickerVariant.Range]: {
    value: { start: "2026-11-20", end: "2026-11-28" },
    label: "Trip dates",
  },
  [RangePickerVariant.StartOnly]: {
    value: { start: "2026-11-20" },
    label: "Trip dates",
  },
  [RangePickerVariant.Disabled]: {
    value: null,
    label: "Stay",
    tone: FrameTone.Accent,
    min: "2026-11-18",
    isDateDisabled: isStayClosed,
  },
  [RangePickerVariant.Invalid]: {
    value: { start: "2026-11-27", end: "2026-11-20" },
    label: "Trip dates",
  },
};

const exampleCopy = {
  picked: "Picked",
  cancelled: "Cancelled",
};

const styles = familyExampleStyles();

function RangePickerExample({
  variant = RangePickerVariant.Range,
}: RangePickerExampleProps) {
  const { value: initialValue, ...setup } = states[variant];
  const [value, setValue] = useState(initialValue);
  const [result, setResult] = useState("");
  const pick = (range: DateRangeValue) => {
    setValue(range);
    setResult(`${exampleCopy.picked} ${range.start} to ${range.end}`);
  };

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <RangePicker
          {...familyExampleOptions}
          {...setup}
          onCancel={() => setResult(exampleCopy.cancelled)}
          onValueChange={pick}
          value={value}
        />
        <p aria-live="polite" className={styles.result()}>
          {result}
        </p>
      </div>
    </div>
  );
}

export { RangePickerExample };
