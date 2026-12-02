"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import {
  familyExampleCalendars,
  familyExampleEvents,
} from "../../parts/family-options/example-events";
import { exampleDate } from "../../parts/time-grid/example-data";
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

const styles = familyExampleStyles();

function CompactMonthExample({
  variant = CompactMonthVariant.Selected,
}: CompactMonthExampleProps) {
  const [date, setDate] = useState(variantDates[variant]);

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <CompactMonth
          {...familyExampleOptions}
          calendars={familyExampleCalendars}
          events={familyExampleEvents}
          loading={variant === CompactMonthVariant.Loading}
          onValueChange={setDate}
          value={date}
        />
        <p className={styles.result()}>{date}</p>
      </div>
    </div>
  );
}

export { CompactMonthExample };
