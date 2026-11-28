import { PluginCapability } from "@cutecode/calendar/plugins";
import { describe, expect, it } from "vitest";

import { applyRecurringChange, expandRecurrences } from "../../recurrence";
import { repeatRules } from "./index";

describe("repeat rules plugin", () => {
  it("plugs expansion, change rules and the repeat field into the engine", async () => {
    const { engine } = repeatRules().contributes;
    expect(engine?.expand).toBe(expandRecurrences);
    expect(engine?.applyChange).toBe(applyRecurringChange);
    const field = await engine?.repeatField?.();
    expect(field?.default).toBeTypeOf("function");
  });

  it("declares engine, editor and write capabilities", () => {
    expect(repeatRules().manifest.capabilities).toEqual([
      PluginCapability.Engine,
      PluginCapability.UiEditor,
      PluginCapability.EventsWrite,
    ]);
  });
});
