import { describe, expect, it } from "vitest";

import { familyOptionsOf } from "../../calendar/settings";
import { controllableChange } from "../../calendar/use-controllable-state";
import { testZones } from "../../testing";
import { Weekday } from "../../types";
import { fallbackDateOf, plainDateOrNull, plainRangeOf } from "./use-family-input";

const zone = testZones.losAngeles;
const system = { locale: "en-US", timeZone: zone };

describe("plainDateOrNull", () => {
  it("gives the same plain date for every date input", () => {
    const inputs = [
      new Date(Date.UTC(2026, 10, 23, 17)),
      "2026-11-23T17:00:00Z",
      "2026-11-23",
      { toString: () => "2026-11-23T09:00:00-08:00[America/Los_Angeles]" },
    ];
    expect(inputs.map((input) => plainDateOrNull(input, zone))).toEqual(Array(4).fill("2026-11-23"));
  });

  it("keeps an empty value empty", () => {
    expect(plainDateOrNull(null, zone)).toBeNull();
    expect(plainDateOrNull(undefined, zone)).toBeNull();
  });

  it("does not report a change for equal normalized dates", () => {
    const current = plainDateOrNull(new Date(Date.UTC(2026, 10, 23, 17)), zone);
    const next = plainDateOrNull("2026-11-23", zone);
    expect(controllableChange(true, current, next)).toEqual({ shouldStore: false, shouldNotify: false });
  });
});

describe("plainRangeOf", () => {
  it("normalizes both ends and keeps a missing end missing", () => {
    expect(plainRangeOf({ start: "2026-11-20T10:00:00-08:00", end: "2026-11-23" }, zone)).toEqual({
      start: "2026-11-20",
      end: "2026-11-23",
    });
    expect(plainRangeOf({ start: "2026-11-20" }, zone)).toEqual({ start: "2026-11-20", end: undefined });
    expect(plainRangeOf(null, zone)).toBeNull();
  });
});

describe("familyOptionsOf", () => {
  it("maps a week start index to a weekday", () => {
    expect(familyOptionsOf({ weekStartsOn: 0 }, system).weekStartsOn).toBe(Weekday.Sunday);
    expect(familyOptionsOf({ weekStartsOn: 6 }, system).weekStartsOn).toBe(Weekday.Saturday);
    expect(familyOptionsOf({}, system).weekStartsOn).toBeUndefined();
  });

  it("turns now into an ISO string and keeps the zone settings", () => {
    const options = familyOptionsOf({ now: new Date(Date.UTC(2026, 10, 18, 17, 20)) }, system);
    expect(options).toEqual({ ...system, weekStartsOn: undefined, now: "2026-11-18T17:20:00.000Z" });
  });

  it("turns a plain-date now into the start of that day", () => {
    expect(familyOptionsOf({ now: "2026-11-18" }, system).now).toBe("2026-11-18T00:00");
  });
});

describe("fallbackDateOf", () => {
  it("opens on the pinned now when it is set", () => {
    expect(fallbackDateOf("2026-11-18T09:40", zone)).toBe("2026-11-18");
    expect(fallbackDateOf("2026-11-18", zone)).toBe("2026-11-18");
  });
});
