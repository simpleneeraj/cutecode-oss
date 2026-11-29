import { CalendarLayout, isPhoneLayout } from "../parts/viewport/layout";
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
  const isPhone = isPhoneLayout(layout);
  if (isPhone) {
    return CalendarSurface.Phone;
  }
  return viewSurfaces[view];
}

export enum SidebarPlacement {
  None = "none",
  Pane = "pane",
  Overlay = "overlay",
  Drawer = "drawer",
}

const layoutPlacements: Record<CalendarLayout, SidebarPlacement> = {
  [CalendarLayout.Desktop]: SidebarPlacement.Pane,
  [CalendarLayout.Tablet]: SidebarPlacement.Overlay,
  [CalendarLayout.Phone]: SidebarPlacement.Drawer,
  [CalendarLayout.PhoneLandscape]: SidebarPlacement.Drawer,
};

export function sidebarPlacementOf(layout: CalendarLayout, hasSidebar: boolean): SidebarPlacement {
  if (!hasSidebar) {
    return SidebarPlacement.None;
  }
  return layoutPlacements[layout];
}
