import { tv } from "tailwind-variants";

export const tableSortableOrdersStyles = tv(
  {
    slots: {
      frame: "flex w-full min-w-0 flex-col gap-3",
      sortButton: "-ms-2",
      amount: "tabular-nums",
      order: "font-medium",
      muted: "text-muted-foreground",
      footer: "flex items-center justify-between gap-3",
      range: "text-density-subheadline text-muted-foreground tabular-nums",
      pagination: "mx-0 w-auto",
    },
  },
  { twMerge: false },
);
