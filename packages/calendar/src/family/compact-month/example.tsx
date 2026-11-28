"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import { monthEvents } from "../../parts/month-grid/example-data";
import { exampleCalendars, exampleDate } from "../../parts/time-grid/example-data";
import { CompactMonthVariant } from "./example-variants";
import { CompactMonth } from "./index";

type CompactMonthExampleProps = {
  variant?: CompactMonthVariant;
};

const variantDates: Record<CompactMonthVariant, string> = {
  [CompactMonthVariant.Selected]: exampleDate,
  [CompactMonthVariant.Loading]: exampleDate,
  [CompactMonthVariant.EmptyMonth]: "2026-12-14",
};

const data = { events: monthEvents, calendars: exampleCalendars };
const styles = familyExampleStyles();

function CompactMonthExample({ variant = CompactMonthVariant.Selected }: CompactMonthExampleProps) {
  const [date, setDate] = useState(variantDates[variant]);

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <CompactMonth
          data={data}
          isLoading={variant === CompactMonthVariant.Loading}
          onValueChange={setDate}
          options={familyExampleOptions}
          value={date}
        />
        <p className={styles.result()}>{date}</p>
      </div>
    </div>
  );
}

export { CompactMonthExample };
