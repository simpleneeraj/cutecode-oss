import { describe, expect, it } from "vitest";

import { testZones } from "../testing";
import { ViewKind } from "../types";
import { getVisibleRange } from "./get-visible-range";

describe("getVisibleRange", () => {
  it("returns the week around the date with stable strings", () => {
    const range = getVisibleRange({ date: "2026-11-25", view: ViewKind.Week, timeZone: testZones.losAngeles, weekStartsOn: 0 });
    expect(range).toMatchObject({
      startStr: "2026-11-22T00:00:00-08:00",
      endStr: "2026-11-29T00:00:00-08:00",
      view: ViewKind.Week,
      timeZone: testZones.losAngeles,
    });
    expect(range.start.toISOString()).toBe("2026-11-22T08:00:00.000Z");
  });

  it("starts the week on the given weekday", () => {
    const range = getVisibleRange({ date: "2026-11-25", timeZone: testZones.utc, weekStartsOn: 1 });
    expect(range.startStr).toBe("2026-11-23T00:00:00Z");
  });

  it("covers the whole month grid", () => {
    const range = getVisibleRange({ date: "2026-11-25", view: ViewKind.Month, timeZone: testZones.utc, weekStartsOn: 0 });
    expect(range.startStr).toBe("2026-11-01T00:00:00Z");
    expect(range.endStr).toBe("2026-12-06T00:00:00Z");
  });

  it("covers the day's week in Day view, so the day strip and the phone's 5 landscape days have events", () => {
    const range = getVisibleRange({ date: "2026-11-25", view: ViewKind.Day, timeZone: testZones.utc, weekStartsOn: 1 });
    expect(range).toMatchObject({ startStr: "2026-11-23T00:00:00Z", endStr: "2026-11-30T00:00:00Z", view: ViewKind.Day });
  });
});
