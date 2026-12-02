"use client";

import { useState } from "react";

import { familyExampleOptions } from "../../parts/family-options/example-options";
import { familyExampleStyles } from "../../parts/family-options/style";
import { monthEvents } from "../../parts/month-grid/example-data";
import { exampleDate } from "../../parts/time-grid/example-data";
import { WeekStripVariant } from "./example-variants";
import { IslandPill } from "./island-pill";
import { WeekStrip, WeekStripLook } from "./index";

type WeekStripExampleProps = {
  variant?: WeekStripVariant;
};

const styles = familyExampleStyles();

function WeekStripExample({
  variant = WeekStripVariant.Selected,
}: WeekStripExampleProps) {
  const [date, setDate] = useState(exampleDate);
  const isPastLocked = variant === WeekStripVariant.PastLocked;
  const strip = {
    ...familyExampleOptions,
    value: date,
    onValueChange: setDate,
    isPastLocked,
  };

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <WeekStrip {...strip} look={WeekStripLook.Soft} />
        <WeekStrip {...strip} look={WeekStripLook.Island} />
        <IslandPill events={monthEvents} options={familyExampleOptions} />
        <p className={styles.result()}>{date}</p>
      </div>
    </div>
  );
}

export { WeekStripExample };
