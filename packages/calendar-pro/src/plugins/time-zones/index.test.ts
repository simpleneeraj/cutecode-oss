import { PluginCapability, ToolbarPlacement } from "@cutecode/calendar/plugins";
import { describe, expect, it } from "vitest";

import { timeZones } from "./index";

describe("time zones plugin", () => {
  it("adds the second zone column through the engine", () => {
    const plugin = timeZones({ secondaryTimeZone: "America/Los_Angeles" });
    expect(plugin.contributes.engine?.secondaryZone?.timeZone).toBe("America/Los_Angeles");
    expect(plugin.manifest.capabilities).toEqual([PluginCapability.UiToolbar, PluginCapability.Engine]);
  });

  it("puts the banner below the toolbar unless turned off", () => {
    expect(timeZones().contributes.toolbar?.[0]?.placement).toBe(ToolbarPlacement.Below);
    expect(timeZones({ showBanner: false }).contributes.toolbar).toBeUndefined();
    expect(timeZones().contributes.engine).toBeUndefined();
  });

  it("validates settings", () => {
    const onTimeZoneChange = () => undefined;
    expect(timeZones({ onTimeZoneChange }).settings).toMatchObject({ showBanner: true, onTimeZoneChange });
  });
});
