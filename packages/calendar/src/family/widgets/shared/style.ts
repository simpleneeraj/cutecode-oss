import { tv } from "tailwind-variants/lite";

import { WidgetSize } from "./props";

export const widgetCardStyles = tv(
  {
    base: "relative flex min-w-0 max-w-full flex-col gap-2 rounded-surface p-3.5 text-foreground edge",
    variants: {
      size: {
        [WidgetSize.Small]: "shadow-raised glass aspect-square w-42.5 overflow-hidden",
        [WidgetSize.Medium]: "shadow-raised glass h-42.5 w-91 overflow-hidden",
        [WidgetSize.Notch]: "mt-6.5 h-42.5 w-91 rounded-se-none bg-card drop-shadow-lg",
        [WidgetSize.Large]: "shadow-raised glass h-95.5 w-91 overflow-hidden",
        [WidgetSize.Wide]: "shadow-raised glass h-91 w-188 overflow-hidden",
      },
    },
  },
  { twMerge: false },
);

export const widgetLineStyles = tv(
  {
    slots: {
      root: "flex min-w-0 gap-2 text-footnote",
      bar: "w-0.75 shrink-0 self-stretch rounded-full",
      text: "flex min-w-0 flex-col",
      title: "truncate font-semibold",
      detail: "truncate text-muted-foreground tabular-nums",
    },
  },
  { twMerge: false },
);

export const widgetDateStyles = tv(
  {
    slots: {
      root: "flex flex-col",
      weekday: "font-semibold text-brand-ink text-footnote uppercase tracking-wide",
      number: "font-semibold text-5xl leading-none tracking-tighter tabular-nums",
    },
  },
  { twMerge: false },
);

export const widgetPlaceholderStyles = tv(
  {
    slots: {
      root: "flex flex-1 flex-col gap-2",
      label: "h-3 w-1/2 rounded-chip bg-foreground/7",
      number: "h-10 w-11 rounded-chip bg-foreground/7",
      line: "h-7.5 w-full rounded-chip bg-foreground/7 last:w-4/5",
      spoken: "sr-only",
    },
  },
  { twMerge: false },
);

export const widgetExampleStyles = tv(
  {
    slots: {
      root: "flex min-w-0 flex-col gap-4 p-4",
      stage: "flex min-w-0 flex-wrap items-start justify-center gap-4",
    },
  },
  { twMerge: false },
);
