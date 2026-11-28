import { describe, expect, it } from "vitest";
import * as z from "zod/mini";

import { settingsCopy, validateSettings } from "./settings";
import type { StandardSchemaV1 } from "./standard-schema";

const zodSchema = z.object({ unit: z.enum(["celsius", "fahrenheit"]), days: z.number() });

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
    const result = validateSettings(zodSchema, { unit: "celsius", days: 3 }, { days: 5 });
    expect(result).toEqual({ value: { unit: "celsius", days: 5 }, issues: [] });
  });

  it("falls back to defaults and keeps the issues when invalid", () => {
    const result = validateSettings(zodSchema, { unit: "celsius", days: 3 }, { unit: "kelvin" });
    expect(result.value).toEqual({ unit: "celsius", days: 3 });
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
    expect(validateSettings(zodSchema, { unit: "fahrenheit", days: 1 }, undefined).value).toEqual({ unit: "fahrenheit", days: 1 });
  });
});
