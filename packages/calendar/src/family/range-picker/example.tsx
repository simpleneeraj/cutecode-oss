"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import { FrameTone } from "../../parts/picker-frame/choices";
import { Weekday, type DateRange } from "../../types";
import { RangePickerVariant } from "./example-variants";
import { RangePicker, type RangePickerSetup } from "./index";

type RangePickerExampleProps = {
  variant?: RangePickerVariant;
};

type RangeState = {
  value: Partial<DateRange> | null;
  setup: RangePickerSetup;
};

const states: Record<RangePickerVariant, RangeState> = {
  [RangePickerVariant.Range]: { value: { start: "2026-11-20", end: "2026-11-28" }, setup: { label: "Trip dates" } },
  [RangePickerVariant.StartOnly]: { value: { start: "2026-11-20" }, setup: { label: "Trip dates" } },
  [RangePickerVariant.Disabled]: {
    value: null,
    setup: {
      label: "Stay",
      tone: FrameTone.Accent,
      rules: { min: "2026-11-18", disabledWeekdays: [Weekday.Saturday], disabledDates: ["2026-11-26"] },
    },
  },
  [RangePickerVariant.Invalid]: { value: { start: "2026-11-27", end: "2026-11-20" }, setup: { label: "Trip dates" } },
};

const exampleCopy = {
  picked: "Picked",
  cancelled: "Cancelled",
};

const styles = familyExampleStyles();

function RangePickerExample({ variant = RangePickerVariant.Range }: RangePickerExampleProps) {
  const [value, setValue] = useState(states[variant].value);
  const [result, setResult] = useState("");
  const pick = (range: DateRange) => {
    setValue(range);
    setResult(`${exampleCopy.picked} ${range.start} to ${range.end}`);
  };

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <RangePicker
          onCancel={() => setResult(exampleCopy.cancelled)}
          onValueChange={pick}
          options={familyExampleOptions}
          setup={states[variant].setup}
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
