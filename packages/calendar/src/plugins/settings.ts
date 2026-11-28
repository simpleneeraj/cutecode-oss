import type { StandardIssue, StandardSchemaV1 } from "./standard-schema";

export type SettingsResult<Output> = {
  value: Output;
  issues: readonly StandardIssue[];
};

export const settingsCopy = {
  asyncSchema: "Settings schemas must validate synchronously. The defaults are used instead.",
};

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergedInput(defaults: unknown, input: unknown): unknown {
  if (isRecord(defaults) && isRecord(input)) {
    return { ...defaults, ...input };
  }
  return input ?? defaults;
}

export function validateSettings<Output>(
  schema: StandardSchemaV1<unknown, Output>,
  defaults: Output,
  input: unknown,
): SettingsResult<Output> {
  const result = schema["~standard"].validate(mergedInput(defaults, input));
  if (result instanceof Promise) {
    result.catch(() => undefined);
    return { value: defaults, issues: [{ message: settingsCopy.asyncSchema }] };
  }
  if (result.issues !== undefined) {
    return { value: defaults, issues: result.issues };
  }
  return { value: result.value, issues: [] };
}
