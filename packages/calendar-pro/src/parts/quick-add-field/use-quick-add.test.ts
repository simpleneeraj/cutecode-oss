import { describe, expect, it } from "vitest";

import { quickAddLimits } from "./hint";
import { isTextValid } from "./use-quick-add";

describe("isTextValid", () => {
  it("allows text up to the limit", () => {
    expect(isTextValid("a".repeat(quickAddLimits.text))).toBe(true);
    expect(isTextValid("a".repeat(quickAddLimits.text + 1))).toBe(false);
  });
});
