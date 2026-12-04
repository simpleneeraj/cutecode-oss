import { tv } from "tailwind-variants";

export const sheetCartStyles = tv(
  {
    slots: {
      body: "flex flex-col gap-4",
      items: "flex flex-col gap-4",
      item: "flex min-w-0 items-center gap-3",
      itemText: "flex min-w-0 flex-1 flex-col gap-0.5",
      itemName: "truncate text-density-subheadline font-medium text-foreground",
      itemMeta: "truncate text-density-footnote text-muted-foreground",
      stepper: "flex shrink-0 items-center gap-2",
      quantity: "min-w-5 text-center text-density-subheadline tabular-nums",
      totals: "flex flex-col gap-2 border-t border-border pt-4",
      totalRow: "flex items-center justify-between gap-3 text-density-subheadline text-muted-foreground",
      grandTotalRow: "flex items-center justify-between gap-3 text-density-body font-semibold text-foreground",
      amount: "tabular-nums",
    },
  },
  { twMerge: false },
);
