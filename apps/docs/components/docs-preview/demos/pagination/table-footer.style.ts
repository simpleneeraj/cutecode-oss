import { tv } from "tailwind-variants";

export const paginationTableFooterStyles = tv(
  {
    slots: {
      footer:
        "flex w-full max-w-2xl min-w-0 flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-3",
      rowsField: "flex-row items-center gap-3",
      rowsLabel: "font-normal text-muted-foreground",
      trigger: "w-20 min-w-0",
      pages: "flex min-w-0 items-center gap-3",
      range: "text-density-subheadline text-muted-foreground tabular-nums",
      pagination: "mx-0 w-auto",
      stepIcon: "rtl:rotate-180",
    },
  },
  { twMerge: false },
);
