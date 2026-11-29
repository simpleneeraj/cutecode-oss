import { PluginCapability, RangeRuleKind, type PluginViewProps } from "@cutecode/calendar/plugins";
import { createTestContext, makeSettings } from "@cutecode/calendar/testing";
import { CalendarStatusKind, type CalendarStatus } from "@cutecode/calendar/parts/state/status";
import { ViewKind } from "@cutecode/calendar/types";
import { describe, expect, it } from "vitest";

import { heatMonthPropsOf, yearPropsOf } from "./adapt";
import { HeatLook, heat, heatPluginId, heatSettingsSchema, type HeatSettings } from "./index";

function viewPropsOf(look: HeatLook): PluginViewProps<HeatSettings> {
  const plugin = heat({ look });
  const { context } = createTestContext(plugin);
  const settings = makeSettings();
  const range = {
    start: new Date("2026-11-01T08:00:00Z"),
    end: new Date("2026-12-01T08:00:00Z"),
    startStr: "2026-11-01T08:00:00Z",
    endStr: "2026-12-01T08:00:00Z",
    view: ViewKind.Month,
    timeZone: settings.timeZone,
  };
  const navigation = {
    date: "2026-11-18",
    onDateChange: () => undefined,
    onViewChange: () => undefined,
    views: [ViewKind.Day, ViewKind.Month],
  };
  const data = { events: [], calendars: [] };
  const status: CalendarStatus = { kind: CalendarStatusKind.Ready };
  return { context, range, events: [], data, navigation, settings, status, onEventClick: () => undefined };
}

describe("heat plugin", () => {
  it("declares only the view capability", () => {
    const plugin = heat();
    expect(plugin.manifest.id).toBe(heatPluginId);
    expect(plugin.manifest.capabilities).toEqual([PluginCapability.UiView, PluginCapability.EventsRead]);
    expect(plugin.manifest.requires).toEqual({ calendar: ">=1.3 <2" });
  });

  it("adds a month heat view and a year view, both lazy", () => {
    const views = heat().contributes.views ?? [];
    expect(views.map((view) => view.range)).toEqual([
      { kind: RangeRuleKind.View, view: ViewKind.Month },
      { kind: RangeRuleKind.View, view: ViewKind.Year },
    ]);
    expect(views.every((view) => typeof view.load === "function")).toBe(true);
  });

  it("defaults to the count look and rejects an unknown look", () => {
    expect(heat().settings).toEqual({ look: HeatLook.Count });
    expect(heat({ look: HeatLook.Heat }).settings.look).toBe(HeatLook.Heat);
    expect(heatSettingsSchema["~standard"].validate({ look: "glow" }).issues?.[0]?.path).toEqual(["look"]);
  });

  it("maps plugin view props to the heat month", () => {
    const props = viewPropsOf(HeatLook.Heat);
    const month = heatMonthPropsOf(props);
    expect(month.selection.value).toBe("2026-11-18");
    expect(month.selection.onValueChange).toBe(props.navigation.onDateChange);
    expect(month.options).toEqual({ ...props.settings, look: HeatLook.Heat });
    expect(month.data).toBe(props.data);
  });

  it("maps plugin view props to the year view", () => {
    const props = viewPropsOf(HeatLook.Count);
    const year = yearPropsOf(props);
    expect(year.navigation).toEqual({ ...props.navigation, view: ViewKind.Year });
    expect(year.options).toEqual(props.settings);
    expect(year.data).toBe(props.data);
  });

  it("passes the pinned now to both views", () => {
    const now = "2026-03-04T10:00:00Z";
    const props = { ...viewPropsOf(HeatLook.Count), now };
    expect(heatMonthPropsOf(props).options.now).toBe(now);
    expect(yearPropsOf(props).options.now).toBe(now);
  });

  it("stays unsettled while the calendar loads or fails", () => {
    const props = viewPropsOf(HeatLook.Heat);
    expect(heatMonthPropsOf(props).isSettled).toBe(true);
    const status: CalendarStatus = { kind: CalendarStatusKind.Loading };
    const loading = { ...props, status };
    expect(heatMonthPropsOf(loading).isSettled).toBe(false);
    expect(yearPropsOf(loading).isSettled).toBe(false);
  });
});
