"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import { monthEvents } from "../../parts/month-grid/example-data";
import { exampleDate } from "../../parts/time-grid/example-data";
import { DeskVariant } from "./example-variants";
import { DeskCalendar } from "./index";

type DeskCalendarExampleProps = {
  variant?: DeskVariant;
};

const variantDates: Record<DeskVariant, string> = {
  [DeskVariant.Today]: exampleDate,
  [DeskVariant.NextDay]: "2026-11-19",
  [DeskVariant.NothingPlanned]: "2026-11-08",
};

const exampleCopy = {
  added: "Add to",
};

const styles = familyExampleStyles();

function DeskCalendarExample({ variant = DeskVariant.Today }: DeskCalendarExampleProps) {
  const [date, setDate] = useState(variantDates[variant]);
  const [result, setResult] = useState("");

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <DeskCalendar
          events={monthEvents}
          onAdd={(added) => setResult(`${exampleCopy.added} ${added}`)}
          onValueChange={setDate}
          options={familyExampleOptions}
          value={date}
        />
        <p aria-live="polite" className={styles.result()}>
          {result}
        </p>
      </div>
    </div>
  );
}

export { DeskCalendarExample };
