import { describe, expect, it } from "vitest";

import type { VisibleRange } from "../../calendar/props";
import { createTestContext } from "../../testing";
import { ViewKind } from "../../types";
import { HolidayRegion, holidayDate, holidayRules, holidaysIn } from "./data";
import { holidayEvents, holidays } from "./index";

const november: VisibleRange = {
  start: new Date("2026-11-01T00:00:00Z"),
  end: new Date("2026-12-01T00:00:00Z"),
  startStr: "2026-11-01T00:00:00Z",
  endStr: "2026-12-01T00:00:00Z",
  view: ViewKind.Month,
  timeZone: "UTC",
};

describe("holiday data", () => {
  it("finds fixed and nth weekday holidays", () => {
    expect(holidaysIn(HolidayRegion.UnitedStates, { start: "2026-11-01", end: "2026-12-01" })).toEqual([
      { date: "2026-11-11", name: "Veterans Day" },
      { date: "2026-11-26", name: "Thanksgiving" },
    ]);
  });

  it("finds the last Monday of a month", () => {
    const memorial = holidayRules[HolidayRegion.UnitedStates].find((rule) => rule.name === "Memorial Day");
    expect(memorial && holidayDate(memorial, 2026)).toBe("2026-05-25");
  });

  it("spans years", () => {
    const dates = holidaysIn(HolidayRegion.Germany, { start: "2026-12-20", end: "2027-01-05" }).map((holiday) => holiday.date);
    expect(dates).toEqual(["2026-12-25", "2026-12-26", "2027-01-01"]);
  });
});

describe("holidays plugin", () => {
  it("declares only the sources capability and validates the region", () => {
    const plugin = holidays({ region: HolidayRegion.UnitedKingdom });
    expect(plugin.manifest.capabilities).toEqual(["sources"]);
    expect(plugin.settings.region).toBe(HolidayRegion.UnitedKingdom);
    expect(holidays().settings.region).toBe(HolidayRegion.UnitedStates);
  });

  it("returns read only all-day events for the range", async () => {
    const plugin = holidays();
    const source = plugin.contributes.sources?.[0];
    const { context } = createTestContext(plugin);
    const events = await source?.fetch(november, { signal: new AbortController().signal }, context);
    expect(source?.readOnly).toBe(true);
    expect(events).toEqual(holidayEvents(plugin.settings, november));
    expect(events?.[0]).toMatchObject({ title: "Veterans Day", start: "2026-11-11", end: "2026-11-12", allDay: true });
  });
});
