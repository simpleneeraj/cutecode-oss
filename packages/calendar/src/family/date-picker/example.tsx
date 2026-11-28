"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import { FrameTone } from "../../parts/picker-frame/choices";
import { Weekday } from "../../types";
import { DatePickerVariant } from "./example-variants";
import { DatePicker, type DatePickerSetup } from "./index";

type DatePickerExampleProps = {
  variant?: DatePickerVariant;
};

const setups: Record<DatePickerVariant, DatePickerSetup> = {
  [DatePickerVariant.Single]: { label: "Start date" },
  [DatePickerVariant.Neutral]: { label: "Start date", tone: FrameTone.Neutral },
  [DatePickerVariant.Disabled]: {
    label: "Booking date",
    rules: { min: "2026-11-18", disabledWeekdays: [Weekday.Sunday], disabledDates: ["2026-11-26"] },
  },
};

const exampleCopy = {
  picked: "Picked",
  cancelled: "Cancelled",
};

const styles = familyExampleStyles();

function DatePickerExample({ variant = DatePickerVariant.Single }: DatePickerExampleProps) {
  const [value, setValue] = useState<string | null>("2026-11-24");
  const [result, setResult] = useState("");
  const pick = (date: string) => {
    setValue(date);
    setResult(`${exampleCopy.picked} ${date}`);
  };

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <DatePicker
          onCancel={() => setResult(exampleCopy.cancelled)}
          onValueChange={pick}
          options={familyExampleOptions}
          setup={setups[variant]}
          value={value}
        />
        <p aria-live="polite" className={styles.result()}>
          {result}
        </p>
      </div>
    </div>
  );
}

export { DatePickerExample };
