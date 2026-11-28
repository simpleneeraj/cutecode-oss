import { defineSchema, failed, passed, validateCopy, type Schema } from "./schema";

export function oneOf<const Value extends string>(values: Record<string, Value>): Schema<Value> {
  const members = Object.values(values);
  const isMember = (value: unknown): value is Value => members.some((member) => member === value);
  return defineSchema((value) => (isMember(value) ? passed(value) : failed(validateCopy.invalid)));
}

export function boolean(): Schema<boolean> {
  return defineSchema((value) => (typeof value === "boolean" ? passed(value) : failed(validateCopy.invalid)));
}

export function optional<Output>(schema: Schema<Output>): Schema<Output | undefined> {
  return defineSchema((value) => (value === undefined ? passed(undefined) : schema["~standard"].validate(value)));
}

export function guard<Output>(predicate: (value: unknown) => value is Output, message: string): Schema<Output> {
  return defineSchema((value) => (predicate(value) ? passed(value) : failed(message)));
}
