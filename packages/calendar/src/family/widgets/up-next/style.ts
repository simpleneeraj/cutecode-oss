import { tv } from "tailwind-variants/lite";

export const upNextStyles = tv(
  {
    slots: {
      body: "grid min-h-0 flex-1 grid-cols-2 gap-4",
      column: "flex min-w-0 flex-col gap-1.5",
      label: "pt-1 font-semibold text-caption2 text-muted-foreground uppercase leading-4 tracking-wide",
      note: "text-footnote text-muted-foreground leading-5",
      more: "font-semibold text-caption1 text-muted-foreground leading-5 tabular-nums",
    },
  },
  { twMerge: false },
);

export const upNextTaskStyles = tv(
  {
    slots: {
      root: "flex h-5 min-w-0 items-center gap-2 text-footnote",
      check: "size-4 shrink-0 rounded-full border-2 border-foreground/25",
      title: "truncate",
      spoken: "sr-only",
    },
  },
  { twMerge: false },
);

export const upNextEventStyles = tv(
  {
    slots: {
      root: "flex min-w-0 gap-2 rounded-chip bg-foreground/5 py-1.5 ps-1.5 pe-2",
      bar: "w-0.75 shrink-0 self-stretch rounded-full",
      text: "flex min-w-0 flex-1 flex-col",
      title: "truncate font-semibold text-footnote leading-4.5",
      link: "relative flex min-w-0 items-center gap-1 self-start rounded-chip-half text-brand-ink text-caption1 leading-4 outline-none hit-area focus-visible:ring-2 focus-visible:ring-ring",
      icon: "size-3.5 shrink-0",
      host: "truncate",
      place: "truncate text-caption1 text-muted-foreground leading-4",
      time: "truncate text-caption1 text-muted-foreground leading-4 tabular-nums",
    },
  },
  { twMerge: false },
);
