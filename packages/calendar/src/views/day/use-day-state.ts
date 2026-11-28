"use client";

import { hiddenCalendarIdsOf } from "../../event";
import { useMonthSource } from "../../parts/sidebar/use-month-source";
import type { CalendarViewProps } from "../../parts/time-grid/props";
import { NavigationSource } from "../../parts/time-grid/use-grid-navigation";
import { useTimeGridView } from "../../parts/time-grid/use-time-grid-view";
import { ViewKind, type PlainDate } from "../../types";
import { dayRows, focusDayModel, spotlightOf } from "./model";

export function useDayState(calendar: CalendarViewProps) {
  const base = useTimeGridView(calendar, ViewKind.Day);
  const model = focusDayModel(base.model);
  const { now } = model.blockView;
  const hiddenCalendarIds = hiddenCalendarIdsOf(calendar.data.calendars);
  const shown = { data: calendar.data, hiddenCalendarIds, settings: model.settings };
  const stripSource = useMonthSource(shown, now);
  const monthSource = useMonthSource(shown, now);
  const rows = dayRows(model);

  return {
    view: { ...base, model },
    countsIn: stripSource.countsIn,
    panel: { rows, spotlight: spotlightOf(rows, base.keyboard.focus.activeFocus, model), source: monthSource },
    pickDate: (date: PlainDate) => base.navigation.goTo(date, NavigationSource.Pointer),
  };
}
