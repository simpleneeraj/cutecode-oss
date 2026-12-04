import { tv } from "tailwind-variants";

export const autocompleteAddressStyles = tv(
  {
    slots: {
      root: "flex w-full max-w-80 min-w-0 flex-col",
      field: "w-full min-w-0",
      address: "flex min-w-0 flex-col",
      street: "truncate",
      area: "truncate text-density-footnote text-muted-foreground",
    },
  },
  { twMerge: false },
);
