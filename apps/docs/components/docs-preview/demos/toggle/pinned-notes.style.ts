import { tv } from "tailwind-variants";

export const togglePinnedNotesStyles = tv(
  {
    slots: {
      list: "flex w-full max-w-md min-w-0 flex-col rounded-density-surface edge bg-card",
      row: "flex w-full min-w-0 flex-row items-center gap-3 border-b px-4 py-3 last:border-b-0",
      text: "flex min-w-0 flex-1 flex-col gap-0.5",
      title: "truncate text-density-body font-medium text-foreground",
      detail: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
