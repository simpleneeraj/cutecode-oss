import type { StandardIssue } from "../plugins/standard-schema";
import type { IssuePath, Schema } from "./schema";

function pathKey(path: IssuePath): string {
  return path.map((segment) => String(typeof segment === "object" ? segment.key : segment)).join(".");
}

export function messageOf(schema: Schema<unknown>): (value: unknown) => string | null {
  return (value) => schema["~standard"].validate(value).issues?.[0]?.message ?? null;
}

export function fieldErrors(issues: readonly StandardIssue[]): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = pathKey(issue.path ?? []);
    errors[key] ??= issue.message;
  }
  return errors;
}
