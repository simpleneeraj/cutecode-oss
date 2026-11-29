import { isRecord } from "../plugins/settings";
import type { InferOutput, StandardIssue } from "../plugins/standard-schema";
import { defineSchema, failed, passed, prefixed, validateCopy, type Schema } from "./schema";
import type { LengthRule } from "./text";

type Shape = Record<string, Schema<unknown>>;

type OptionalKeys<S extends Shape> = { [Key in keyof S]: undefined extends InferOutput<S[Key]> ? Key : never }[keyof S];

type Simplify<Value> = { [Key in keyof Value]: Value[Key] } & {};

export type ObjectOutput<S extends Shape> = Simplify<
  { [Key in Exclude<keyof S, OptionalKeys<S>>]: InferOutput<S[Key]> } & {
    [Key in OptionalKeys<S>]?: InferOutput<S[Key]>;
  }
>;

export type ObjectSchema<S extends Shape> = Schema<ObjectOutput<S>> & {
  readonly shape: S;
};

export function array<Output>(item: Schema<Output>, rules: { max?: LengthRule } = {}): Schema<Output[]> {
  const { max } = rules;
  return defineSchema((value) => {
    if (!Array.isArray(value)) {
      return failed(validateCopy.invalid);
    }
    const isTooLong = max !== undefined && value.length > max.length;
    if (isTooLong) {
      return failed(max.message ?? validateCopy.tooLong(max.length));
    }
    const output: Output[] = [];
    const issues: StandardIssue[] = [];
    value.forEach((entry, index) => {
      const result = item["~standard"].validate(entry);
      if (result.issues === undefined) {
        output.push(result.value);
        return;
      }
      issues.push(...prefixed(result.issues, index));
    });
    return issues.length === 0 ? passed(output) : { issues };
  });
}

export function record<Output>(item: Schema<Output>): Schema<Record<string, Output>> {
  return defineSchema((value) => {
    if (!isRecord(value)) {
      return failed(validateCopy.invalid);
    }
    const output: Record<string, Output> = {};
    const issues: StandardIssue[] = [];
    for (const [key, entry] of Object.entries(value)) {
      const result = item["~standard"].validate(entry);
      if (result.issues === undefined) {
        output[key] = result.value;
        continue;
      }
      issues.push(...prefixed(result.issues, key));
    }
    return issues.length === 0 ? passed(output) : { issues };
  });
}

function requiredKeysOf(shape: Shape): string[] {
  return Object.entries(shape)
    .filter(([, entry]) => entry["~standard"].validate(undefined).issues !== undefined)
    .map(([key]) => key);
}

export function object<S extends Shape>(shape: S): ObjectSchema<S> {
  const requiredKeys = requiredKeysOf(shape);
  const isComplete = (output: Record<string, unknown>): output is ObjectOutput<S> =>
    requiredKeys.every((key) => key in output);
  const schema = defineSchema<ObjectOutput<S>>((value) => {
    if (!isRecord(value)) {
      return failed(validateCopy.invalid);
    }
    const output: Record<string, unknown> = {};
    const issues: StandardIssue[] = [];
    for (const [key, entry] of Object.entries(shape)) {
      const result = entry["~standard"].validate(value[key]);
      if (result.issues !== undefined) {
        issues.push(...prefixed(result.issues, key));
        continue;
      }
      if (result.value !== undefined) {
        output[key] = result.value;
      }
    }
    if (issues.length > 0) {
      return { issues };
    }
    return isComplete(output) ? passed(output) : failed(validateCopy.invalid);
  });
  return { ...schema, shape };
}
