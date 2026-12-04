import { tv } from "tailwind-variants";

export const autocompleteRecipientStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-80 min-w-0 flex-col",
      field: "w-full min-w-0",
      person: "flex min-w-0 items-center gap-2",
      avatar: "size-6 text-caption2",
      details: "flex min-w-0 flex-col",
      name: "truncate",
      email: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
