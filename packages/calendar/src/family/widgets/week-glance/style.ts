import { tv } from "tailwind-variants/lite";

export const weekGlanceStyles = tv(
  {
    slots: {
      root: "flex min-h-0 flex-1 flex-col gap-2",
      head: "flex min-w-0 items-baseline justify-between gap-2",
      titles: "flex min-w-0 items-baseline gap-1.5",
      title: "shrink-0 font-semibold text-subheadline",
      range: "truncate text-footnote text-muted-foreground tabular-nums",
      total: "shrink-0 font-semibold text-brand-ink text-caption1 tabular-nums",
      days: "grid flex-1 grid-cols-7",
      weekday: "font-semibold text-caption2 text-muted-foreground leading-4",
      dots: "flex h-1.5 gap-0.5",
    },
  },
  { twMerge: false },
);

export const weekDayStyles = tv(
  {
    slots: {
      root: "flex min-w-0 flex-col items-center gap-1",
      number: "grid size-8 place-items-center rounded-full font-semibold text-footnote tabular-nums",
    },
    variants: {
      past: {
        true: { root: "opacity-50" },
      },
      today: {
        true: { number: "bg-brand text-on-fill" },
      },
    },
  },
  { twMerge: false },
);

export const densityDotStyles = tv(
  {
    base: "size-1.5 rounded-full bg-foreground/10",
    variants: {
      filled: {
        true: "bg-foreground/60",
      },
      today: {
        true: "",
      },
    },
    compoundVariants: [{ filled: true, today: true, class: "bg-brand" }],
  },
  { twMerge: false },
);
