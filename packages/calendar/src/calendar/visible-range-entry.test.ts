import { describe, expect, it, vi } from "vitest";

import { testZones } from "../testing";
import { ViewKind } from "../types";

vi.mock("react", () => {
  throw new Error("The visible range entry must not import React");
});

describe("visible range entry", () => {
  it("loads and works without React, so a server component can call it", async () => {
    const { getVisibleRange } = await import("./get-visible-range");
    const range = getVisibleRange({ date: "2026-11-25", view: ViewKind.Week, timeZone: testZones.utc, weekStartsOn: 1 });
    expect(range.startStr).toBe("2026-11-23T00:00:00Z");
    expect(range.endStr).toBe("2026-11-30T00:00:00Z");
  });
});
