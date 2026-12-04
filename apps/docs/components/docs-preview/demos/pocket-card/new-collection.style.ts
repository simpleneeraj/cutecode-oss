import { tv } from "tailwind-variants";

export const pocketCardNewCollectionStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-xl min-w-0 flex-col gap-5",
      header: "flex items-center justify-between gap-3",
      heading: "flex min-w-0 flex-col",
      title: "truncate text-title3 font-semibold text-foreground",
      detail: "text-footnote text-muted-foreground",
      cards: "flex min-w-0 flex-wrap gap-4",
    },
  },
  { twMerge: false },
);
