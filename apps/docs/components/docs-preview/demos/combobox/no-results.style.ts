import { tv } from "tailwind-variants";

export const comboboxNoResultsStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-72 min-w-0 flex-col",
      project: "flex min-w-0 flex-col",
      name: "truncate",
      client: "truncate text-density-footnote text-muted-foreground",
      empty: "flex flex-col items-center gap-1 py-2",
      emptyIcon: "size-6 text-muted-foreground",
      emptyTitle: "text-foreground",
    },
  },
  { twMerge: false },
);
