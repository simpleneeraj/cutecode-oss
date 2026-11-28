import type { StandardFailure, StandardIssue, StandardProps, StandardResult } from "../plugins/standard-schema";

export type Schema<Output> = {
  readonly "~standard": Omit<StandardProps<unknown, Output>, "validate"> & {
    readonly validate: (value: unknown) => StandardResult<Output>;
  };
};

export type IssuePath = NonNullable<StandardIssue["path"]>;

export const validateCopy = {
  invalid: "Invalid input",
  tooLong: (limit: number) => `Use at most ${limit}`,
};

export function defineSchema<Output>(run: (value: unknown) => StandardResult<Output>): Schema<Output> {
  return { "~standard": { version: 1, vendor: "cutecode", validate: run } };
}

export function passed<Output>(value: Output): StandardResult<Output> {
  return { value };
}

export function failed(message: string, path?: IssuePath): StandardFailure {
  return { issues: [{ message, path }] };
}

export function prefixed(issues: readonly StandardIssue[], key: PropertyKey): StandardIssue[] {
  return issues.map((issue) => ({ message: issue.message, path: [key, ...(issue.path ?? [])] }));
}
