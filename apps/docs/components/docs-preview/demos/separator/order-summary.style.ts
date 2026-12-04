import { tv } from "tailwind-variants";

export const separatorOrderSummaryStyles = tv(
  {
    slots: {
      card: "w-full max-w-xs min-w-0",
      panel: "flex flex-col gap-3",
      row: "flex min-w-0 items-center justify-between gap-4 text-density-subheadline",
      name: "min-w-0 truncate",
      muted: "text-muted-foreground",
      total: "flex min-w-0 items-center justify-between gap-4 text-density-body font-medium",
    },
  },
  { twMerge: false },
);
