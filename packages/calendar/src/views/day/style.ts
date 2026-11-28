import { tv } from "tailwind-variants/lite";

export const dayViewStyles = tv(
  {
    slots: {
      root: "@container flex min-h-0 min-w-0 flex-col gap-3.5",
      surface: "glass flex min-h-0 min-w-0 overflow-clip rounded-density-overlay shadow-glass",
      main: "flex min-h-0 min-w-0 flex-1 flex-col",
      stage: "relative flex min-h-0 flex-1 flex-col",
    },
  },
  { twMerge: false },
);

export const dayStripStyles = tv(
  {
    slots: {
      root: "flex shrink-0 flex-col border-foreground/8 border-b bg-glass-solid px-2 py-2 outline-none @md:px-3",
      row: "grid grid-cols-7 gap-0.5 @md:gap-1",
      cell: "flex min-w-0",
      pill: "hit-area press relative isolate flex min-h-15 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-surface-inner outline-none transition-colors duration-fade hover:bg-foreground/4 focus-visible:shadow-focus",
      thumb: "absolute inset-0 -z-10 rounded-surface-inner bg-card shadow-thumb",
      weekday: "font-semibold text-caption2 uppercase tracking-wide",
      number: "grid size-7 place-items-center rounded-full font-semibold text-subheadline tabular-nums",
      dots: "flex h-1 items-center gap-0.5",
    },
    variants: {
      isSelected: {
        true: { weekday: "text-foreground" },
        false: { weekday: "text-muted-foreground" },
      },
      isToday: {
        true: { number: "bg-foreground text-background" },
      },
      isWeekend: {
        true: {},
      },
    },
    compoundVariants: [
      { isToday: false, isWeekend: true, isSelected: false, class: { number: "text-muted-foreground" } },
      { isToday: false, isWeekend: false, class: { number: "text-foreground" } },
      { isToday: false, isWeekend: true, isSelected: true, class: { number: "text-foreground" } },
    ],
  },
  { twMerge: false },
);

export const dayDotStyles = tv(
  {
    base: "size-1 rounded-full bg-muted-foreground",
    variants: {
      isOn: {
        true: "opacity-70",
        false: "opacity-0",
      },
    },
  },
  { twMerge: false },
);

export const dayPanelStyles = tv(
  {
    slots: {
      root: "hidden min-h-0 w-76 shrink-0 flex-col gap-5 overflow-y-auto overscroll-contain border-foreground/8 border-s p-4 @4xl:flex @6xl:w-84",
      month: "flex min-w-0 flex-col in-data-calendar-sidebar:hidden",
      section: "flex min-w-0 flex-col gap-1.5",
      head: "flex items-baseline justify-between gap-2 px-2",
      title: "font-semibold text-subheadline",
      count: "text-footnote text-muted-foreground tabular-nums",
      rows: "flex min-w-0 flex-col",
      quiet: "px-2 py-2 text-footnote text-muted-foreground",
      spotlight: "flex min-w-0 flex-col gap-2 rounded-surface bg-foreground/4 p-3.5",
      spotlightLabel: "font-semibold text-brand-ink text-caption1 uppercase tracking-wide",
    },
  },
  { twMerge: false },
);

export const dayEmptyStyles = tv(
  {
    slots: {
      root: "glass pointer-events-none absolute inset-x-4 top-28 z-20 mx-auto flex w-fit flex-col items-center gap-1 rounded-surface px-5 py-4 text-center shadow-glass",
      icon: "size-6 text-muted-foreground",
      title: "font-semibold text-subheadline",
      hint: "text-footnote text-muted-foreground",
      clickHint: "pointer-coarse:hidden",
      tapHint: "hidden pointer-coarse:inline",
    },
  },
  { twMerge: false },
);
