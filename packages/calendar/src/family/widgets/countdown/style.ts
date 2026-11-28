import { tv } from "tailwind-variants/lite";

export const countdownWidgetStyles = tv(
  {
    slots: {
      root: "flex min-h-0 flex-1 flex-col gap-1",
      caption: "mt-auto font-semibold text-brand-ink text-caption1 uppercase tracking-wide",
      title: "truncate font-semibold text-footnote",
      detail: "truncate text-caption1 text-muted-foreground tabular-nums",
      note: "mt-auto text-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);

export const progressRingStyles = tv(
  {
    slots: {
      root: "relative grid size-15 shrink-0 place-items-center",
      svg: "absolute inset-0 size-full -rotate-90",
      track: "fill-none stroke-3 stroke-foreground/10",
      fill: "fill-none stroke-3 stroke-brand",
      center: "font-semibold text-subheadline tabular-nums",
    },
  },
  { twMerge: false },
);
