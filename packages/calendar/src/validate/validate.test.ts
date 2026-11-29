import { describe, expect, expectTypeOf, it } from "vitest";

import {
  array,
  boolean,
  defineSchema,
  failed,
  fieldErrors,
  guard,
  messageOf,
  object,
  oneOf,
  optional,
  passed,
  record,
  text,
  validateCopy,
} from ".";
import type { InferOutput } from ".";

enum Size {
  Small = "small",
  Large = "large",
}

const isCallback = (value: unknown): value is () => void => typeof value === "function";

function validated(schema: { "~standard": { validate: (value: unknown) => unknown } }, value: unknown) {
  return schema["~standard"].validate(value);
}

describe("text", () => {
  const title = text({ trim: true, min: { length: 1, message: "Add a title" }, max: { length: 200, message: "Too long" } });

  it("trims before checking the length", () => {
    expect(validated(title, "")).toEqual({ issues: [{ message: "Add a title", path: undefined }] });
    expect(validated(title, "   ")).toEqual({ issues: [{ message: "Add a title", path: undefined }] });
    expect(validated(title, "  Lunch ")).toEqual({ value: "Lunch" });
  });

  it("allows the limit and stops one past it", () => {
    expect(validated(title, "a".repeat(200))).toEqual({ value: "a".repeat(200) });
    expect(validated(title, "a".repeat(201))).toEqual({ issues: [{ message: "Too long", path: undefined }] });
  });

  it("fails a value that is not a string", () => {
    expect(validated(text(), 4)).toEqual({ issues: [{ message: validateCopy.invalid, path: undefined }] });
  });

  it("passes plain date strings through", () => {
    expect(validated(text(), "2026-11-28")).toEqual({ value: "2026-11-28" });
  });
});

describe("choices", () => {
  it("accepts only enum members", () => {
    expect(validated(oneOf(Size), Size.Large)).toEqual({ value: Size.Large });
    expect(validated(oneOf(Size), "medium")).toHaveProperty("issues");
  });

  it("lets an optional value be missing but not wrong", () => {
    const schema = object({ name: optional(text()) });
    expect(validated(schema, {})).toEqual({ value: {} });
    expect(validated(schema, { name: undefined })).toEqual({ value: {} });
    expect(validated(schema, { name: 3 })).toEqual({ issues: [{ message: validateCopy.invalid, path: ["name"] }] });
  });

  it("guards a value with a predicate", () => {
    const schema = guard(isCallback, validateCopy.invalid);
    expect(validated(schema, () => undefined)).toHaveProperty("value");
    expect(validated(schema, "call")).toHaveProperty("issues");
  });

  it("checks booleans", () => {
    expect(validated(boolean(), true)).toEqual({ value: true });
    expect(validated(boolean(), "true")).toHaveProperty("issues");
  });
});

describe("collections", () => {
  const names = array(text({ trim: true, min: { length: 1 } }), { max: { length: 50 } });

  it("limits an array and points at the bad item", () => {
    expect(validated(names, Array.from({ length: 50 }, () => "Ana"))).toHaveProperty("value");
    expect(validated(names, Array.from({ length: 51 }, () => "Ana"))).toEqual({
      issues: [{ message: validateCopy.tooLong(50), path: undefined }],
    });
    expect(validated(names, ["Ana", " "])).toEqual({ issues: [{ message: validateCopy.invalid, path: [1] }] });
    expect(validated(names, "Ana")).toHaveProperty("issues");
  });

  it("checks every record value", () => {
    expect(validated(record(text()), { room: "4B", floor: 4 })).toEqual({
      issues: [{ message: validateCopy.invalid, path: ["floor"] }],
    });
  });

  it("collects every issue with nested paths and drops unknown keys", () => {
    const schema = object({ title: text({ min: { length: 1 } }), meta: record(text()) });
    expect(validated(schema, { title: "", meta: { notes: 1 } })).toEqual({
      issues: [
        { message: validateCopy.invalid, path: ["title"] },
        { message: validateCopy.invalid, path: ["meta", "notes"] },
      ],
    });
    expect(validated(schema, { title: "a", meta: {}, extra: true })).toEqual({ value: { title: "a", meta: {} } });
  });

  it("fails when a required key has no output", () => {
    const blank = defineSchema((value) => (value === "skip" ? passed(undefined) : failed(validateCopy.invalid)));
    const schema = object({ name: blank });
    expect(validated(schema, { name: "skip" })).toEqual({ issues: [{ message: validateCopy.invalid, path: undefined }] });
  });

  it("infers optional keys", () => {
    const schema = object({ region: oneOf(Size), calendar: optional(text()) });
    expect(validated(schema, { region: Size.Small })).toEqual({ value: { region: Size.Small } });
    expectTypeOf<InferOutput<typeof schema>>().branded.toEqualTypeOf<{ region: Size; calendar?: string | undefined }>();
  });
});

describe("messages", () => {
  it("gives the first message or null", () => {
    const check = messageOf(text({ min: { length: 1, message: "Add a title" } }));
    expect(check("Lunch")).toBeNull();
    expect(check("")).toBe("Add a title");
  });

  it("keys errors by joined path and keeps the first", () => {
    const errors = fieldErrors([
      { message: "Add a title", path: ["title"] },
      { message: "Second", path: ["title"] },
      { message: "Bad note", path: ["meta", { key: "notes" }] },
    ]);
    expect(errors).toEqual({ title: "Add a title", "meta.notes": "Bad note" });
  });
});

describe("standard props", () => {
  it("names the version and vendor", () => {
    expect(text()["~standard"]).toMatchObject({ version: 1, vendor: "cutecode" });
  });
});
