import { tv } from "tailwind-variants";

export const checkboxSelectAllStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-md min-w-0 flex-col gap-3",
      list: "flex min-w-0 flex-col divide-y divide-border rounded-density-surface bg-card edge shadow-rest",
      header: "px-4 py-3 text-muted-foreground",
      row: "flex w-full min-w-0 items-center gap-3 px-4 py-3",
      customer: "min-w-0 flex-1 truncate text-foreground",
      number: "hidden shrink-0 font-normal text-muted-foreground tabular-nums sm:inline",
      amount: "shrink-0 font-normal text-foreground tabular-nums",
      download: "self-end",
      status: "min-h-4.5 text-end text-density-footnote text-success-foreground sm:min-h-4",
    },
  },
  { twMerge: false },
);
