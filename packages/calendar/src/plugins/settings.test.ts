import { describe, expect, it } from "vitest";

import { object, oneOf, text } from "../validate";
import { settingsCopy, validateSettings } from "./settings";
import type { StandardSchemaV1 } from "./standard-schema";

const unitSchema = object({ unit: oneOf({ celsius: "celsius", fahrenheit: "fahrenheit" }), label: text() });

const handWritten: StandardSchemaV1<unknown, { name: string }> = {
  "~standard": {
    version: 1,
    vendor: "test",
    validate: (value) =>
      typeof value === "object" && value !== null && "name" in value && typeof value.name === "string"
        ? { value: { name: value.name } }
        : { issues: [{ message: "name is required" }] },
  },
};

const asyncSchema: StandardSchemaV1<unknown, { name: string }> = {
  "~standard": { version: 1, vendor: "test", validate: async () => ({ value: { name: "late" } }) },
};

describe("validateSettings", () => {
  it("merges defaults under the given options", () => {
    const result = validateSettings(unitSchema, { unit: "celsius", label: "home" }, { label: "work" });
    expect(result).toEqual({ value: { unit: "celsius", label: "work" }, issues: [] });
  });

  it("falls back to defaults and keeps the issues when invalid", () => {
    const result = validateSettings(unitSchema, { unit: "celsius", label: "home" }, { unit: "kelvin" });
    expect(result.value).toEqual({ unit: "celsius", label: "home" });
    expect(result.issues.length).toBeGreaterThan(0);
  });

  it("accepts a hand-written Standard Schema", () => {
    expect(validateSettings(handWritten, { name: "a" }, { name: "b" }).value).toEqual({ name: "b" });
    expect(validateSettings(handWritten, { name: "a" }, { name: 3 }).issues[0]?.message).toBe("name is required");
  });

  it("uses defaults for an async schema", () => {
    const result = validateSettings(asyncSchema, { name: "now" }, {});
    expect(result.value).toEqual({ name: "now" });
    expect(result.issues[0]?.message).toBe(settingsCopy.asyncSchema);
  });

  it("uses defaults when no options are given", () => {
    expect(validateSettings(unitSchema, { unit: "fahrenheit", label: "home" }, undefined).value).toEqual({ unit: "fahrenheit", label: "home" });
  });
});
