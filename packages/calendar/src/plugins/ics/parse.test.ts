import { describe, expect, it } from "vitest";

import type { VisibleRange } from "../../calendar/props";
import { ViewKind } from "../../types";
import { emptyFeed, sampleFeed } from "./fixtures";
import { parseIcs } from "./parse";

function weekOf(start: string, end: string): VisibleRange {
  return { start: new Date(start), end: new Date(end), startStr: start, endStr: end, view: ViewKind.Week, timeZone: "UTC" };
}

const offsiteWeek = weekOf("2026-11-30T00:00:00Z", "2026-12-07T00:00:00Z");

describe("parseIcs", () => {
  it("expands weekly rules inside the range only", () => {
    const syncs = parseIcs(sampleFeed, offsiteWeek).filter((event) => event.title === "Team sync");
    expect(syncs).toHaveLength(2);
    expect(syncs.map((event) => event.id)).toEqual(["team-sync@2026-11-30T10:00:00", "team-sync@2026-12-02T10:00:00"]);
  });

  it("reads TZID times as instants", () => {
    const first = parseIcs(sampleFeed, offsiteWeek).find((event) => event.title === "Team sync");
    expect(first?.start).toEqual(new Date("2026-11-30T15:00:00Z"));
    expect(first?.location).toBe("Studio");
  });

  it("keeps all-day events as plain dates", () => {
    const offsite = parseIcs(sampleFeed, offsiteWeek).find((event) => event.id === "offsite");
    expect(offsite).toMatchObject({ start: "2026-12-03", end: "2026-12-05", allDay: true });
  });

  it("returns nothing for an empty feed or a quiet range", () => {
    expect(parseIcs(emptyFeed, offsiteWeek)).toEqual([]);
    expect(parseIcs(sampleFeed, weekOf("2025-01-01T00:00:00Z", "2025-01-08T00:00:00Z"))).toEqual([]);
  });
});
