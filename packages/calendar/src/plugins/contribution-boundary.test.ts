import { describe, expect, it, vi } from "vitest";

import { ContributionBoundary, boundaryCopy } from "./contribution-boundary";

describe("ContributionBoundary", () => {
  it("switches to the failed state on an error", () => {
    expect(ContributionBoundary.getDerivedStateFromError()).toEqual({ hasFailed: true });
  });

  it("logs the plugin and contribution once", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const boundary = new ContributionBoundary({ pluginId: "acme.weather", label: "badge", children: null });
    boundary.componentDidCatch(new Error("broken"));
    expect(error).toHaveBeenCalledOnce();
    expect(error.mock.calls[0]?.[0]).toBe("[cutecode plugin acme.weather] badge");
    error.mockRestore();
  });

  it("names the failed contribution", () => {
    expect(boundaryCopy.failed("badge")).toBe("Plugin failed: badge");
  });
});
