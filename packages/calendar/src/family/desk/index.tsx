"use client";

import type { PlainDate } from "../../types";
import type { DateValueProps, FlatEventsProps, FlatSettingsProps } from "../flat/props";
import { useDateValue, useFamilyInput } from "../flat/use-family-input";
import { useFlatEvents } from "../flat/use-flat-events";
import { DeskCalendarView } from "./view";

export type DeskCalendarProps = FlatEventsProps &
  DateValueProps &
  FlatSettingsProps & {
    onAdd?: (date: PlainDate) => void;
  };

function DeskCalendar(props: DeskCalendarProps) {
  const { options, timeZone, today } = useFamilyInput(props);
  const [value, setValue] = useDateValue(props, timeZone);
  const { events } = useFlatEvents(props, timeZone);

  return (
    <DeskCalendarView
      events={events}
      onAdd={props.onAdd}
      onValueChange={setValue}
      options={options}
      value={value ?? today}
    />
  );
}

export { DeskCalendar };
