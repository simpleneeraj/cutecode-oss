import { tv } from "tailwind-variants";

export const drawerOrderDetailsStyles = tv(
  {
    slots: {
      body: "flex flex-col gap-6",
      section: "flex flex-col gap-3",
      heading: "text-density-footnote font-medium text-muted-foreground",
      items: "flex flex-col gap-3",
      item: "flex min-w-0 items-start justify-between gap-3",
      itemText: "flex min-w-0 flex-col gap-0.5",
      itemName: "truncate text-density-subheadline font-medium text-foreground",
      itemMeta: "text-density-footnote text-muted-foreground",
      amount: "shrink-0 text-density-subheadline text-foreground tabular-nums",
      totals: "flex flex-col gap-2 border-t border-border pt-3",
      totalRow: "flex items-center justify-between gap-3 text-density-subheadline text-muted-foreground",
      grandTotalRow: "flex items-center justify-between gap-3 text-density-body font-semibold text-foreground",
      address: "text-density-subheadline text-foreground not-italic",
      status: "flex flex-wrap items-center gap-2 text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
