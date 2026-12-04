import { tv } from "tailwind-variants";

export const dialogFromMenuStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-sm min-w-0 items-center gap-3 rounded-density-surface edge bg-card p-3 shadow-rest",
      icon: "size-5 shrink-0 text-muted-foreground",
      details: "flex min-w-0 flex-1 flex-col",
      name: "truncate font-medium",
      meta: "truncate text-density-footnote text-muted-foreground",
      form: "contents",
      field: "w-full",
    },
  },
  { twMerge: false },
);
