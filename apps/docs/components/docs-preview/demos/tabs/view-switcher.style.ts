import { tv } from "tailwind-variants";

export const tabsViewSwitcherStyles = tv(
  {
    slots: {
      root: "w-full max-w-md min-w-0",
      header: "flex min-w-0 items-center justify-between gap-3",
      heading: "truncate text-density-headline font-semibold",
      list: "flex min-w-0 flex-col rounded-density-surface edge bg-card",
      row: "flex min-w-0 items-center justify-between gap-3 border-b px-4 py-3 last:border-b-0",
      title: "truncate text-density-subheadline",
      board: "grid min-w-0 grid-cols-3 gap-2",
      column: "flex min-w-0 flex-col gap-2 rounded-density-surface bg-secondary p-2",
      columnTitle: "truncate text-density-footnote font-medium text-muted-foreground",
      card: "rounded-density-control edge bg-card p-2 text-density-footnote wrap-break-word",
    },
  },
  { twMerge: false },
);
