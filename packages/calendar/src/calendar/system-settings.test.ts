import { describe, expect, it } from "vitest";

import { cachedSystemSettings, serverSettings } from "./system-settings";

describe("system settings snapshots", () => {
  it("returns the same client snapshot every time", () => {
    expect(cachedSystemSettings()).toBe(cachedSystemSettings());
  });

  it("renders the server with fixed defaults", () => {
    expect(serverSettings).toEqual({ locale: "en-US", timeZone: "UTC" });
  });
});
