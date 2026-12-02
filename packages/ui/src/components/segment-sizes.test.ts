import { expect, it } from "vitest";

import { SegmentSize, segmentSizeClassNames } from "./segment-sizes";

it("has classes for every segment size", () => {
  for (const size of Object.values(SegmentSize)) {
    expect(segmentSizeClassNames[size]).toMatch(/\bh-segment-\w+/);
  }
});

it("keeps one entry per segment size", () => {
  expect(Object.keys(segmentSizeClassNames).sort()).toEqual(Object.values(SegmentSize).sort());
});
