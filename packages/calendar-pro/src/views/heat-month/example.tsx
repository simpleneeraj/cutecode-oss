"use client";

import { CalendarAnnouncer } from "@cutecode/calendar/parts/live-region/announcer";
import { useState } from "react";

import { heatExampleDate, heatExampleProps } from "./example-data";
import { HeatExampleState } from "./example-variants";
import { HeatMonth } from "./index";
import { heatExampleStyles } from "./style";

type HeatMonthExampleProps = {
  variant?: HeatExampleState;
};

const styles = heatExampleStyles();

function HeatMonthExample({ variant = HeatExampleState.Count }: HeatMonthExampleProps) {
  const [date, setDate] = useState(heatExampleDate);

  return (
    <CalendarAnnouncer>
      <div className={styles.root()}>
        <div className={styles.stage()}>
          <HeatMonth {...heatExampleProps(variant)} selection={{ value: date, onValueChange: setDate }} />
        </div>
      </div>
    </CalendarAnnouncer>
  );
}

export { HeatMonthExample };
