import { defineSchema, failed, passed, validateCopy, type Schema } from "./schema";

export type LengthRule = {
  length: number;
  message?: string;
};

export type TextRules = {
  trim?: boolean;
  min?: LengthRule;
  max?: LengthRule;
};

export function text(rules: TextRules = {}): Schema<string> {
  const { trim = false, min, max } = rules;
  return defineSchema((value) => {
    if (typeof value !== "string") {
      return failed(validateCopy.invalid);
    }
    const output = trim ? value.trim() : value;
    const isTooShort = min !== undefined && output.length < min.length;
    if (isTooShort) {
      return failed(min.message ?? validateCopy.invalid);
    }
    const isTooLong = max !== undefined && output.length > max.length;
    if (isTooLong) {
      return failed(max.message ?? validateCopy.tooLong(max.length));
    }
    return passed(output);
  });
}
