import { tv } from "tailwind-variants";

export const toggleFavoriteStyles = tv(
  {
    slots: {
      card: "flex w-full max-w-sm min-w-0 flex-row items-center gap-3 rounded-density-surface edge bg-card p-3",
      text: "flex min-w-0 flex-1 flex-col gap-0.5",
      title: "truncate text-density-body font-medium text-foreground",
      detail: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
