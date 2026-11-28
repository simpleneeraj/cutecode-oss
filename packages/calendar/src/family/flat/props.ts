import type { CalendarEventInput, CalendarInput, DateInput } from "../../calendar/props";
import type { PlainDate } from "../../types";

export type FlatSettingsProps = {
  locale?: string;
  timeZone?: string;
  weekStartsOn?: number;
  now?: DateInput;
};

export type DateValueProps = {
  value?: DateInput | null;
  defaultValue?: DateInput | null;
  onValueChange?: (date: PlainDate) => void;
};

export type DateRangeInput = {
  start: DateInput;
  end: DateInput;
};

export type DateRangeValue = {
  start: PlainDate;
  end: PlainDate;
};

export type RangeValueProps = {
  value?: Partial<DateRangeInput> | null;
  defaultValue?: Partial<DateRangeInput> | null;
  onValueChange?: (range: DateRangeValue) => void;
};

export type DateLimitProps = {
  min?: DateInput;
  max?: DateInput;
  isDateDisabled?: (date: PlainDate) => boolean;
};

export type FlatEventsProps = {
  events: CalendarEventInput[];
  calendars?: CalendarInput[];
};
