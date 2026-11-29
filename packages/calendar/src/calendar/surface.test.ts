import { describe, expect, it } from "vitest";

import { CalendarLayout } from "../parts/viewport/layout";
import { ViewKind } from "../types";
import { CalendarSurface, SidebarPlacement, sidebarPlacementOf, surfaceOf } from "./surface";

const wideLayouts = [CalendarLayout.Desktop, CalendarLayout.Tablet];

describe("surfaceOf", () => {
  it("maps each view kind to its surface on wide layouts", () => {
    for (const layout of wideLayouts) {
      expect(surfaceOf({ view: ViewKind.Day, layout, hasPluginDay: false })).toBe(CalendarSurface.Day);
      expect(surfaceOf({ view: ViewKind.Week, layout, hasPluginDay: false })).toBe(CalendarSurface.Week);
      expect(surfaceOf({ view: ViewKind.Month, layout, hasPluginDay: false })).toBe(CalendarSurface.Month);
      expect(surfaceOf({ view: ViewKind.Agenda, layout, hasPluginDay: false })).toBe(CalendarSurface.Agenda);
      expect(surfaceOf({ view: ViewKind.Year, layout, hasPluginDay: false })).toBe(CalendarSurface.Week);
    }
  });

  it("lets a plugin day win on every layout", () => {
    expect(surfaceOf({ view: ViewKind.Day, layout: CalendarLayout.Desktop, hasPluginDay: true })).toBe(CalendarSurface.PluginDay);
    expect(surfaceOf({ view: ViewKind.Day, layout: CalendarLayout.Phone, hasPluginDay: true })).toBe(CalendarSurface.PluginDay);
  });

  it("keeps other views built in when a plugin day exists", () => {
    expect(surfaceOf({ view: ViewKind.Week, layout: CalendarLayout.Desktop, hasPluginDay: true })).toBe(CalendarSurface.Week);
    expect(surfaceOf({ view: ViewKind.Month, layout: CalendarLayout.Phone, hasPluginDay: true })).toBe(CalendarSurface.Phone);
  });

  it("shows the phone layout for every built-in kind on a phone", () => {
    const kinds = [ViewKind.Day, ViewKind.Week, ViewKind.Month, ViewKind.Agenda, ViewKind.Year];
    for (const view of kinds) {
      expect(surfaceOf({ view, layout: CalendarLayout.Phone, hasPluginDay: false })).toBe(CalendarSurface.Phone);
      expect(surfaceOf({ view, layout: CalendarLayout.PhoneLandscape, hasPluginDay: false })).toBe(CalendarSurface.Phone);
    }
  });
});

describe("sidebarPlacementOf", () => {
  it("shows nothing when the sidebar is off", () => {
    for (const layout of [...wideLayouts, CalendarLayout.Phone]) {
      expect(sidebarPlacementOf(layout, false)).toBe(SidebarPlacement.None);
    }
  });

  it("puts the sidebar in a pane on desktop, an overlay on tablet and a drawer on phone", () => {
    expect(sidebarPlacementOf(CalendarLayout.Desktop, true)).toBe(SidebarPlacement.Pane);
    expect(sidebarPlacementOf(CalendarLayout.Tablet, true)).toBe(SidebarPlacement.Overlay);
    expect(sidebarPlacementOf(CalendarLayout.Phone, true)).toBe(SidebarPlacement.Drawer);
    expect(sidebarPlacementOf(CalendarLayout.PhoneLandscape, true)).toBe(SidebarPlacement.Drawer);
  });
});
