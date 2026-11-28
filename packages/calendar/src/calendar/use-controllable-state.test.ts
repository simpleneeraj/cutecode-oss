import { describe, expect, it } from "vitest";

import { controllableChange } from "./use-controllable-state";

describe("controllableChange", () => {
  it("stores and notifies when uncontrolled", () => {
    expect(controllableChange(false, "week", "month")).toEqual({ shouldStore: true, shouldNotify: true });
  });

  it("only notifies when controlled", () => {
    expect(controllableChange(true, "week", "month")).toEqual({ shouldStore: false, shouldNotify: true });
  });

  it("does nothing when the value is the same", () => {
    expect(controllableChange(false, "week", "week")).toEqual({ shouldStore: false, shouldNotify: false });
  });
});
