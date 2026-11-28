"use client";

import { useState } from "react";

import { examplePayments, moneyExampleDates, moneyExampleOptions } from "./example-data";
import { MoneyExampleState } from "./example-variants";
import { MoneyCalendar } from "./index";
import { moneyExampleStyles } from "./style";

type MoneyCalendarExampleProps = {
  variant?: MoneyExampleState;
};

const styles = moneyExampleStyles();

function MoneyCalendarExample({ variant = MoneyExampleState.Payment }: MoneyCalendarExampleProps) {
  const [date, setDate] = useState(moneyExampleDates[variant]);

  return (
    <div className={styles.root()}>
      <div className={styles.stage()}>
        <MoneyCalendar
          options={moneyExampleOptions}
          payments={examplePayments}
          selection={{ value: date, onValueChange: setDate }}
        />
      </div>
    </div>
  );
}

export { MoneyCalendarExample };
