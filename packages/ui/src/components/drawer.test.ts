import { describe, expect, it } from "vitest";

import { DrawerPosition, drawerPositions } from "./drawer";

const bottomBeforePosition = {
  viewport: "fixed inset-0 z-50 grid touch-none grid-rows-end pt-safe",
  popup:
    "relative row-start-2 flex max-h-full min-h-0 w-full min-w-0 translate-y-(--drawer-swipe-movement-y) touch-none flex-col rounded-t-density-overlay edge bg-popover pt-2 pb-safe-inset text-popover-foreground shadow-raised transition-transform duration-drawer ease-drawer will-change-transform outline-none squircle data-ending-style:translate-y-full data-ending-style:duration-drawer-swipe data-starting-style:translate-y-full data-swiping:select-none motion-reduce:transition-none",
};

function classSet(classNames: string) {
  return new Set(classNames.split(" "));
}

describe("Drawer position", () => {
  it("keeps the bottom drawer exactly as it was before positions", () => {
    const bottom = drawerPositions[DrawerPosition.Bottom];
    expect(bottom.swipeDirection).toBe("down");
    expect(bottom.rtlSwipeDirection).toBe("down");
    expect(classSet(bottom.viewport)).toEqual(classSet(bottomBeforePosition.viewport));
    expect(classSet(bottom.popup)).toEqual(classSet(bottomBeforePosition.popup));
  });

  it("slides the left drawer in from the start edge and swipes it left", () => {
    const left = drawerPositions[DrawerPosition.Left];
    expect(left.swipeDirection).toBe("left");
    expect(left.rtlSwipeDirection).toBe("right");
    expect(left.popup).toContain("translate-x-(--drawer-swipe-movement-x)");
    expect(left.popup).toContain("ltr:data-starting-style:-translate-x-full");
    expect(left.popup).toContain("rtl:data-starting-style:translate-x-full");
  });
});
