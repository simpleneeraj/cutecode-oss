import { describe, expect, it } from "vitest";

import { daysRange, viewRange } from "../range";
import { makeSettings } from "../testing";
import { ViewKind } from "../types";
import { RangeRuleKind, isPluginViewKey, pluginViewKeyOf, ruleRange, ruleStep } from "./view-key";

const settings = makeSettings();

describe("plugin view keys", () => {
  it("builds and recognises plugin keys", () => {
    expect(pluginViewKeyOf("acme.gantt", "chart")).toBe("plugin:acme.gantt/chart");
    expect(isPluginViewKey("plugin:acme.gantt/chart")).toBe(true);
    expect(isPluginViewKey(ViewKind.Week)).toBe(false);
  });

  it("maps range rules onto the built-in ranges", () => {
    expect(ruleRange({ kind: RangeRuleKind.View, view: ViewKind.Month }, "2026-11-18", settings)).toEqual(
      viewRange(ViewKind.Month, "2026-11-18", settings),
    );
    expect(ruleRange({ kind: RangeRuleKind.Days, days: 3 }, "2026-11-18", settings)).toEqual(daysRange("2026-11-18", 3, settings));
  });

  it("steps by the rule", () => {
    expect(ruleStep({ kind: RangeRuleKind.Days, days: 3 }, "2026-11-18", 1)).toBe("2026-11-21");
    expect(ruleStep({ kind: RangeRuleKind.View, view: ViewKind.Month }, "2026-11-18", -1)).toBe("2026-10-18");
  });
});
