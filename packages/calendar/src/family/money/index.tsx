"use client";

import type { DateValueProps, FlatSettingsProps } from "../flat/props";
import { useDateValue, useFamilyInput } from "../flat/use-family-input";
import type { Payment } from "./payment";
import { MoneyCalendarView } from "./view";

export type MoneyCalendarProps = DateValueProps &
  FlatSettingsProps & {
    payments: Payment[];
    currency: string;
  };

function MoneyCalendar(props: MoneyCalendarProps) {
  const { options, timeZone, today } = useFamilyInput(props);
  const [value, setValue] = useDateValue(props, timeZone);

  return (
    <MoneyCalendarView
      options={{ ...options, currency: props.currency }}
      payments={props.payments}
      selection={{ value: value ?? today, onValueChange: setValue }}
    />
  );
}

export { MoneyCalendar };
export { PaymentFilter, PaymentGlyph, PaymentKind, type Payment } from "./payment";
