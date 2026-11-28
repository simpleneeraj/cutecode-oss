import { tv } from "tailwind-variants/lite";

export const monthWidgetStyles = tv(
  {
    slots: {
      root: "flex min-h-0 flex-1 flex-col gap-1",
      title: "truncate font-semibold text-brand-ink text-caption1 uppercase tracking-wide",
      grid: "flex min-h-0 flex-1 flex-col justify-between",
      row: "grid grid-cols-7 text-center",
      weekday: "font-semibold text-caption2 text-muted-foreground leading-4",
    },
  },
  { twMerge: false },
);

export const monthDayStyles = tv(
  {
    base: "mx-auto grid size-4.5 place-items-center rounded-full font-medium text-caption2 leading-none tabular-nums",
    variants: {
      inMonth: {
        false: "invisible",
      },
      past: {
        true: "text-muted-foreground opacity-60",
      },
      today: {
        true: "bg-brand font-bold text-on-fill opacity-100",
      },
    },
  },
  { twMerge: false },
);
