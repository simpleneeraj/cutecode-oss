import { describe, expect, it } from "vitest";

import { satisfiesRange } from "./semver";

describe("satisfiesRange", () => {
  it.each([
    ["1.0.0", ">=1.0 <2", true],
    ["2.0.0", ">=1.0 <2", false],
    ["1.4.2", "^1.2.0", true],
    ["2.0.0", "^1.2.0", false],
    ["0.2.5", "^0.2.1", true],
    ["0.3.0", "^0.2.1", false],
    ["1.2.9", "~1.2.3", true],
    ["1.3.0", "~1.2.3", false],
    ["1.9.0", "1.x", true],
    ["3.0.0", "1.x || 3", true],
    ["1.0.0", "=1.0.0", true],
    ["1.0.1", ">1.0.0", true],
    ["1.0.0", "*", true],
    ["1.0.0", "nonsense", false],
    ["bad", ">=1", false],
  ])("%s in %s is %s", (version, range, expected) => {
    expect(satisfiesRange(version, range)).toBe(expected);
  });
});
