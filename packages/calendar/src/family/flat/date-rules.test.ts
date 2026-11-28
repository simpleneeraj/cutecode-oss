import { describe, expect, it } from "vitest";

import { isDateDisabled } from "../../picker";
import { testZones } from "../../testing";
import { dateRulesOf } from "./date-rules";

const zone = testZones.losAngeles;

describe("dateRulesOf", () => {
  it("normalizes min and max to plain dates", () => {
    const rules = dateRulesOf({ min: new Date(Date.UTC(2026, 10, 18, 5)), max: "2026-11-30T12:00:00-08:00" }, zone);
    expect(rules.min).toBe("2026-11-17");
    expect(rules.max).toBe("2026-11-30");
  });

  it("maps isDateDisabled to the picker rule", () => {
    const isClosed = (date: string) => date === "2026-11-26";
    const rules = dateRulesOf({ isDateDisabled: isClosed }, zone);
    expect(isDateDisabled("2026-11-26", rules)).toBe(true);
    expect(isDateDisabled("2026-11-27", rules)).toBe(false);
  });

  it("leaves every limit open without input", () => {
    expect(dateRulesOf({}, zone)).toEqual({ min: undefined, max: undefined, isDisabled: undefined });
  });
});
