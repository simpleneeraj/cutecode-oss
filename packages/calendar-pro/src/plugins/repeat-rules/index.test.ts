import { PluginCapability } from "@cutecode/calendar/plugins";
import { createTestContext } from "@cutecode/calendar/testing";
import { Frequency } from "@cutecode/calendar/types";
import { describe, expect, it } from "vitest";

import { applyRecurringChange, expandRecurrences } from "../../recurrence";
import { expandRecurrences as exported, repeatRules } from "./index";

describe("repeat rules plugin", () => {
  it("plugs expansion, change rules and the repeat field into the engine", async () => {
    const { engine } = repeatRules().contributes;
    expect(engine?.expand).toBe(expandRecurrences);
    expect(engine?.applyChange).toBe(applyRecurringChange);
    expect(engine?.rule?.parse("FREQ=DAILY")?.frequency).toBe(Frequency.Daily);
    expect(engine?.rule?.format({ frequency: Frequency.Daily, interval: 1 })).toBe("RRULE:FREQ=DAILY;INTERVAL=1");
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

  it("re-exports the expander and gives the context write helpers", () => {
    expect(exported).toBe(expandRecurrences);
    const { context } = createTestContext(repeatRules());
    expect(context.pluginId).toBe("cutecode.repeat-rules");
    expect(context.events?.update).toBeTypeOf("function");
  });
});
