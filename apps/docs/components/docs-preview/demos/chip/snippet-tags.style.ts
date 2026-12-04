import { tv } from "tailwind-variants";

export const chipSnippetTagsStyles = tv(
  {
    slots: {
      card: "w-full max-w-sm min-w-0",
      panel: "flex flex-col gap-4",
      field: "w-full",
      entry: "flex w-full min-w-0 items-center gap-2",
      chips: "flex flex-wrap gap-2",
      empty: "text-density-footnote text-muted-foreground",
      footer: "flex items-center justify-between gap-2",
      count: "text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
