import { describe, expect, it } from "vitest";

import { DrawerPosition, drawerPositions, DrawerVariant, readDrawerPopupClassName } from "./drawer";
import { readDrawerViewportClassName } from "./drawer-classes";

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
    expect(classSet(readDrawerPopupClassName(DrawerPosition.Bottom, DrawerVariant.Default))).toEqual(
      classSet(bottomBeforePosition.popup),
    );
  });

  it("slides the left drawer in from the start edge and swipes it left", () => {
    const left = drawerPositions[DrawerPosition.Left];
    expect(left.swipeDirection).toBe("left");
    expect(left.rtlSwipeDirection).toBe("right");
    expect(left.popup).toContain("translate-x-(--drawer-swipe-movement-x)");
    expect(left.popup).toContain("ltr:data-starting-style:-translate-x-full");
    expect(left.popup).toContain("rtl:data-starting-style:translate-x-full");
  });

  it("keeps the left drawer that Sidebar uses on phones", () => {
    const left = readDrawerPopupClassName(DrawerPosition.Left, DrawerVariant.Default);
    expect(left).toContain("rounded-e-density-overlay");
    expect(left).toContain("pt-safe-compact");
    expect(left).toContain("pb-safe-inset");
  });

  it("slides the top drawer down from the top edge and swipes it up", () => {
    const top = drawerPositions[DrawerPosition.Top];
    const popup = readDrawerPopupClassName(DrawerPosition.Top, DrawerVariant.Default);
    expect(top.swipeDirection).toBe("up");
    expect(top.rtlSwipeDirection).toBe("up");
    expect(popup).toContain("data-starting-style:-translate-y-full");
    expect(popup).toContain("rounded-b-density-overlay");
    expect(popup).not.toContain("pb-safe-inset");
  });

  it("slides the right drawer in from the end edge and swipes it toward that edge", () => {
    const right = drawerPositions[DrawerPosition.Right];
    expect(right.swipeDirection).toBe("right");
    expect(right.rtlSwipeDirection).toBe("left");
    expect(right.popup).toContain("ltr:data-starting-style:translate-x-full");
    expect(right.popup).toContain("rtl:data-starting-style:-translate-x-full");
  });

  it("drops the radius on the straight variant and nests it on the inset variant", () => {
    Object.values(DrawerPosition).forEach((position) => {
      expect(readDrawerPopupClassName(position, DrawerVariant.Straight)).not.toMatch(/\brounded-/);
      expect(readDrawerPopupClassName(position, DrawerVariant.Inset)).toContain("rounded-density-overlay-inner");
    });
  });

  it("slides the inset drawer past its inset so no sliver stays on screen", () => {
    expect(readDrawerViewportClassName(DrawerPosition.Bottom, DrawerVariant.Inset)).toContain("p-(--drawer-inset)");
    const bottom = readDrawerPopupClassName(DrawerPosition.Bottom, DrawerVariant.Inset);
    expect(bottom).toContain("data-starting-style:translate-y-[calc(100%+var(--drawer-inset))]");
    expect(bottom).toContain("data-ending-style:translate-y-[calc(100%+var(--drawer-inset))]");
    expect(bottom).not.toContain("data-starting-style:translate-y-full");
    const left = readDrawerPopupClassName(DrawerPosition.Left, DrawerVariant.Inset);
    expect(left).toContain("ltr:data-starting-style:-translate-x-[calc(100%+var(--drawer-inset))]");
    expect(left).not.toContain("ltr:data-starting-style:-translate-x-full");
    expect(readDrawerPopupClassName(DrawerPosition.Bottom, DrawerVariant.Default)).not.toContain("--drawer-inset");
  });

  it("shows the bar only on the top and bottom drawers", () => {
    const withBar = Object.values(DrawerPosition).filter((position) => drawerPositions[position].hasBar);
    expect(withBar).toEqual([DrawerPosition.Bottom, DrawerPosition.Top]);
  });
});
