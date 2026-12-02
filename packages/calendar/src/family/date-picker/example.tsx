"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import { weekdayOf } from "../../time";
import { Weekday } from "../../types";
import { DatePickerVariant } from "./example-variants";
import { DatePicker, FrameTone, type DatePickerProps } from "./index";

type DatePickerExampleProps = {
  variant?: DatePickerVariant;
};

type DatePickerSetup = Pick<
  DatePickerProps,
  "label" | "tone" | "min" | "isDateDisabled"
>;

function isBookingClosed(date: string) {
  return weekdayOf(date) === Weekday.Sunday || date === "2026-11-26";
}

const setups: Record<DatePickerVariant, DatePickerSetup> = {
  [DatePickerVariant.Single]: { label: "Start date" },
  [DatePickerVariant.Neutral]: { label: "Start date", tone: FrameTone.Neutral },
  [DatePickerVariant.Disabled]: {
    label: "Booking date",
    min: "2026-11-18",
    isDateDisabled: isBookingClosed,
  },
};

const exampleCopy = {
  picked: "Picked",
  cancelled: "Cancelled",
};

const styles = familyExampleStyles();

function DatePickerExample({
  variant = DatePickerVariant.Single,
}: DatePickerExampleProps) {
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
          {...familyExampleOptions}
          {...setups[variant]}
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

export { DatePickerExample };
