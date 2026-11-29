import { isShowingEvents } from "@cutecode/calendar/parts/state/status";
import type { PluginViewProps } from "@cutecode/calendar/plugins";
import { ViewKind } from "@cutecode/calendar/types";

import type { HeatMonthProps } from "./month/props";
import type { YearViewProps } from "./year/props";
import type { HeatSettings } from "./index";

export function heatMonthPropsOf({ data, navigation, settings, context, status, now }: PluginViewProps<HeatSettings>): HeatMonthProps {
  return {
    data,
    selection: { value: navigation.date, onValueChange: navigation.onDateChange },
    options: { ...settings, now, look: context.settings.look },
    isSettled: isShowingEvents(status),
  };
}

export function yearPropsOf({ data, navigation, settings, status, now }: PluginViewProps<HeatSettings>): YearViewProps {
  return { data, navigation: { ...navigation, view: ViewKind.Year }, options: { ...settings, now }, isSettled: isShowingEvents(status) };
}
