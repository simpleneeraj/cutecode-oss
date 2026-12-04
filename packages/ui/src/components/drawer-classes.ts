import type { Drawer as DrawerPrimitive } from "@base-ui/react/drawer";

import { cn } from "../lib/cn";

enum DrawerPosition {
  Bottom = "bottom",
  Top = "top",
  Left = "left",
  Right = "right",
}

enum DrawerVariant {
  Default = "default",
  Straight = "straight",
  Inset = "inset",
}

type DrawerSwipeDirection = NonNullable<DrawerPrimitive.Root.Props["swipeDirection"]>;

type DrawerPositionDetails = {
  swipeDirection: DrawerSwipeDirection;
  rtlSwipeDirection: DrawerSwipeDirection;
  viewport: string;
  popup: string;
  radius: string;
  swipeArea: string;
  bar: string;
  hasBar: boolean;
  insetOffscreen: string;
};

const drawerBaseClassNames = {
  viewport: "fixed inset-0 z-50 touch-none",
  popup:
    "relative flex max-h-full min-h-0 min-w-0 touch-none flex-col edge bg-popover text-popover-foreground shadow-raised transition-transform duration-drawer ease-drawer will-change-transform outline-none squircle data-ending-style:duration-drawer-swipe data-swiping:select-none motion-reduce:transition-none",
};

const drawerPositions: Record<DrawerPosition, DrawerPositionDetails> = {
  [DrawerPosition.Bottom]: {
    swipeDirection: "down",
    rtlSwipeDirection: "down",
    viewport: `${drawerBaseClassNames.viewport} grid grid-rows-end pt-safe`,
    popup: `${drawerBaseClassNames.popup} row-start-2 w-full translate-y-(--drawer-swipe-movement-y) pt-2 pb-safe-inset data-ending-style:translate-y-full data-starting-style:translate-y-full`,
    radius: "rounded-t-density-overlay",
    swipeArea: "inset-x-0 bottom-0 h-8",
    bar: "inset-x-0 top-3 mx-auto h-1 w-12",
    hasBar: true,
    insetOffscreen:
      "data-ending-style:translate-y-[calc(100%+var(--drawer-inset))] data-starting-style:translate-y-[calc(100%+var(--drawer-inset))]",
  },
  [DrawerPosition.Top]: {
    swipeDirection: "up",
    rtlSwipeDirection: "up",
    viewport: `${drawerBaseClassNames.viewport} grid grid-rows-start pb-safe`,
    popup: `${drawerBaseClassNames.popup} row-start-1 w-full translate-y-(--drawer-swipe-movement-y) pt-safe-compact pb-2 data-ending-style:-translate-y-full data-starting-style:-translate-y-full`,
    radius: "rounded-b-density-overlay",
    swipeArea: "inset-x-0 top-0 h-8",
    bar: "inset-x-0 bottom-3 mx-auto h-1 w-12",
    hasBar: true,
    insetOffscreen:
      "data-ending-style:-translate-y-[calc(100%+var(--drawer-inset))] data-starting-style:-translate-y-[calc(100%+var(--drawer-inset))]",
  },
  [DrawerPosition.Left]: {
    swipeDirection: "left",
    rtlSwipeDirection: "right",
    viewport: `${drawerBaseClassNames.viewport} flex justify-start`,
    popup: `${drawerBaseClassNames.popup} h-full w-11/12 max-w-xs translate-x-(--drawer-swipe-movement-x) pt-safe-compact pb-safe-inset ltr:data-ending-style:-translate-x-full ltr:data-starting-style:-translate-x-full rtl:data-ending-style:translate-x-full rtl:data-starting-style:translate-x-full`,
    radius: "rounded-e-density-overlay",
    swipeArea: "inset-y-0 start-0 w-8",
    bar: "inset-y-0 end-3 my-auto h-12 w-1",
    hasBar: false,
    insetOffscreen:
      "ltr:data-ending-style:-translate-x-[calc(100%+var(--drawer-inset))] ltr:data-starting-style:-translate-x-[calc(100%+var(--drawer-inset))] rtl:data-ending-style:translate-x-[calc(100%+var(--drawer-inset))] rtl:data-starting-style:translate-x-[calc(100%+var(--drawer-inset))]",
  },
  [DrawerPosition.Right]: {
    swipeDirection: "right",
    rtlSwipeDirection: "left",
    viewport: `${drawerBaseClassNames.viewport} flex justify-end`,
    popup: `${drawerBaseClassNames.popup} h-full w-11/12 max-w-xs translate-x-(--drawer-swipe-movement-x) pt-safe-compact pb-safe-inset ltr:data-ending-style:translate-x-full ltr:data-starting-style:translate-x-full rtl:data-ending-style:-translate-x-full rtl:data-starting-style:-translate-x-full`,
    radius: "rounded-s-density-overlay",
    swipeArea: "inset-y-0 end-0 w-8",
    bar: "inset-y-0 start-3 my-auto h-12 w-1",
    hasBar: false,
    insetOffscreen:
      "ltr:data-ending-style:translate-x-[calc(100%+var(--drawer-inset))] ltr:data-starting-style:translate-x-[calc(100%+var(--drawer-inset))] rtl:data-ending-style:-translate-x-[calc(100%+var(--drawer-inset))] rtl:data-starting-style:-translate-x-[calc(100%+var(--drawer-inset))]",
  },
};

const drawerVariantClassNames: Record<
  DrawerVariant,
  { viewport: string; popup: (details: DrawerPositionDetails) => string }
> = {
  [DrawerVariant.Default]: { viewport: "", popup: (details) => details.radius },
  [DrawerVariant.Straight]: { viewport: "", popup: () => "" },
  [DrawerVariant.Inset]: {
    viewport: "p-(--drawer-inset) [--drawer-inset:--spacing(2)] sm:[--drawer-inset:--spacing(4)]",
    popup: (details) => cn("rounded-density-overlay-inner", details.insetOffscreen),
  },
};

const drawerClassNames = {
  backdrop:
    "fixed inset-0 z-50 bg-scrim opacity-drawer-swipe transition-opacity duration-drawer ease-drawer data-ending-style:opacity-0 data-ending-style:duration-drawer-swipe data-starting-style:opacity-0 data-swiping:duration-0 motion-reduce:transition-none",
  closeButton: "absolute end-2 top-2 z-1",
  bar: "absolute rounded-full bg-input/60",
  swipeArea: "fixed z-50 touch-none pointer-fine:hidden",
  header: "flex flex-col gap-2 p-6 pe-12 in-[[data-slot=drawer-popup]:has([data-slot=drawer-panel])]:pb-3 max-sm:pb-4",
  title: "font-heading text-title3 leading-none font-bold",
  description: "text-density-subheadline text-muted-foreground",
  panelScroll: "touch-auto",
  panel:
    "p-6 in-[[data-slot=drawer-popup]:has([data-slot=drawer-footer])]:pb-1 in-[[data-slot=drawer-popup]:has([data-slot=drawer-header])]:pt-1",
  footer:
    "flex flex-col-reverse gap-2 px-6 pt-4 pb-6 in-[[data-slot=drawer-popup]:has([data-slot=drawer-panel])]:pt-3 sm:flex-row sm:justify-end",
};

const drawerMenuClassNames = {
  menu: "-m-2 flex flex-col",
  row: "relative flex min-h-row w-full cursor-default items-center gap-2 rounded-item px-row-inset py-1 text-start text-density-body text-foreground outline-none select-none hit-area hover:bg-foreground/7 focus-visible:shadow-focus [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5 sm:[&_svg:not([class*='size-'])]:size-4",
  item: "data-[variant=destructive]:text-destructive-foreground [&>svg]:-mx-0.5 [&>svg:not([class*='opacity-'])]:opacity-80",
  group: "flex flex-col",
  groupLabel: "px-row-inset py-1.5 text-density-footnote font-medium text-muted-foreground",
  separator: "mx-row-inset my-1 h-px bg-border",
  triggerArrow: "ms-auto -me-0.5 text-muted-foreground rtl:-scale-x-100",
  checkItem: "ps-7 pe-4",
  switchItem: "justify-between gap-4 pe-1.5",
  indicator: "absolute start-row-inset text-foreground",
  label: "min-w-0 wrap-anywhere",
};

function readDrawerPopupClassName(position: DrawerPosition, variant: DrawerVariant) {
  const details = drawerPositions[position];
  return cn(details.popup, drawerVariantClassNames[variant].popup(details));
}

function readDrawerViewportClassName(position: DrawerPosition, variant: DrawerVariant) {
  return cn(drawerVariantClassNames[variant].viewport, drawerPositions[position].viewport);
}

export {
  DrawerPosition,
  DrawerVariant,
  drawerPositions,
  drawerClassNames,
  drawerMenuClassNames,
  readDrawerPopupClassName,
  readDrawerViewportClassName,
};
