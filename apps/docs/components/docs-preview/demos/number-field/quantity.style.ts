import { tv } from "tailwind-variants";

export const numberFieldQuantityStyles = tv(
  {
    slots: {
      cart: "flex w-full max-w-sm min-w-0 flex-col gap-4",
      line: "flex min-w-0 items-center gap-3",
      details: "flex min-w-0 flex-1 flex-col gap-0.5",
      name: "truncate text-density-subheadline font-medium text-foreground",
      meta: "truncate text-density-footnote text-muted-foreground",
      stepper: "w-28 shrink-0",
      summary: "flex min-w-0 items-center justify-between gap-4 border-t border-border pt-4",
      label: "text-density-subheadline text-muted-foreground",
      total: "text-density-subheadline font-medium text-foreground tabular-nums",
    },
  },
  { twMerge: false },
);
