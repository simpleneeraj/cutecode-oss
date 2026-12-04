import { tv } from "tailwind-variants";

export const alertDialogRevokeKeyStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-md min-w-0 flex-col divide-y rounded-density-surface edge bg-card shadow-rest",
      row: "flex min-w-0 items-center gap-3 p-3",
      icon: "size-5 shrink-0 text-muted-foreground",
      details: "flex min-w-0 flex-1 flex-col",
      name: "truncate font-medium",
      meta: "truncate font-mono text-density-footnote text-muted-foreground",
      empty: "p-4 text-center text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
