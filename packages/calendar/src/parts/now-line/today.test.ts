import { describe, expect, it } from "vitest";

import { pinnedToday } from "./today";

describe("pinnedToday", () => {
  it("reads today from the pinned now in the calendar zone", () => {
    expect(pinnedToday("2026-03-04T23:30:00Z", "Pacific/Auckland")).toBe("2026-03-05");
    expect(pinnedToday("2026-03-04T23:30:00Z", "UTC")).toBe("2026-03-04");
  });

  it("falls back to the device clock without a pinned now", () => {
    expect(pinnedToday(undefined, "UTC")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
