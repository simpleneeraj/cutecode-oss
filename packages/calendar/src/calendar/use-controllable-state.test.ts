import { describe, expect, it } from "vitest";

import { controllableChange, needsAdopting } from "./use-controllable-state";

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

describe("needsAdopting", () => {
  it("adopts a new controlled value so releasing control keeps it", () => {
    expect(needsAdopting("month", "week")).toBe(true);
    expect(needsAdopting("week", "week")).toBe(false);
    expect(needsAdopting(undefined, "week")).toBe(false);
  });

  it("never adopts objects that are rebuilt on every render", () => {
    expect(needsAdopting({ start: "2026-11-23" }, { start: "2026-11-23" })).toBe(false);
  });
});
