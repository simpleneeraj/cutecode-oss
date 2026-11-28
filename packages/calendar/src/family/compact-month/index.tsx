"use client";

import type { DateValueProps, FlatEventsProps, FlatSettingsProps } from "../flat/props";
import { useDateValue, useFamilyInput } from "../flat/use-family-input";
import { useFlatEvents } from "../flat/use-flat-events";
import { CompactMonthView } from "./view";

export type CompactMonthProps = FlatEventsProps &
  DateValueProps &
  FlatSettingsProps & {
    loading?: boolean;
  };

function CompactMonth(props: CompactMonthProps) {
  const { options, timeZone, today } = useFamilyInput(props);
  const [value, setValue] = useDateValue(props, timeZone);
  const { events, calendars } = useFlatEvents(props, timeZone);

  return (
    <CompactMonthView
      data={{ events, calendars }}
      isLoading={props.loading}
      onValueChange={setValue}
      options={options}
      value={value ?? today}
    />
  );
}

export { CompactMonth };
