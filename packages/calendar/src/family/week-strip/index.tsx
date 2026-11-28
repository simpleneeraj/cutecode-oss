"use client";

import type { DateValueProps, FlatSettingsProps } from "../flat/props";
import { useDateValue, useFamilyInput } from "../flat/use-family-input";
import { WeekStripLook } from "./model";
import { WeekStripView } from "./view";

export type WeekStripProps = DateValueProps &
  FlatSettingsProps & {
    look?: WeekStripLook;
    isPastLocked?: boolean;
  };

function WeekStrip(props: WeekStripProps) {
  const { options, timeZone, today } = useFamilyInput(props);
  const [value, setValue] = useDateValue(props, timeZone);

  return (
    <WeekStripView
      isPastLocked={props.isPastLocked}
      look={props.look}
      onValueChange={setValue}
      options={options}
      value={value ?? today}
    />
  );
}

export { WeekStrip, WeekStripLook };
