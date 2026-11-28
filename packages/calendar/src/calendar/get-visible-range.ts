import { resolveSettings } from "../locale";
import { viewRange } from "../range";
import { formatDateTime } from "../time";
import { ViewKind, type ViewRange } from "../types";
import { toPlainDate } from "./normalize-event";
import type { DateInput, VisibleRange } from "./props";
import { systemSettings, todayIn, weekdayOfIndex } from "./settings";

export type VisibleRangeInput = {
  date?: DateInput;
  view?: ViewKind;
  timeZone?: string;
  locale?: string;
  weekStartsOn?: number;
};

export function visibleRangeOf(range: ViewRange): VisibleRange {
  const { start, end } = range.instants;
  return {
    start: new Date(start),
    end: new Date(end),
    startStr: formatDateTime(start, range.timeZone),
    endStr: formatDateTime(end, range.timeZone),
    view: range.kind,
    timeZone: range.timeZone,
  };
}

export function getVisibleRange(input: VisibleRangeInput = {}): VisibleRange {
  const system = systemSettings();
  const timeZone = input.timeZone ?? system.timeZone;
  const locale = input.locale ?? system.locale;
  const settings = resolveSettings({ locale, timeZone, weekStartsOn: weekdayOfIndex(input.weekStartsOn) });
  const anchor = input.date === undefined ? todayIn(timeZone) : toPlainDate(input.date, timeZone);
  return visibleRangeOf(viewRange(input.view ?? ViewKind.Week, anchor, settings));
}
