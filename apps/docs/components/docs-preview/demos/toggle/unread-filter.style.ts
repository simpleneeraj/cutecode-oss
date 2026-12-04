import { tv } from "tailwind-variants";

export const toggleUnreadFilterStyles = tv(
  {
    slots: {
      inbox: "flex w-full max-w-md min-w-0 flex-col rounded-density-surface edge bg-card",
      header: "flex min-w-0 flex-row items-center justify-between gap-3 border-b px-4 py-3",
      heading: "truncate text-density-body font-semibold text-foreground",
      list: "flex min-w-0 flex-col",
      row: "flex min-w-0 flex-col gap-0.5 border-b px-4 py-3 last:border-b-0",
      sender: "truncate text-density-body text-foreground",
      unreadSender: "truncate text-density-body font-semibold text-foreground",
      subject: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
