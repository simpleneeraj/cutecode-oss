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

it("is importable from the package", async () => {
  const published = await import("@cutecode/ui/components/segment-sizes");
  expect(published.SegmentSize).toEqual(SegmentSize);
});

it("publishes hooks from the package", async () => {
  const hook = await import("@cutecode/ui/hooks/use-sidebar-shortcut");
  expect(Object.keys(hook).length).toBeGreaterThan(0);
});
