import { tv } from "tailwind-variants/lite";

export const dateWidgetStyles = tv(
  {
    slots: {
      root: "flex min-h-0 flex-1 flex-col",
      heading: "flex min-w-0 items-baseline gap-1.5 text-footnote uppercase tracking-wide",
      weekday: "shrink-0 font-semibold text-brand-ink",
      month: "truncate font-medium text-muted-foreground",
      number: "flex flex-1 items-center font-semibold text-8xl leading-none tracking-tighter tabular-nums",
      footer: "truncate font-medium text-caption1 text-muted-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
