import { tv } from "tailwind-variants";

export const tabsPullRequestStyles = tv(
  {
    slots: {
      root: "w-full max-w-md min-w-0",
      list: "max-w-full",
      panel: "flex min-w-0 flex-col rounded-density-surface edge bg-card",
      row: "flex min-w-0 items-center gap-3 border-b px-4 py-3 last:border-b-0",
      icon: "size-4 shrink-0 text-muted-foreground",
      text: "flex min-w-0 flex-1 flex-col",
      title: "truncate text-density-subheadline",
      detail: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
