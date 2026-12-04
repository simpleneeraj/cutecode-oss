import { tv } from "tailwind-variants";

export const popoverSnoozeStyles = tv(
  {
    slots: {
      row: "flex min-w-0 flex-wrap items-center justify-center gap-3",
      status: "min-w-0 empty:sr-only text-density-subheadline text-muted-foreground",
      panel: "flex w-64 max-w-full min-w-0 flex-col gap-4",
      group: "flex flex-col gap-3",
      option: "flex min-w-0 items-center gap-2",
      optionText: "flex min-w-0 flex-1 items-center justify-between gap-3",
      time: "shrink-0 text-density-footnote text-muted-foreground tabular-nums",
      footer: "flex items-center justify-end gap-2",
    },
  },
  { twMerge: false },
);
