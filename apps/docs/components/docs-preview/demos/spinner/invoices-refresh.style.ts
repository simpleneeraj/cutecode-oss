import { tv } from "tailwind-variants";

export const spinnerInvoicesRefreshStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      body: "flex min-h-40 flex-col justify-center",
      loading: "flex flex-col items-center gap-3 text-density-subheadline text-muted-foreground",
      spinner: "size-6",
      list: "flex flex-col divide-y divide-border",
      row: "flex min-w-0 items-center justify-between gap-3 py-3 first:pt-0 last:pb-0",
      details: "flex min-w-0 flex-col gap-0.5",
      customer: "truncate text-density-subheadline font-medium text-foreground",
      number: "truncate text-density-footnote text-muted-foreground",
      amount: "shrink-0 text-density-subheadline font-medium text-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
