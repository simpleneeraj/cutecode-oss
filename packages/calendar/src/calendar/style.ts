import { tv } from "tailwind-variants/lite";

export const calendarStyles = tv({ base: "flex min-h-0 min-w-0 flex-col" }, { twMerge: false });

export const calendarExampleStyles = tv(
  {
    slots: {
      root: "flex min-h-0 min-w-0 flex-col gap-3",
      range: "text-footnote text-muted-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
