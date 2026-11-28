import { PluginCapability, ToolbarPlacement } from "@cutecode/calendar/plugins";
import { createTestContext } from "@cutecode/calendar/testing";
import { describe, expect, it } from "vitest";

import { timeZones, timeZonesPluginId, timeZonesSettingsSchema } from "./index";

describe("time zones plugin", () => {
  it("adds the second zone column through the engine", () => {
    const plugin = timeZones({ secondaryTimeZone: "America/Los_Angeles" });
    expect(plugin.contributes.engine?.secondaryZone?.timeZone).toBe("America/Los_Angeles");
    expect(plugin.manifest.capabilities).toEqual([PluginCapability.UiToolbar, PluginCapability.Engine]);
  });

  it("builds a column for the calendar secondaryTimeZone prop", () => {
    expect(timeZones().contributes.engine?.secondaryZoneOf?.("Asia/Kolkata").timeZone).toBe("Asia/Kolkata");
  });

  it("puts the banner below the toolbar unless turned off", () => {
    expect(timeZones().contributes.toolbar?.[0]?.placement).toBe(ToolbarPlacement.Below);
    expect(timeZones({ showBanner: false }).contributes.toolbar).toBeUndefined();
    expect(timeZones().contributes.engine?.secondaryZone).toBeUndefined();
  });

  it("validates settings and hands them to the context", () => {
    const onTimeZoneChange = () => undefined;
    const plugin = timeZones({ onTimeZoneChange });
    expect(plugin.settings).toMatchObject({ showBanner: true, onTimeZoneChange });
    const { context } = createTestContext(plugin);
    expect(context.pluginId).toBe(timeZonesPluginId);
    expect(context.settings.onTimeZoneChange).toBe(onTimeZoneChange);
  });

  it("passes zone names and rejects a zone that is not text or a change that is not a function", () => {
    const validate = timeZonesSettingsSchema["~standard"].validate;
    expect(validate({ secondaryTimeZone: "Asia/Kolkata", showBanner: true })).toEqual({
      value: { secondaryTimeZone: "Asia/Kolkata", showBanner: true },
    });
    expect(validate({ secondaryTimeZone: 5, showBanner: true }).issues?.[0]?.path).toEqual(["secondaryTimeZone"]);
    expect(validate({ showBanner: true, onTimeZoneChange: "Asia/Kolkata" }).issues?.[0]?.path).toEqual(["onTimeZoneChange"]);
  });
});
