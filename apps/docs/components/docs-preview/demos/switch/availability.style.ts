import { tv } from "tailwind-variants";

export const switchAvailabilityStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-md min-w-0 flex-col rounded-density-surface edge bg-card",
      row: "w-full min-w-0 flex-row items-center gap-3 border-b px-4 py-3 last:border-b-0",
      label: "shrink-0",
      hours: "min-w-0 flex-1 truncate text-end text-density-footnote text-foreground tabular-nums",
      away: "min-w-0 flex-1 truncate text-end text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
