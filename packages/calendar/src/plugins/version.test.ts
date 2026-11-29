import { describe, expect, it } from "vitest";

import { calendarVersion, pluginApiVersion } from "./version";

describe("plugin versions", () => {
  it("ships the plugin view now as a minor release on API 1", () => {
    expect(calendarVersion).toBe("1.3.0");
    expect(pluginApiVersion).toBe(1);
  });
});
