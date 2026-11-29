import { isViewKind } from "../parts/calendar-toolbar/view-options";
import type { CalendarNavigation } from "../parts/time-grid/props";
import { ViewKind, type PlainDate } from "../types";
import { plainDateOrUndefined } from "./normalize-event";
import type { CalendarProps } from "./props";
import { todayIn } from "./system-settings";
import { useControllableState } from "./use-controllable-state";

const navigationDefaults = {
  views: [ViewKind.Day, ViewKind.Week, ViewKind.Month, ViewKind.Agenda],
  view: ViewKind.Week,
};

export function shownDateOf(pickedDate: PlainDate | null, now: CalendarProps["now"], timeZone: string): PlainDate {
  return pickedDate ?? plainDateOrUndefined(now, timeZone) ?? todayIn(timeZone);
}

export function viewChoicesOf(views: CalendarProps["views"]) {
  const builtIn = views?.filter(isViewKind) ?? navigationDefaults.views;
  return { views: builtIn, firstView: views?.find(isViewKind) ?? navigationDefaults.view };
}

function useNavigationDate(props: CalendarProps, timeZone: string) {
  const { onDateChange } = props;
  const [pickedDate, setPickedDate] = useControllableState<PlainDate | null>({
    value: plainDateOrUndefined(props.date, timeZone),
    defaultValue: () => plainDateOrUndefined(props.defaultDate, timeZone) ?? null,
    onChange: (next) => {
      if (next !== null) {
        onDateChange?.(next);
      }
    },
  });
  const date = shownDateOf(pickedDate, props.now, timeZone);
  const changeDate = (next: PlainDate) => {
    if (next !== date) {
      setPickedDate(next);
    }
  };
  return { date, changeDate };
}

export function useCalendarNavigation(props: CalendarProps, timeZone: string): CalendarNavigation {
  const { date, changeDate } = useNavigationDate(props, timeZone);
  const { views, firstView } = viewChoicesOf(props.views);
  const [view, setView] = useControllableState({
    value: props.view,
    defaultValue: props.defaultView ?? firstView,
    onChange: props.onViewChange,
  });
  const builtInView = isViewKind(view) ? view : firstView;
  return { date, onDateChange: changeDate, view: builtInView, onViewChange: setView, views };
}
