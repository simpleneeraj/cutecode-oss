import { CalendarLayout } from "../parts/viewport/layout";
import { ViewKind } from "../types";

export enum CalendarSurface {
  Week = "week",
  Day = "day",
  Month = "month",
  Agenda = "agenda",
  PluginDay = "plugin-day",
  Phone = "phone",
}

type SurfaceInput = {
  view: ViewKind;
  layout: CalendarLayout;
  hasPluginDay: boolean;
};

const viewSurfaces: Record<ViewKind, CalendarSurface> = {
  [ViewKind.Day]: CalendarSurface.Day,
  [ViewKind.Week]: CalendarSurface.Week,
  [ViewKind.Month]: CalendarSurface.Month,
  [ViewKind.Year]: CalendarSurface.Week,
  [ViewKind.Agenda]: CalendarSurface.Agenda,
};

export function surfaceOf({ view, layout, hasPluginDay }: SurfaceInput): CalendarSurface {
  const isPluginDay = view === ViewKind.Day && hasPluginDay;
  if (isPluginDay) {
    return CalendarSurface.PluginDay;
  }
  const isPhone = layout === CalendarLayout.Phone;
  if (isPhone) {
    return CalendarSurface.Phone;
  }
  return viewSurfaces[view];
}
