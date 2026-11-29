import { describe, expect, it } from "vitest";

import { testZones } from "../testing";
import { ViewKind } from "../types";
import { shownDateOf, viewChoicesOf } from "./use-calendar-navigation";

describe("calendar navigation", () => {
  it("starts on the first offered view", () => {
    expect(viewChoicesOf([ViewKind.Month, ViewKind.Agenda]).firstView).toBe(ViewKind.Month);
    expect(viewChoicesOf(undefined).firstView).toBe(ViewKind.Week);
  });

  it("starts on the pinned now when no date was picked", () => {
    expect(shownDateOf(null, "2026-11-20T23:30:00Z", testZones.losAngeles)).toBe("2026-11-20");
    expect(shownDateOf("2026-12-01", "2026-11-20T23:30:00Z", testZones.losAngeles)).toBe("2026-12-01");
  });
});
