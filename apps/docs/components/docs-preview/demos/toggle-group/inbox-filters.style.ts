import { tv } from "tailwind-variants";

export const toggleGroupInboxFiltersStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      filters: "flex min-w-0 flex-col gap-3",
      messages: "flex min-w-0 flex-col gap-2",
      message: "flex min-w-0 flex-col gap-0.5 rounded-density-control bg-secondary p-3",
      sender: "truncate text-density-footnote font-medium text-foreground",
      subject: "truncate text-density-body text-muted-foreground",
      empty: "text-density-body text-muted-foreground",
    },
  },
  { twMerge: false },
);
