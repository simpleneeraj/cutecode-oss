import { tv } from "tailwind-variants";

export const spinnerDeployStatusStyles = tv(
  {
    slots: {
      card: "w-full max-w-md min-w-0",
      list: "flex flex-col divide-y divide-border",
      row: "flex min-w-0 items-center justify-between gap-3 py-3 first:pt-0 last:pb-0",
      details: "flex min-w-0 flex-col gap-0.5",
      title: "truncate text-density-subheadline font-medium text-foreground",
      meta: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
