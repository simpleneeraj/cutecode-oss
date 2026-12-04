import { tv } from "tailwind-variants";

export const tabsBillingPeriodStyles = tv(
  {
    slots: {
      root: "w-full max-w-xs min-w-0 items-center rounded-density-surface edge bg-card p-4",
      panel: "flex w-full min-w-0 flex-col items-center gap-1 text-center",
      plan: "text-density-subheadline font-medium text-muted-foreground",
      price: "text-density-headline font-semibold",
      detail: "text-density-footnote text-muted-foreground wrap-break-word",
      action: "mt-2 w-full",
    },
  },
  { twMerge: false },
);
